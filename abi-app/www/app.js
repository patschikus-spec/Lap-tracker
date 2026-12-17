/* Abi 2027 – Kalender, Themenübersicht und Notizen. Alles bleibt lokal auf dem Gerät. */
(() => {
  'use strict';

  const STORE_KEY = 'abi2027.v1';
  const { SUBJECTS, EVENTS, EVENT_TYPES, GENERAL_INFO, SOURCES, DATA_STAND } = window.ABI_DATA;

  // ---------- Storage ----------
  const blank = () => ({ topics: {}, events: [], lastTopics: [] });
  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return blank();
      return Object.assign(blank(), JSON.parse(raw));
    } catch { return blank(); }
  }
  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
  function topicState(key) {
    if (!state.topics[key]) state.topics[key] = { status: 0, notes: '', todos: [], updated: 0 };
    return state.topics[key];
  }
  function peekTopic(key) { return state.topics[key] || { status: 0, notes: '', todos: [], updated: 0 }; }
  function touch(key) {
    topicState(key).updated = Date.now();
    state.lastTopics = [key, ...state.lastTopics.filter(k => k !== key)].slice(0, 5);
  }

  // ---------- Helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const DAY = 86400000;
  const daysBetween = (a, b) => Math.round((b - a) / DAY);
  const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const fmt = (s, withWd = true) => {
    const d = parseD(s);
    return `${withWd ? WD[d.getDay()] + ', ' : ''}${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`;
  };
  const fmtRange = e => e.end && e.end !== e.date ? `${fmt(e.date)} – ${fmt(e.end)}` : fmt(e.date) + (e.time ? `, ${e.time} Uhr` : '');
  const subjectById = id => SUBJECTS.find(s => s.id === id);
  const typeColor = t => `var(--c-${t})`;
  const evColor = e => e.subject ? `var(--c-${e.subject})` : typeColor(e.type);

  function allTopics(subject) {
    const out = [];
    subject.areas.forEach(a => a.topics.forEach(t => out.push({ ...t, area: a, key: `${subject.id}/${t.id}` })));
    return out;
  }
  function progress(subject) {
    const ts = allTopics(subject);
    let done = 0, work = 0;
    ts.forEach(t => { const s = peekTopic(t.key).status; if (s === 2) done++; else if (s === 1) work++; });
    return { total: ts.length, done, work };
  }
  function progressBar(p) {
    const pd = p.total ? (p.done / p.total) * 100 : 0;
    const pw = p.total ? (p.work / p.total) * 100 : 0;
    return `<div class="progress" role="img" aria-label="${p.done} von ${p.total} sicher, ${p.work} in Arbeit">
      <span class="p-done" style="width:${pd}%"></span><span class="p-work" style="width:${pw}%"></span></div>`;
  }

  function allEvents() {
    const mine = state.events.map(e => ({ ...e, mine: true }));
    return [...EVENTS, ...mine].sort((a, b) => a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || ''));
  }
  const coversDay = (e, day) => e.date <= day && (e.end || e.date) >= day;

  // ---------- Router ----------
  const view = $('#view');
  const titleEl = $('#pageTitle');
  const backBtn = $('#backBtn');
  backBtn.addEventListener('click', () => history.length > 1 ? history.back() : (location.hash = '#/faecher'));

  function setChrome(title, tab, showBack) {
    titleEl.textContent = title;
    document.title = title === 'Abi 2027' ? title : `${title} · Abi 2027`;
    backBtn.hidden = !showBack;
    document.querySelectorAll('.tabbar a').forEach(a => a.classList.toggle('active', a.dataset.tab === tab));
  }

  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    const [page, a, b] = parts;
    removeFab();
    switch (page) {
      case 'kalender': renderCalendar(); break;
      case 'faecher': renderSubjects(); break;
      case 'fach': renderSubject(a); break;
      case 'thema': renderTopic(a, b); break;
      case 'infos': renderInfos(); break;
      default: renderStart();
    }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  // ---------- Start ----------
  function renderStart() {
    setChrome('Abi 2027', 'start', false);
    const t = today();
    const exams = SUBJECTS.filter(s => s.exam?.date).map(s => ({ s, d: parseD(s.exam.date) })).sort((x, y) => x.d - y.d);
    const nextExam = exams.find(x => x.d >= t);
    const upcoming = allEvents().filter(e => (e.end || e.date) >= iso(t)).slice(0, 6);
    const recent = state.lastTopics.map(k => {
      const [sid, tid] = k.split('/');
      const s = subjectById(sid);
      const topic = s && allTopics(s).find(x => x.id === tid) || (s && tid === '_allgemein' ? { id: tid, title: 'Allgemeine Notizen', key: k } : null);
      return topic ? { s, topic } : null;
    }).filter(Boolean);

    let hero;
    if (nextExam) {
      const n = daysBetween(t, nextExam.d);
      hero = `<section class="card hero">
        <div class="muted small">Nächste Abiturprüfung</div>
        <div class="big">${n === 0 ? 'Heute!' : `${n} Tage`}</div>
        <div>${esc(nextExam.s.name)} ${esc(nextExam.s.kurs)} · ${fmt(nextExam.s.exam.date)}</div>
      </section>`;
    } else {
      hero = `<section class="card hero"><div class="big">Geschafft?</div><div>Alle eingetragenen Prüfungstermine liegen in der Vergangenheit.</div></section>`;
    }

    view.innerHTML = `
      ${hero}
      <h2 class="section-title">Deine Prüfungen</h2>
      <section class="card"><ul class="list">
        ${exams.map(({ s }) => {
          const n = daysBetween(t, parseD(s.exam.date));
          return `<li><a class="row" href="#/fach/${s.id}">
            <span class="dot" style="background:var(--c-${s.id})"></span>
            <span class="grow"><strong>${esc(s.name)}</strong> <span class="pill ${s.kurs === 'LK' ? 'lk' : ''}">${esc(s.kurs)}</span><br>
            <span class="small muted">${esc(s.exam.kind)} · ${fmt(s.exam.date)}</span></span>
            <span class="small muted">${n >= 0 ? `in ${n} T.` : 'vorbei'}</span></a></li>`;
        }).join('')}
      </ul></section>

      <h2 class="section-title">Nächste Termine</h2>
      <section class="card">
        ${upcoming.length ? upcoming.map(eventRow).join('') : '<p class="muted">Keine anstehenden Termine.</p>'}
        <p style="margin:8px 0 0"><a class="btn ghost" href="#/kalender">Zum Kalender</a></p>
      </section>

      <h2 class="section-title">Lernstand</h2>
      <section class="card">
        ${SUBJECTS.map(s => { const p = progress(s); return `<a href="#/fach/${s.id}" style="display:block;color:inherit;text-decoration:none;margin-bottom:12px">
          <div style="display:flex;justify-content:space-between"><span>${esc(s.name)}</span><span class="small muted">${p.done}/${p.total} sicher</span></div>
          ${progressBar(p)}</a>`; }).join('')}
      </section>

      ${recent.length ? `<h2 class="section-title">Zuletzt bearbeitet</h2>
      <section class="card"><ul class="list">${recent.map(({ s, topic }) => `
        <li><a class="row" href="#/thema/${s.id}/${topic.id}">
          <span class="dot" style="background:var(--c-${s.id})"></span>
          <span class="grow">${esc(topic.title)}<br><span class="small muted">${esc(s.name)}</span></span>
          <span class="chev">›</span></a></li>`).join('')}</ul></section>` : ''}
    `;
    bindEventRows();
  }

  function eventRow(e) {
    const s = e.subject && subjectById(e.subject);
    return `<div class="event ${e.mine ? 'mine' : ''}" ${e.mine ? `data-edit="${esc(e.id)}" role="button" tabindex="0"` : ''}>
      <span class="bar" style="background:${evColor(e)}"></span>
      <div class="grow">
        <div class="when">${fmtRange(e)} · ${esc(EVENT_TYPES[e.type] || e.type)}${s ? ' · ' + esc(s.name) : ''}${e.mine ? ' · eigener Termin' : ''}</div>
        <div class="title">${esc(e.title)}</div>
        ${e.note ? `<div class="small muted">${esc(e.note)}</div>` : ''}
      </div></div>`;
  }
  function bindEventRows(root = view) {
    root.querySelectorAll('[data-edit]').forEach(el => {
      const open = () => openEventDialog(state.events.find(e => e.id === el.dataset.edit));
      el.addEventListener('click', open);
      el.addEventListener('keydown', ev => { if (ev.key === 'Enter') open(); });
    });
  }

  // ---------- Calendar ----------
  let calMonth = null;      // Date (1st of month)
  let calSelected = null;   // iso string
  let calMode = 'monat';

  function renderCalendar() {
    setChrome('Kalender', 'kalender', false);
    if (!calMonth) { const t = today(); calMonth = new Date(t.getFullYear(), t.getMonth(), 1); calSelected = iso(t); }
    addFab(() => openEventDialog(null, calSelected));

    view.innerHTML = `
      <div class="seg" role="group" aria-label="Ansicht">
        <button data-mode="monat" aria-pressed="${calMode === 'monat'}">Monat</button>
        <button data-mode="liste" aria-pressed="${calMode === 'liste'}">Liste</button>
      </div>
      <div id="calBody"></div>`;
    view.querySelectorAll('.seg button').forEach(b => b.addEventListener('click', () => { calMode = b.dataset.mode; renderCalendar(); }));
    calMode === 'monat' ? renderMonth() : renderList();
  }

  function renderMonth() {
    const body = $('#calBody');
    const events = allEvents();
    const y = calMonth.getFullYear(), m = calMonth.getMonth();
    const first = new Date(y, m, 1);
    const startOffset = (first.getDay() + 6) % 7; // Monday first
    const start = new Date(y, m, 1 - startOffset);
    const todayIso = iso(today());
    let cells = '';
    for (let i = 0; i < 42; i++) {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const di = iso(d);
      const evs = events.filter(e => coversDay(e, di));
      const isFerien = evs.some(e => e.type === 'ferien');
      const dots = evs.filter(e => e.type !== 'ferien' && (!e.end || e.date === di)).slice(0, 4).map(e => `<i style="background:${evColor(e)}"></i>`).join('');
      const cls = ['cal-day', d.getMonth() !== m && 'other', (d.getDay() === 0 || d.getDay() === 6) && 'weekend',
        di === todayIso && 'today', di === calSelected && 'selected', isFerien && 'ferien'].filter(Boolean).join(' ');
      cells += `<button class="${cls}" data-day="${di}" aria-label="${fmt(di)}${evs.length ? ', ' + evs.length + ' Termine' : ''}">
        <span class="n">${d.getDate()}</span><span class="dots">${dots}</span></button>`;
      if (i === 34 && new Date(start.getFullYear(), start.getMonth(), start.getDate() + 35).getMonth() !== m) break;
    }
    const selEvents = events.filter(e => coversDay(e, calSelected));
    body.innerHTML = `
      <div class="cal-head">
        <button id="prevM" aria-label="Vorheriger Monat">‹</button>
        <h2>${MONTHS[m]} ${y}</h2>
        <button id="nextM" aria-label="Nächster Monat">›</button>
      </div>
      <div class="cal-grid">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(w => `<div class="wd">${w}</div>`).join('')}${cells}</div>
      <div class="legend">
        ${['abi', 'klausur', 'schule', 'lernen'].map(t => `<span><i style="background:${typeColor(t)}"></i>${EVENT_TYPES[t]}</span>`).join('')}
        <span><i style="background:var(--c-ferien)"></i>Ferien (Hintergrund)</span>
      </div>
      <section class="card">
        <h2>${fmt(calSelected)}</h2>
        ${selEvents.length ? selEvents.map(eventRow).join('') : '<p class="muted small" style="margin:0">Keine Termine. Mit + fügst du einen hinzu.</p>'}
      </section>`;
    $('#prevM').onclick = () => { calMonth = new Date(y, m - 1, 1); renderMonth(); };
    $('#nextM').onclick = () => { calMonth = new Date(y, m + 1, 1); renderMonth(); };
    body.querySelectorAll('[data-day]').forEach(b => b.addEventListener('click', () => {
      calSelected = b.dataset.day;
      const d = parseD(calSelected);
      if (d.getMonth() !== m) calMonth = new Date(d.getFullYear(), d.getMonth(), 1);
      renderMonth();
    }));
    bindEventRows(body);
  }

  let showPast = false;
  function renderList() {
    const body = $('#calBody');
    const t = iso(today());
    const events = allEvents().filter(e => showPast || (e.end || e.date) >= t);
    let html = '', cur = '';
    events.forEach(e => {
      const d = parseD(e.date);
      const key = `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
      if (key !== cur) { if (cur) html += '</section>'; html += `<h2 class="section-title">${key}</h2><section class="card">`; cur = key; }
      html += eventRow(e);
    });
    if (cur) html += '</section>';
    body.innerHTML = `
      <label class="small muted" style="display:flex;gap:8px;align-items:center;margin:0 4px 8px">
        <input type="checkbox" id="pastToggle" ${showPast ? 'checked' : ''}> Vergangene Termine anzeigen</label>
      ${html || '<p class="muted">Keine Termine.</p>'}`;
    $('#pastToggle').onchange = ev => { showPast = ev.target.checked; renderList(); };
    bindEventRows(body);
  }

  // Event dialog
  const dlg = $('#eventDialog');
  const form = $('#eventForm');
  form.subject.innerHTML += SUBJECTS.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('');
  let editingId = null;

  function openEventDialog(ev, dateIso) {
    editingId = ev ? ev.id : null;
    $('#eventDialogTitle').textContent = ev ? 'Termin bearbeiten' : 'Neuer Termin';
    form.title.value = ev?.title || '';
    form.date.value = ev?.date || dateIso || iso(today());
    form.end.value = ev?.end || '';
    form.time.value = ev?.time || '';
    form.type.value = ev?.type || 'klausur';
    form.subject.value = ev?.subject || '';
    form.note.value = ev?.note || '';
    $('#eventDelete').hidden = !ev;
    dlg.showModal();
  }
  $('#eventDelete').addEventListener('click', () => {
    if (!editingId || !confirm('Diesen Termin löschen?')) return;
    state.events = state.events.filter(e => e.id !== editingId);
    save(); dlg.close('deleted'); route();
  });
  dlg.addEventListener('close', () => {
    if (dlg.returnValue !== 'save') return;
    const f = form;
    let end = f.end.value || '';
    if (end && end < f.date.value) end = '';
    const data = {
      id: editingId || `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      title: f.title.value.trim(), date: f.date.value, end: end && end !== f.date.value ? end : '',
      time: f.time.value, type: f.type.value, subject: f.subject.value, note: f.note.value.trim(),
    };
    if (!data.title || !data.date) return;
    state.events = state.events.filter(e => e.id !== data.id).concat(data);
    calSelected = data.date;
    const d = parseD(data.date); calMonth = new Date(d.getFullYear(), d.getMonth(), 1);
    save(); route();
  });

  let fab = null;
  function addFab(onClick) {
    fab = document.createElement('button');
    fab.className = 'fab'; fab.textContent = '+'; fab.setAttribute('aria-label', 'Termin hinzufügen');
    fab.onclick = onClick;
    document.body.appendChild(fab);
  }
  function removeFab() { if (fab) { fab.remove(); fab = null; } }

  // ---------- Subjects ----------
  function renderSubjects() {
    setChrome('Fächer', 'faecher', false);
    view.innerHTML = `
      <input class="search" id="search" type="search" placeholder="Themen durchsuchen …" aria-label="Themen durchsuchen">
      <div id="results"></div>
      <div id="cards">
      ${SUBJECTS.map(s => {
        const p = progress(s);
        return `<a class="card subject-card" style="--sc:var(--c-${s.id})" href="#/fach/${s.id}">
          <div class="head"><h2>${esc(s.name)}</h2><span class="pill ${s.kurs === 'LK' ? 'lk' : ''}">${esc(s.kurs)}</span>
            <span class="small muted">${esc(s.rolle)}</span></div>
          <div class="small muted" style="margin-top:4px">${esc(s.exam.kind)} · ${fmt(s.exam.date)}</div>
          ${progressBar(p)}
          <div class="small muted" style="margin-top:4px">${p.done} sicher · ${p.work} in Arbeit · ${p.total - p.done - p.work} offen</div>
        </a>`;
      }).join('')}</div>`;
    const input = $('#search');
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      $('#cards').hidden = !!q;
      if (!q) { $('#results').innerHTML = ''; return; }
      const hits = [];
      SUBJECTS.forEach(s => allTopics(s).forEach(t => {
        const hay = [t.title, t.area.name, ...(t.vorgabe || []), ...(t.points || []), peekTopic(t.key).notes].join(' ').toLowerCase();
        if (hay.includes(q)) hits.push({ s, t });
      }));
      $('#results').innerHTML = hits.length ? `<section class="card"><ul class="list">${hits.map(({ s, t }) => `
        <li><a class="row" href="#/thema/${s.id}/${t.id}"><span class="dot" style="background:var(--c-${s.id})"></span>
        <span class="grow">${esc(t.title)}<br><span class="small muted">${esc(s.name)} · ${esc(t.area.name)}</span></span><span class="chev">›</span></a></li>`).join('')}
        </ul></section>` : '<p class="muted">Nichts gefunden.</p>';
    });
  }

  function renderSubject(id) {
    const s = subjectById(id);
    if (!s) { location.hash = '#/faecher'; return; }
    setChrome(`${s.name} ${s.kurs}`, 'faecher', true);
    const p = progress(s);
    const gen = peekTopic(`${s.id}/_allgemein`);
    view.innerHTML = `
      <section class="card subject-card" style="--sc:var(--c-${s.id})">
        <div class="head"><h2>${esc(s.name)}</h2><span class="pill ${s.kurs === 'LK' ? 'lk' : ''}">${esc(s.kurs)}</span></div>
        <p class="small muted" style="margin:4px 0 10px">${esc(s.rolle)}</p>
        <dl class="kv">
          <dt>Prüfung</dt><dd>${esc(s.exam.kind)}</dd>
          <dt>Termin</dt><dd>${fmt(s.exam.date)}${s.exam.dateNote ? `<br><span class="small muted">${esc(s.exam.dateNote)}</span>` : ''}</dd>
          ${(s.exam.facts || []).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}
        </dl>
        ${progressBar(p)}
        <div class="small muted" style="margin-top:4px">${p.done} von ${p.total} Themen sicher</div>
      </section>

      ${s.hints?.length ? `<section class="card notice"><h2>Wichtig für dieses Fach</h2><ul class="points">${s.hints.map(h => `<li>${esc(h)}</li>`).join('')}</ul></section>` : ''}

      <a class="card row" href="#/thema/${s.id}/_allgemein" style="text-decoration:none;color:inherit;display:flex">
        <span class="grow"><strong>Allgemeine Notizen zum Fach</strong><br>
        <span class="small muted">${gen.notes ? esc(gen.notes.slice(0, 70)) + (gen.notes.length > 70 ? '…' : '') : 'Operatoren, Formeln, Klausurtipps …'}</span></span>
        <span class="chev">›</span></a>

      <h2 class="section-title">Themen nach Vorgaben</h2>
      ${s.areas.map((a, i) => {
        const done = a.topics.filter(t => peekTopic(`${s.id}/${t.id}`).status === 2).length;
        return `<details class="card area" ${i === 0 ? 'open' : ''}>
          <summary><span class="grow"><strong>${esc(a.name)}</strong><br><span class="small muted">${done}/${a.topics.length} sicher</span></span></summary>
          ${a.intro ? `<p class="small muted">${esc(a.intro)}</p>` : ''}
          <ul class="list">${a.topics.map(t => {
            const ts = peekTopic(`${s.id}/${t.id}`);
            const extra = [ts.notes ? 'Notizen' : '', ts.todos.length ? `${ts.todos.filter(x => x.done).length}/${ts.todos.length} Aufgaben` : ''].filter(Boolean).join(' · ');
            return `<li><a class="row" href="#/thema/${s.id}/${t.id}">
              <span class="st s-${ts.status}" aria-hidden="true"></span>
              <span class="grow">${esc(t.title)}${t.tag ? ` <span class="pill">${esc(t.tag)}</span>` : ''}${extra ? `<br><span class="small muted">${extra}</span>` : ''}</span>
              <span class="chev">›</span></a></li>`;
          }).join('')}</ul>
        </details>`;
      }).join('')}
      ${s.source ? `<p class="src">Quelle: ${esc(s.source)}</p>` : ''}
    `;
  }

  // ---------- Topic ----------
  const STATUS = ['Offen', 'In Arbeit', 'Sitzt'];

  function renderTopic(sid, tid) {
    const s = subjectById(sid);
    if (!s) { location.hash = '#/faecher'; return; }
    const isGeneral = tid === '_allgemein';
    const topic = isGeneral ? { id: tid, title: 'Allgemeine Notizen', points: [] } : allTopics(s).find(t => t.id === tid);
    if (!topic) { location.hash = `#/fach/${sid}`; return; }
    const key = `${sid}/${tid}`;
    const ts = peekTopic(key);
    setChrome(topic.title, 'faecher', true);

    view.innerHTML = `
      <section class="card subject-card" style="--sc:var(--c-${s.id})">
        <div class="small muted">${esc(s.name)} ${esc(s.kurs)}${topic.area ? ' · ' + esc(topic.area.name) : ''}</div>
        <h2 style="margin-top:4px">${esc(topic.title)}</h2>
        ${topic.vorgabe?.length ? `<h3>Laut Vorgaben 2027</h3><ul class="points">${topic.vorgabe.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
        ${topic.points?.length ? `<h3>Lernhinweise</h3><ul class="points">${topic.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
        ${topic.tip ? `<p class="small" style="margin-bottom:0"><strong>Tipp:</strong> ${esc(topic.tip)}</p>` : ''}
      </section>

      ${isGeneral ? '' : `<section class="card">
        <h2>Wie sicher bist du?</h2>
        <div class="status-btns" role="group" aria-label="Lernstand">
          ${STATUS.map((l, i) => `<button class="s-${i}" data-status="${i}" aria-pressed="${ts.status === i}">${l}</button>`).join('')}
        </div>
      </section>`}

      <section class="card">
        <h2>Notizen</h2>
        <textarea class="notes" id="notes" placeholder="Eigene Zusammenfassung, Formeln, Beispiele, Fragen an die Lehrkraft …">${esc(ts.notes)}</textarea>
        <div class="saved" id="saved">${ts.updated ? 'Zuletzt geändert: ' + new Date(ts.updated).toLocaleString('de-DE') : ''}</div>
      </section>

      <section class="card">
        <h2>To-dos / Übungen</h2>
        <div id="todos"></div>
        <form class="inline-form" id="todoForm">
          <input id="todoInput" placeholder="z. B. Abi-Aufgabe 2024 rechnen" maxlength="160" aria-label="Neues To-do">
          <button class="primary" type="submit">+</button>
        </form>
      </section>`;

    view.querySelectorAll('[data-status]').forEach(b => b.addEventListener('click', () => {
      topicState(key).status = Number(b.dataset.status); touch(key); save();
      view.querySelectorAll('[data-status]').forEach(x => x.setAttribute('aria-pressed', x === b));
    }));

    const notes = $('#notes'), saved = $('#saved');
    let timer;
    notes.addEventListener('input', () => {
      saved.textContent = 'Speichert …';
      clearTimeout(timer);
      timer = setTimeout(() => {
        topicState(key).notes = notes.value; touch(key); save();
        saved.textContent = 'Gespeichert ' + new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
      }, 400);
    });
    notes.addEventListener('blur', () => { if (notes.value !== peekTopic(key).notes) { topicState(key).notes = notes.value; touch(key); save(); } });

    const drawTodos = () => {
      const list = peekTopic(key).todos;
      $('#todos').innerHTML = list.length ? list.map((t, i) => `
        <div class="todo ${t.done ? 'done' : ''}">
          <input type="checkbox" data-i="${i}" ${t.done ? 'checked' : ''} aria-label="Erledigt">
          <span>${esc(t.t)}</span>
          <button data-del="${i}" aria-label="Entfernen">✕</button></div>`).join('') : '<p class="small muted" style="margin:0">Noch keine Einträge.</p>';
      $('#todos').querySelectorAll('input[data-i]').forEach(c => c.addEventListener('change', () => {
        topicState(key).todos[c.dataset.i].done = c.checked; touch(key); save(); drawTodos();
      }));
      $('#todos').querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => {
        topicState(key).todos.splice(Number(b.dataset.del), 1); touch(key); save(); drawTodos();
      }));
    };
    drawTodos();
    $('#todoForm').addEventListener('submit', ev => {
      ev.preventDefault();
      const v = $('#todoInput').value.trim();
      if (!v) return;
      topicState(key).todos.push({ t: v, done: false }); touch(key); save();
      $('#todoInput').value = ''; drawTodos();
    });
  }

  // ---------- Infos ----------
  function renderInfos() {
    setChrome('Infos', 'infos', false);
    view.innerHTML = `
      ${GENERAL_INFO.map(sec => `<section class="card"><h2>${esc(sec.title)}</h2>
        <ul class="points">${sec.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></section>`).join('')}

      <section class="card">
        <h2>Datensicherung</h2>
        <p class="small muted">Notizen, Lernstand und eigene Termine werden nur auf diesem Gerät gespeichert. Mach ab und zu eine Sicherung – z. B. bevor du die App deinstallierst oder das Handy wechselst.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="primary" id="exportBtn">Sicherung exportieren</button>
          <button class="ghost" id="importBtn">Sicherung importieren</button>
          <input type="file" id="importFile" accept="application/json,.json,text/plain" hidden>
        </div>
        <div id="backupOut"></div>
      </section>

      <section class="card">
        <h2>Quellen & Stand</h2>
        <p class="small">Stand der Daten: ${esc(DATA_STAND)}. Verbindlich sind immer die Angaben des Schulministeriums und deiner Schule.</p>
        <ul class="points small">${SOURCES.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ul>
      </section>`;

    $('#exportBtn').addEventListener('click', async () => {
      const json = JSON.stringify({ app: 'abi2027', exported: new Date().toISOString(), state }, null, 1);
      const name = `abi2027-sicherung-${iso(today())}.json`;
      try {
        const file = new File([json], name, { type: 'application/json' });
        if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; }
      } catch (e) { if (e.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(json); } catch { /* ignore */ }
      $('#backupOut').innerHTML = `<p class="small">In die Zwischenablage kopiert. Füge den Text z. B. in eine Notiz oder Mail an dich selbst ein.</p>
        <textarea class="notes" readonly style="min-height:120px">${esc(json)}</textarea>`;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' })); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
    });

    $('#importBtn').addEventListener('click', () => {
      $('#backupOut').innerHTML = `<p class="small">Datei wählen oder den gesicherten Text einfügen:</p>
        <button class="ghost" id="pickFile">Datei wählen</button>
        <textarea class="notes" id="importText" style="min-height:100px;margin-top:8px" placeholder="Sicherung hier einfügen"></textarea>
        <button class="primary" id="doImport" style="margin-top:8px">Importieren</button>`;
      $('#pickFile').onclick = () => $('#importFile').click();
      $('#doImport').onclick = () => doImport($('#importText').value);
    });
    $('#importFile').addEventListener('change', async ev => {
      const f = ev.target.files[0]; if (f) doImport(await f.text());
    });
  }

  function doImport(text) {
    try {
      const data = JSON.parse(text);
      const s = data.state || data;
      if (typeof s !== 'object' || !s.topics) throw new Error('format');
      if (!confirm('Aktuelle Daten durch die Sicherung ersetzen?')) return;
      state = Object.assign(blank(), s); save();
      alert('Sicherung wiederhergestellt.');
      location.hash = '#/start';
    } catch { alert('Das sieht nicht nach einer gültigen Sicherung aus.'); }
  }

  // ---------- Boot ----------
  if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !window.Capacitor) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  // Android-Zurück-Taste in der App (Capacitor): zuerst Dialog schließen, dann zurück, auf der Startseite App minimieren
  const capApp = window.Capacitor?.Plugins?.App;
  if (capApp) {
    capApp.addListener('backButton', () => {
      if (dlg.open) { dlg.close('cancel'); return; }
      if (location.hash && !/^#\/(start)?$/.test(location.hash)) history.back();
      else capApp.minimizeApp();
    });
  }
  route();
})();
