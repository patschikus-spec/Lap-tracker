'use strict';

/* ─────────────────────────── constants & helpers ─────────────────────────── */

const COOLDOWN_MS = 3000;          // anti double-click window after each lap
const SAVED_KEY   = 'lapTracker.saved.v1';
const SESSION_KEY = 'lapTracker.session.v1';

const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function esc(str) {
  return String(str).replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

/** mm:ss.cc (hours only when needed). `dec` = fraction digits (1 or 2). */
function fmt(ms, dec = 2) {
  if (ms == null || !isFinite(ms)) return '—';
  const t = Math.max(0, Math.round(ms));
  const h = Math.floor(t / 3600000);
  const m = Math.floor((t % 3600000) / 60000);
  const s = Math.floor((t % 60000) / 1000);
  const rest = t % 1000;
  const frac = dec === 1
    ? String(Math.floor(rest / 100))
    : String(Math.floor(rest / 10)).padStart(2, '0');
  return (h > 0 ? h + ':' : '') +
    String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0') + '.' + frac;
}

function fmtDate(iso) {
  const d = new Date(iso);
  return isNaN(d) ? '' : d.toLocaleString();
}

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    console.warn('storage read failed', err);
    return fallback;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn('storage write failed', err);
    return false;
  }
}

function clearStore(key) {
  try { localStorage.removeItem(key); } catch (err) { /* ignore */ }
}

/* ───────────────────────────────── state ─────────────────────────────────── */

/**
 * session = {
 *   goalLaps: number,
 *   participants: [{ id, name, laps: [{ split, total }], cooldownUntil }],
 *   elapsedBase: ms of race time already banked,
 *   anchor: performance.now() when the clock last started (only while running),
 *   running: bool,
 *   finished: bool,
 *   startedEpoch: number|null,
 *   finishedEpoch: number|null
 * }
 */
let session = null;
let viewing = null;      // a result object currently shown on the results screen
let rafId = null;
let cardRefs = [];

/** Race time in ms, pause-aware. */
function elapsed() {
  if (!session) return 0;
  return session.running
    ? session.elapsedBase + (performance.now() - session.anchor)
    : session.elapsedBase;
}

/* ─────────────────────────────── screens ─────────────────────────────────── */

const screens = {
  setup:   $('#screen-setup'),
  race:    $('#screen-race'),
  results: $('#screen-results')
};

function showScreen(name) {
  Object.entries(screens).forEach(([key, el]) => { el.hidden = key !== name; });
  $('#btn-home').hidden = name === 'setup';
  window.scrollTo({ top: 0 });
}

/* ──────────────────────────────── setup ──────────────────────────────────── */

const nameList = $('#name-list');

function participantCount() {
  const n = parseInt($('#in-count').value, 10);
  return Math.min(20, Math.max(1, isNaN(n) ? 1 : n));
}

function goalLaps() {
  const n = parseInt($('#in-goal').value, 10);
  return Math.min(999, Math.max(1, isNaN(n) ? 1 : n));
}

function renderNameInputs() {
  const count = participantCount();
  const current = $$('input', nameList).map(i => i.value);
  nameList.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const label = document.createElement('label');
    label.innerHTML =
      `<span>Participant ${i + 1}</span>` +
      `<input type="text" maxlength="30" value="${esc(current[i] ?? 'Participant ' + (i + 1))}">`;
    nameList.appendChild(label);
  }
}

function startSession() {
  const names = $$('input', nameList).map((input, i) => {
    const value = input.value.trim();
    return value || `Participant ${i + 1}`;
  });

  session = {
    goalLaps: goalLaps(),
    participants: names.map((name, i) => ({
      id: 'p' + i,
      name,
      laps: [],
      cooldownUntil: 0
    })),
    elapsedBase: 0,
    anchor: 0,
    running: false,
    finished: false,
    startedEpoch: null,
    finishedEpoch: null
  };

  $('#setup-error').hidden = true;
  buildRaceScreen();
  persistSession();
  showScreen('race');
}

/* ──────────────────────────────── race ───────────────────────────────────── */

function buildRaceScreen() {
  const grid = $('#participant-grid');
  grid.innerHTML = '';
  cardRefs = [];

  session.participants.forEach((p, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'p-card';
    card.innerHTML =
      `<span class="p-name">${index < 9 ? `<kbd>${index + 1}</kbd> ` : ''}${esc(p.name)}</span>` +
      `<span class="p-laps"><b>0</b><small> / ${session.goalLaps} laps</small></span>` +
      `<span class="p-last">Last lap: —</span>` +
      `<span class="p-bar"><i></i></span>` +
      `<span class="badge-done" hidden>Done</span>` +
      `<span class="cooldown" hidden>` +
        `<span class="cd-label">Cooldown</span>` +
        `<span class="cd-num">3.0</span>` +
        `<span class="cd-bar"><i></i></span>` +
        `<span class="cd-sub"></span>` +
      `</span>`;
    card.addEventListener('click', () => addLap(p));
    grid.appendChild(card);

    cardRefs.push({
      card,
      laps: $('.p-laps b', card),
      last: $('.p-last', card),
      bar:  $('.p-bar > i', card),
      done: $('.badge-done', card),
      cool: $('.cooldown', card),
      coolNum: $('.cd-num', card),
      coolBar: $('.cd-bar > i', card),
      coolSub: $('.cd-sub', card)
    });
  });

  updateControls();
  tick();
}

function canAddLap(p, now = elapsed()) {
  return !!session && session.running && !session.finished &&
    p.laps.length < session.goalLaps && now >= p.cooldownUntil;
}

function addLap(p) {
  const now = elapsed();
  if (!canAddLap(p, now)) return;

  const prev = p.laps.length ? p.laps[p.laps.length - 1].total : 0;
  p.laps.push({ split: now - prev, total: now });
  p.cooldownUntil = now + COOLDOWN_MS;

  if (session.participants.every(x => x.laps.length >= session.goalLaps)) {
    finishRace();
  } else {
    persistSession();
    render();
  }
}

function toggleRun() {
  if (!session || session.finished) return;
  if (session.running) {
    session.elapsedBase = elapsed();
    session.running = false;
  } else {
    session.anchor = performance.now();
    session.running = true;
    if (session.startedEpoch === null) session.startedEpoch = Date.now();
  }
  persistSession();
  updateControls();
  tick();
}

function finishRace() {
  if (!session) return;
  session.elapsedBase = elapsed();
  session.running = false;
  session.finished = true;
  session.finishedEpoch = Date.now();
  persistSession();
  stopLoop();
  showResults(buildResult(), { live: true });
}

/** Drop the live session (its results, if any, live on in `viewing`). */
function endSession() {
  session = null;
  stopLoop();
  clearStore(SESSION_KEY);
}

function discardSession() {
  if (!confirm('Discard this session? All laps will be lost.')) return;
  endSession();
  showScreen('setup');
}

function updateControls() {
  const running = !!session && session.running;
  $('#btn-toggle').textContent = running ? 'Pause' : (session && session.elapsedBase > 0 ? 'Resume' : 'Start');
  const state = $('#race-state');
  state.textContent = running ? 'Running' : (session && session.elapsedBase > 0 ? 'Paused' : 'Ready');
  state.className = 'pill ' + (running ? 'running' : (session && session.elapsedBase > 0 ? 'paused' : ''));
}

/** Repaint everything that depends on the current race time. */
function render() {
  if (!session) return;
  const now = elapsed();

  $('#clock').textContent = fmt(now, 1);

  const doneLaps = session.participants.reduce((sum, p) => sum + p.laps.length, 0);
  const totalLaps = session.goalLaps * session.participants.length;
  $('#race-progress').textContent = `${doneLaps} / ${totalLaps} laps`;

  session.participants.forEach((p, i) => {
    const ref = cardRefs[i];
    if (!ref) return;
    const done = p.laps.length >= session.goalLaps;
    const remaining = p.cooldownUntil - now;
    const cooling = !done && remaining > 0;

    ref.laps.textContent = String(p.laps.length);
    ref.last.textContent = p.laps.length
      ? 'Last lap: ' + fmt(p.laps[p.laps.length - 1].split)
      : 'Last lap: —';
    ref.bar.style.width = Math.min(100, (p.laps.length / session.goalLaps) * 100) + '%';
    ref.done.hidden = !done;
    ref.card.classList.toggle('done', done);
    ref.card.classList.toggle('cooling', cooling);
    ref.card.disabled = !canAddLap(p, now);

    if (cooling) {
      ref.cool.hidden = false;
      ref.coolNum.textContent = (Math.ceil(remaining / 100) / 10).toFixed(1);
      ref.coolBar.style.width = (100 - (remaining / COOLDOWN_MS) * 100) + '%';
      ref.coolSub.textContent =
        `${p.name} · ${p.laps.length} / ${session.goalLaps} laps · ` +
        fmt(p.laps[p.laps.length - 1].split);
    } else {
      ref.cool.hidden = true;
    }
  });
}

function tick() {
  render();
  stopLoop();
  const cooling = session && session.participants.some(p => p.cooldownUntil > elapsed());
  if (session && (session.running || cooling)) {
    rafId = requestAnimationFrame(tick);
  }
}

function stopLoop() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

/* ────────────────────────────── persistence ──────────────────────────────── */

function persistSession() {
  if (!session) return;
  const now = elapsed();
  writeStore(SESSION_KEY, {
    goalLaps: session.goalLaps,
    participants: session.participants.map(p => ({
      id: p.id, name: p.name, laps: p.laps, cooldownUntil: p.cooldownUntil
    })),
    elapsed: now,
    running: session.running,
    epochAnchor: session.running ? Date.now() - now : null,
    finished: session.finished,
    startedEpoch: session.startedEpoch,
    finishedEpoch: session.finishedEpoch
  });
}

function restoreSession() {
  const saved = readStore(SESSION_KEY, null);
  if (!saved || !Array.isArray(saved.participants) || !saved.participants.length) return false;

  const running = !!saved.running && !saved.finished;
  session = {
    goalLaps: saved.goalLaps,
    participants: saved.participants.map(p => ({
      id: p.id, name: p.name, laps: p.laps || [], cooldownUntil: p.cooldownUntil || 0
    })),
    elapsedBase: running ? Date.now() - saved.epochAnchor : saved.elapsed,
    anchor: performance.now(),
    running,
    finished: !!saved.finished,
    startedEpoch: saved.startedEpoch ?? null,
    finishedEpoch: saved.finishedEpoch ?? null
  };

  if (session.finished) {
    showResults(buildResult(), { live: true });
  } else {
    buildRaceScreen();
    showScreen('race');
  }
  return true;
}

/* ──────────────────────────────── results ───────────────────────────────── */

function buildResult() {
  return {
    id: 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    name: '',
    savedAt: new Date().toISOString(),
    startedAt: session.startedEpoch ? new Date(session.startedEpoch).toISOString() : null,
    goalLaps: session.goalLaps,
    durationMs: elapsed(),
    participants: session.participants.map(p => ({
      name: p.name,
      laps: p.laps.map(l => ({ split: l.split, total: l.total })),
      totalMs: p.laps.length ? p.laps[p.laps.length - 1].total : 0
    }))
  };
}

/** Standings: most laps first, then fastest total time. */
function standingsOf(result) {
  return result.participants
    .map((p, i) => ({ ...p, index: i }))
    .sort((a, b) =>
      (b.laps.length - a.laps.length) ||
      ((a.totalMs || Infinity) - (b.totalMs || Infinity)) ||
      (a.index - b.index));
}

function bestLapOf(p) {
  return p.laps.length ? Math.min(...p.laps.map(l => l.split)) : null;
}

function avgLapOf(p) {
  return p.laps.length ? p.laps.reduce((s, l) => s + l.split, 0) / p.laps.length : null;
}

function showResults(result, { live } = { live: false }) {
  viewing = result;
  const finishers = result.participants.filter(p => p.laps.length >= result.goalLaps).length;

  $('#results-title').textContent = live ? 'Results' : (result.name || 'Saved result');
  $('#results-sub').textContent =
    `${result.participants.length} participants · goal ${result.goalLaps} laps · ` +
    `${finishers} finished · total time ${fmt(result.durationMs, 1)}` +
    (live ? '' : ` · saved ${fmtDate(result.savedAt)}`);

  $('#in-save-name').hidden = !live;
  $('#btn-save').hidden = !live;
  $('#save-msg').hidden = true;
  if (live) $('#in-save-name').value = 'Session ' + new Date().toLocaleString();

  renderStandings(result);
  renderLapTables(result);
  showScreen('results');
}

function renderStandings(result) {
  const rows = standingsOf(result).map((p, i) => {
    const best = bestLapOf(p);
    const avg = avgLapOf(p);
    return `<tr>
      <td class="rank">${p.laps.length ? i + 1 : '—'}</td>
      <td>${esc(p.name)}</td>
      <td class="num">${p.laps.length} / ${result.goalLaps}</td>
      <td class="num">${p.totalMs ? fmt(p.totalMs) : '—'}</td>
      <td class="num best">${best == null ? '—' : fmt(best)}</td>
      <td class="num">${avg == null ? '—' : fmt(avg)}</td>
    </tr>`;
  }).join('');

  $('#standings').innerHTML = `<div class="table-scroll"><table>
    <thead><tr>
      <th class="rank">#</th><th>Participant</th><th class="num">Laps</th>
      <th class="num">Total time</th><th class="num">Best lap</th><th class="num">Avg lap</th>
    </tr></thead>
    <tbody>${rows}</tbody>
  </table></div>`;
}

function renderLapTables(result) {
  $('#lap-tables').innerHTML = result.participants.map(p => {
    const best = bestLapOf(p);
    const body = p.laps.length
      ? p.laps.map((l, i) => `<tr>
          <td class="rank">${i + 1}</td>
          <td class="num${l.split === best ? ' best' : ''}">${fmt(l.split)}</td>
          <td class="num">${fmt(l.total)}</td>
        </tr>`).join('')
      : `<tr><td colspan="3" class="muted">No laps recorded.</td></tr>`;

    return `<div class="lap-block">
      <h3>${esc(p.name)}<span>${p.laps.length} laps · total ${p.totalMs ? fmt(p.totalMs) : '—'}</span></h3>
      <div class="table-scroll"><table>
        <thead><tr><th class="rank">Lap</th><th class="num">Lap time</th><th class="num">Elapsed</th></tr></thead>
        <tbody>${body}</tbody>
      </table></div>
    </div>`;
  }).join('');
}

/* ───────────────────────── saving / loading results ──────────────────────── */

function loadSaved() {
  const list = readStore(SAVED_KEY, []);
  return Array.isArray(list) ? list : [];
}

function saveCurrentResult() {
  if (!viewing) return;
  const name = $('#in-save-name').value.trim() || 'Session ' + new Date().toLocaleString();
  const record = { ...viewing, name, savedAt: new Date().toISOString() };

  const list = loadSaved();
  const existing = list.findIndex(r => r.id === record.id);
  if (existing >= 0) list[existing] = record; else list.unshift(record);

  const ok = writeStore(SAVED_KEY, list);
  viewing = record;

  const msg = $('#save-msg');
  msg.hidden = false;
  msg.className = ok ? 'ok' : 'error';
  msg.textContent = ok
    ? `Saved as "${name}".`
    : 'Could not save — browser storage is unavailable. Use Export CSV instead.';

  // The result is filed away, so the finished session no longer needs restoring.
  if (ok && session && session.finished) endSession();
  renderSavedList();
}

function deleteSaved(id) {
  if (!confirm('Delete this saved result?')) return;
  writeStore(SAVED_KEY, loadSaved().filter(r => r.id !== id));
  renderSavedList();
}

function renderSavedList() {
  const list = loadSaved();
  const host = $('#saved-list');
  if (!list.length) {
    host.innerHTML = '<p class="muted">No saved results yet.</p>';
    return;
  }
  host.innerHTML = list.map(r => `<div class="saved-item" data-id="${esc(r.id)}">
    <div class="s-meta">
      <span class="s-name">${esc(r.name || 'Untitled session')}</span>
      <span class="s-sub">${fmtDate(r.savedAt)} · ${r.participants.length} participants ·
        goal ${r.goalLaps} laps · ${fmt(r.durationMs, 1)}</span>
    </div>
    <div class="s-btns">
      <button data-act="view">View</button>
      <button data-act="csv">CSV</button>
      <button data-act="del" class="danger">Delete</button>
    </div>
  </div>`).join('');
}

/* ──────────────────────────────── CSV export ─────────────────────────────── */

function csvCell(value) {
  const s = String(value ?? '');
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function toCSV(result) {
  const lines = [['Participant', 'Lap', 'Lap time', 'Lap time (ms)', 'Elapsed', 'Elapsed (ms)']];
  result.participants.forEach(p => {
    if (!p.laps.length) {
      lines.push([p.name, '', '', '', '', '']);
      return;
    }
    p.laps.forEach((l, i) => {
      lines.push([p.name, i + 1, fmt(l.split), Math.round(l.split), fmt(l.total), Math.round(l.total)]);
    });
  });
  lines.push([]);
  lines.push(['Participant', 'Laps completed', 'Goal laps', 'Total time', 'Total time (ms)', 'Best lap', 'Avg lap']);
  standingsOf(result).forEach(p => {
    lines.push([
      p.name, p.laps.length, result.goalLaps,
      p.totalMs ? fmt(p.totalMs) : '', p.totalMs ? Math.round(p.totalMs) : '',
      bestLapOf(p) == null ? '' : fmt(bestLapOf(p)),
      avgLapOf(p) == null ? '' : fmt(avgLapOf(p))
    ]);
  });
  return lines.map(row => row.map(csvCell).join(',')).join('\n');
}

function downloadCSV(result) {
  const blob = new Blob([toCSV(result)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const base = (result.name || 'lap-results').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-') || 'lap-results';
  a.href = url;
  a.download = base + '.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ──────────────────────────────── wiring ─────────────────────────────────── */

$('#in-count').addEventListener('input', renderNameInputs);

$('#btn-start-session').addEventListener('click', startSession);
$('#btn-toggle').addEventListener('click', toggleRun);
$('#btn-finish').addEventListener('click', () => {
  if (confirm('Finish the session now and show results?')) finishRace();
});
$('#btn-abort').addEventListener('click', discardSession);

$('#btn-home').addEventListener('click', () => {
  if (!screens.race.hidden) {
    if (!confirm('Leave the running session? It stays saved and you can come back to it.')) return;
    if (session && session.running) toggleRun();
    stopLoop();
  }
  if (!screens.results.hidden && session && session.finished) {
    if (!confirm('Leave these results? Unsaved results are discarded.')) return;
    endSession();
  }
  viewing = null;
  renderSavedList();
  showScreen('setup');
});

$('#btn-save').addEventListener('click', saveCurrentResult);
$('#btn-csv').addEventListener('click', () => viewing && downloadCSV(viewing));

$('#saved-list').addEventListener('click', event => {
  const btn = event.target.closest('button[data-act]');
  if (!btn) return;
  const id = btn.closest('.saved-item').dataset.id;
  const record = loadSaved().find(r => r.id === id);
  if (!record) return;
  if (btn.dataset.act === 'view') showResults(record, { live: false });
  else if (btn.dataset.act === 'csv') downloadCSV(record);
  else if (btn.dataset.act === 'del') deleteSaved(id);
});

document.addEventListener('keydown', event => {
  if (screens.race.hidden) return;
  const tag = event.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || event.metaKey || event.ctrlKey || event.altKey) return;

  if (event.code === 'Space') {
    event.preventDefault();
    toggleRun();
    return;
  }
  if (/^[1-9]$/.test(event.key)) {
    const p = session && session.participants[Number(event.key) - 1];
    if (p) {
      event.preventDefault();
      addLap(p);
    }
  }
});

// Keep the clock honest when the tab is backgrounded (rAF is throttled there).
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && session && !screens.race.hidden) tick();
  if (document.hidden) persistSession();
});
window.addEventListener('pagehide', persistSession);

/* ──────────────────────────────── boot ───────────────────────────────────── */

renderNameInputs();
renderSavedList();
if (!restoreSession()) showScreen('setup');
