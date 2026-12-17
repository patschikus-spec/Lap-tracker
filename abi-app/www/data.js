/* Inhalte der App. Quellen: offizielle Vorgaben Abitur 2027 (abitur.nrw / standardsicherung.schulministerium.nrw.de),
   Runderlass Rahmen- und Fachprüfungstermine 2027 (BASS), Ferienordnung NRW (schulministerium.nrw).
   "vorgabe" = Wortlaut aus den Vorgaben/Kernlehrplan-Schwerpunkten, "points" = Lernhinweise (keine amtlichen Texte). */
window.ABI_DATA = (() => {
  const DATA_STAND = 'Dezember 2026';

  const EVENT_TYPES = {
    abi: 'Abiturprüfung', klausur: 'Klausur', schule: 'Schule / Termin', ferien: 'Ferien / frei', lernen: 'Lernen',
  };

  // ---------------- Mathematik LK ----------------
  const mathe = {
    id: 'mathe', name: 'Mathematik', kurs: 'LK', rolle: '1./2. Abiturfach · schriftlich',
    exam: {
      kind: 'Schriftlich, Leistungskurs', date: '2027-05-05', dateNote: 'Nachschreibtermin: Mo, 24.5.2027 · Beginn 9:00 Uhr',
      facts: [
        ['Dauer', '300 Minuten inkl. Auswahlzeit'],
        ['1. Prüfungsteil', 'hilfsmittelfrei: 4 Pflichtaufgaben (2× Analysis, je 1× Geometrie, Stochastik) + 2 aus 6 Wahlpflichtaufgaben'],
        ['2. Prüfungsteil', '3 Aufgaben mit Hilfsmitteln (Analysis, Vektorielle Geometrie, Stochastik) – die Lehrkraft wählt eine der zwei Analysisaufgaben, du wählst nichts'],
        ['Hilfsmittel', 'WTR oder CAS/MMS (wie im Unterricht), ländergemeinsame Formelsammlung bzw. „Dokument mit mathematischen Formeln“, Rechtschreibwörterbuch'],
      ],
    },
    hints: [
      'Die Fokussierungen engen nicht ein: Der ganze Kernlehrplan bleibt prüfungsrelevant.',
      'Im Wahlpflichtteil darfst du dich auf ein Sachgebiet festlegen – überleg dir vorher, wo du am sichersten bist.',
      'Hilfsmittelfrei sicher ableiten: ganzrational, e-, sin/cos, ln, Potenzen mit rationalem Exponenten, Produkt- und Kettenregel.',
      'Operatoren (z. B. „bestimmen“, „berechnen“, „nachweisen“, „interpretieren“) und was sie verlangen, kennen.',
    ],
    source: 'Vorgaben Abitur 2027 – Mathematik (Gymnasium/Gesamtschule), Leistungskurs',
    areas: [
      {
        name: 'Funktionen und Analysis',
        topics: [
          { id: 'a-funktionen', title: 'Funktionsklassen', vorgabe: ['Funktionen: ganzrationale Funktionen, Exponentialfunktionen, Sinusfunktionen der Form f(x) = a·sin(b·x + c) + d sowie entsprechende Kosinusfunktionen'],
            points: ['Bedeutung von a, b, c, d bei Sinus/Kosinus (Amplitude, Periode 2π/b, Verschiebungen)', 'Exponentielles Wachstum/Abnahme modellieren', 'Grad, Leitkoeffizient, Linearfaktorzerlegung'] },
          { id: 'a-eigenschaften', title: 'Eigenschaften von Funktionen', vorgabe: ['Verlauf des Graphen, Definitionsbereich, Wertebereich, Nullstellen, Symmetrie, Verhalten für x → ±∞', 'Eigenschaften von ganzrationalen Funktionen, Exponentialfunktionen, Sinus-/Kosinusfunktionen, der natürlichen Logarithmusfunktion, Potenzfunktionen mit rationalem Exponenten und Transformationen dieser Funktionen'],
            points: ['ln als Umkehrfunktion von eˣ, Logarithmengesetze', 'Achsen- und Punktsymmetrie nachweisen', 'Verschieben, Strecken, Spiegeln von Graphen'] },
          { id: 'a-diff', title: 'Differentialrechnung & Ableitungsregeln', tag: 'Fokus', vorgabe: ['Fortführung der Differentialrechnung: Produktregel, Kettenregel', 'Hilfsmittelfrei: Ableitungen von ganzrationalen Funktionen, Exponentialfunktionen, Sinus- und Kosinusfunktionen, der natürlichen Logarithmusfunktion sowie von Potenzfunktionen mit rationalem Exponenten, Produkt- und Kettenregel'],
            points: ['Monotonie, Extrem- und Wendepunkte mit notwendiger/hinreichender Bedingung', 'Tangenten- und Normalengleichungen', 'Ableitung als momentane Änderungsrate interpretieren'] },
          { id: 'a-untersuchung', title: 'Funktionsuntersuchung zusammengesetzter Funktionen', tag: 'Fokus', vorgabe: ['Untersuchung von ganzrationalen Funktionen, Exponentialfunktionen und daraus zusammengesetzten Funktionen sowie von Sinus- und Kosinusfunktionen mit Untersuchung von Eigenschaften in Abhängigkeit von Parametern'],
            points: ['Typisch: f(x) = (x² + 1)·e^(−x) – Nullstellen, Extrema, Wendepunkte, Grenzverhalten', 'Kontexte deuten (Wachstum, Medikamentenabbau, Temperaturverlauf)'] },
          { id: 'a-scharen', title: 'Funktionenscharen', vorgabe: ['Funktionsscharen (Fortführung der Differentialrechnung)'],
            points: ['Ortskurven von Extrem-/Wendepunkten', 'Gemeinsame Punkte aller Scharkurven', 'Parameter so bestimmen, dass eine Bedingung erfüllt ist'] },
          { id: 'a-extrem', title: 'Extremwertprobleme', vorgabe: ['Extremwertprobleme'],
            points: ['Hauptbedingung, Nebenbedingung, Zielfunktion, Definitionsbereich', 'Randwerte prüfen!'] },
          { id: 'a-steckbrief', title: 'Rekonstruktion („Steckbriefaufgaben“)', vorgabe: ['Rekonstruktion von Funktionstermen („Steckbriefaufgaben“)'],
            points: ['Bedingungen in Gleichungen übersetzen', 'LGS lösen (auch mit Hilfsmittel)'] },
          { id: 'a-integral', title: 'Integralrechnung', vorgabe: ['Produktsumme, orientierte Fläche, Bestandsfunktion, Integralfunktion, Stammfunktion, bestimmtes Integral, Hauptsatz der Differential- und Integralrechnung'],
            points: ['Flächen zwischen Graphen, Flächen oberhalb/unterhalb der x-Achse', 'Rekonstruktion von Beständen aus Änderungsraten'] },
        ],
      },
      {
        name: 'Analytische Geometrie und Lineare Algebra',
        topics: [
          { id: 'g-skalar', title: 'Vektoren & Skalarprodukt', vorgabe: ['Vektoroperation: Skalarprodukt'], points: ['Orthogonalität prüfen', 'Länge von Vektoren, Winkel zwischen Vektoren'] },
          { id: 'g-ebenen', title: 'Ebenen', vorgabe: ['Ebenen: Parameterform, Koordinatenform, Normalenform'], points: ['Umrechnen zwischen den Formen', 'Normalenvektor über Kreuzprodukt oder LGS'] },
          { id: 'g-winkel', title: 'Schnittwinkel', vorgabe: ['Schnittwinkel: Geraden, Geraden und Ebenen, Ebenen'], points: ['Gerade–Ebene: Sinus statt Kosinus!'] },
          { id: 'g-schnitt', title: 'Schnittpunkte', vorgabe: ['Schnittpunkte: Geraden und Ebenen', 'Schnittpunkte von Geraden', 'Schnittpunkte von Geraden mit Ebenen'], points: ['Gleichsetzen bzw. Einsetzen in Koordinatenform'] },
          { id: 'g-lage', title: 'Lagebeziehungen & Abstände', tag: 'LK', vorgabe: ['Lagebeziehungen und Abstände: Punkte, Geraden, Ebenen (alle Kombinationen)'],
            points: ['Hesse’sche Normalform, Lotfußpunktverfahren', 'Windschiefe Geraden: Abstand'] },
          { id: 'g-lgs', title: 'Lineare Gleichungssysteme', vorgabe: ['Lineare Gleichungssysteme'], points: ['Gauß-Verfahren', 'Lösbarkeit: eindeutig, keine, unendlich viele Lösungen'] },
        ],
      },
      {
        name: 'Stochastik',
        topics: [
          { id: 's-mehrstufig', title: 'Mehrstufige Zufallsexperimente', vorgabe: ['Urnenmodelle, Baumdiagramme, Vierfeldertafeln, bedingte Wahrscheinlichkeiten, Pfadregeln'], points: ['Stochastische Unabhängigkeit prüfen', 'Umgekehrtes Baumdiagramm / Satz von Bayes'] },
          { id: 's-kenngroessen', title: 'Kenngrößen & diskrete Zufallsgrößen', vorgabe: ['Kenngrößen: Erwartungswert, Varianz, Standardabweichung', 'Diskrete Zufallsgrößen: Wahrscheinlichkeitsverteilungen, Kenngrößen'], points: ['Faires Spiel: E(X) = 0', 'Erwartungswert im Sachkontext deuten'] },
          { id: 's-binomial', title: 'Binomialverteilung', vorgabe: ['Binomialverteilung: Binomialkoeffizient, Kenngrößen, Histogramme, σ-Regeln'], points: ['Bernoulli-Kette begründen', 'P(X = k), P(X ≤ k), „mindestens“-Aufgaben, n bestimmen', 'σ-Umgebungen um μ'] },
          { id: 's-normal', title: 'Normalverteilung', tag: 'LK', vorgabe: ['Normalverteilung: Dichtefunktion („Gauß’sche Glockenkurve“), Parameter μ und σ, Graph der Verteilungsfunktion'], points: ['Wahrscheinlichkeit als Fläche unter der Dichtefunktion', 'Einfluss von μ und σ auf die Glockenkurve'] },
        ],
      },
    ],
  };

  // ---------------- Englisch LK ----------------
  const englisch = {
    id: 'englisch', name: 'Englisch', kurs: 'LK', rolle: '1./2. Abiturfach · schriftlich',
    exam: {
      kind: 'Schriftlich, Leistungskurs', date: '2027-04-30', dateNote: 'Nachschreibtermin: Do, 20.5.2027 · Beginn 9:00 Uhr',
      facts: [
        ['Dauer', '315 Minuten: 30 Min. Hörverstehen + 285 Min. Sprachmittlung und Schreiben/Leseverstehen (davon max. 60 Min. Sprachmittlung)'],
        ['Teil 1', 'Hörverstehen (isoliert): meist 3 Hörtexte, ca. 10 Min., jeweils zweimal gehört, keine Auswahl'],
        ['Teil 2', 'Sprachmittlung (isoliert): deutscher Sach- oder Gebrauchstext, keine Auswahl'],
        ['Teil 3', 'Schreiben/Leseverstehen (integriert): 2 Aufgaben zur Wahl (I literarisch, II Sach-/Gebrauchstext); in Teilaufgabe 3 Wahl zwischen engem und losem Textbezug'],
        ['Hilfsmittel', 'Ein- und zweisprachiges Wörterbuch, Rechtschreibwörterbuch'],
      ],
    },
    hints: [
      'Es gibt keine Pflichtlektüre in den Vorgaben – die Texte wählt deine Lehrkraft. Notiere dir zu jedem Thema eure Unterrichtstexte.',
      'Zieltextformate: summary, analysis, comment; letter/e-mail, letter to the editor, blog entry, speech, newspaper/online article; Gestaltung/Fortführung narrativer Texte – im LK zusätzlich dramatischer Texte.',
      'Hörverstehen und Sprachmittlung können auch allgemeinere Alltagsthemen haben.',
    ],
    source: 'Vorgaben Abitur 2027 – Englisch, geänderte Fassung (Gymnasium/Gesamtschule), Leistungskurs',
    areas: [
      {
        name: 'Das Vereinigte Königreich (The UK)',
        topics: [
          { id: 'uk-wandel', title: 'UK: Politik, Kultur, Gesellschaft – zwischen Wandel und Tradition', vorgabe: ['Politik, Kultur, Gesellschaft – zwischen Wandel und Tradition'], points: ['Monarchy, parliamentary system, Brexit and its consequences', 'Multicultural Britain, class, regional identities (Scotland, Wales, Northern Ireland)'] },
          { id: 'uk-kolonial', title: 'UK: Nationale Selbstkonzepte – koloniales Erbe & Europa', vorgabe: ['Nationale Selbstkonzepte im Spiegel kolonialen Erbes und europäischer Verortung'], points: ['Empire and Commonwealth, Windrush generation', 'Britain’s relationship with Europe, Brexit debate'] },
        ],
      },
      {
        name: 'Die Vereinigten Staaten (The USA)',
        topics: [
          { id: 'us-wandel', title: 'USA: Politik, Kultur, Gesellschaft – zwischen Wandel und Tradition', vorgabe: ['Politik, Kultur, Gesellschaft – zwischen Wandel und Tradition'], points: ['Political system, polarisation, role of the media', 'Religion, guns, immigration debates'] },
          { id: 'us-ideale', title: 'USA: Ideale und Realitäten – Freiheit, Gleichheit, Streben nach Glück', vorgabe: ['Amerikanische Ideale und Realitäten – Freiheit, Gleichheit und das Streben nach Glück'], points: ['American Dream – myth and reality', 'Civil Rights Movement, racism, social inequality', 'Declaration of Independence: key quotes'] },
        ],
      },
      {
        name: 'Nigeria',
        topics: [
          { id: 'ng-wandel', title: 'Nigeria: Politik, Kultur, Gesellschaft – zwischen Wandel und Tradition', vorgabe: ['Politik, Kultur, Gesellschaft – zwischen Wandel und Tradition'], points: ['Ethnic and religious diversity, Nollywood, Afrobeats', 'Urbanisation (Lagos), economy, oil, corruption, youth'] },
          { id: 'ng-erbe', title: 'Nigeria: Das Erbe der britischen Herrschaft', tag: 'LK', vorgabe: ['Das Erbe der britischen Herrschaft zwischen Aneignung und Abgrenzung'], points: ['Colonial history, independence 1960, Biafra war', 'English as official language – appropriation vs. rejection', 'Postcolonial literature (e.g. texts discussed in class)'] },
        ],
      },
      {
        name: 'Das Individuum und die Gesellschaft im Wandel',
        topics: [
          { id: 'ind-identitaet', title: 'Fragen der Identität', vorgabe: ['Fragen der Identität – Ambitionen und Hindernisse, Konformität vs. Individualismus'], points: ['Coming of age, peer pressure, self-realisation'] },
          { id: 'ind-vielfalt', title: 'Gesellschaftliche Vielfalt', vorgabe: ['Chancen und Herausforderungen für die Gesellschaft – ethnische, kulturelle, soziale, sexuelle und geschlechtliche Vielfalt'], points: ['Diversity, discrimination, inclusion, LGBTQ+ rights'] },
        ],
      },
      {
        name: 'Medien und Literatur im Wandel',
        topics: [
          { id: 'med-journalismus', title: 'Journalismus: Information vs. Unterhaltung', vorgabe: ['Journalismus im Spannungsfeld von Information und Unterhaltung'], points: ['Quality press vs. tabloids, infotainment, clickbait'] },
          { id: 'med-social', title: 'Soziale Medien & digitale Plattformen', vorgabe: ['soziale Medien und digitale Plattformen – Teilhabe und Manipulation'], points: ['Fake news, filter bubbles, algorithms, participation'] },
          { id: 'med-literatur', title: 'Klassische & multimodale Literaturformate', vorgabe: ['Möglichkeiten und Herausforderungen klassischer und multimodaler Literaturformate'], points: ['Graphic novels, film, poetry, short stories, drama – analysis tools'] },
        ],
      },
      {
        name: 'Welt im Wandel',
        topics: [
          { id: 'welt-global', title: 'Globalisierung, Nachhaltigkeit, Migration', vorgabe: ['Chancen und Herausforderungen der Globalisierung – soziale, ökologische und wirtschaftliche Nachhaltigkeit; Migration'], points: ['Climate change, global trade, migration causes and effects'] },
          { id: 'welt-arbeit', title: 'Der globale Arbeitsmarkt', vorgabe: ['der globale Arbeitsmarkt – Chancengleichheit, Wettbewerb und Kooperation'], points: ['Outsourcing, gig economy, equal opportunities'] },
          { id: 'welt-fortschritt', title: 'Wissenschaftlicher & technischer Fortschritt', vorgabe: ['wissenschaftlicher und technischer Fortschritt als Chance und Herausforderung für die Gesellschaft'], points: ['AI, genetic engineering, ethics of technology'] },
          { id: 'welt-utopie', title: 'Zukunftsvisionen – Utopie & Dystopie', vorgabe: ['Zukunftsvisionen – utopische und dystopische Narrative'], points: ['Features of dystopian fiction, surveillance, totalitarianism'] },
        ],
      },
      {
        name: 'Kompetenzen & Methoden',
        intro: 'Keine Themenfelder, sondern die Fertigkeiten, die in jeder Abiturklausur geprüft werden.',
        topics: [
          { id: 'k-hoeren', title: 'Hörverstehen', vorgabe: ['Klausurteil Hörverstehen (isoliert), 30 Minuten'], points: ['Aufgaben vorher lesen, Schlüsselwörter markieren', 'Regelmäßig Podcasts/News mit Aufgaben üben'] },
          { id: 'k-mediation', title: 'Sprachmittlung (Mediation)', vorgabe: ['Klausurteil Sprachmittlung (isoliert), max. 60 Minuten, deutscher Sach- oder Gebrauchstext'], points: ['Adressat, Situation und Zieltextformat beachten', 'Nur relevante Infos übertragen, nicht übersetzen'] },
          { id: 'k-schreiben', title: 'Schreiben: summary, analysis, comment', vorgabe: ['Zieltextformate Sach- und Gebrauchstexte: Zusammenfassung, Analyse, Stellungnahme; Brief, E-Mail, Leserbrief, Blogeintrag, Redebeiträge, Zeitungs- und Internetartikel'], points: ['Aufbau und typische Formulierungen je Format', 'Stilmittel und ihre Wirkung (stylistic devices)'] },
          { id: 'k-kreativ', title: 'Kreatives Schreiben (narrativ & dramatisch)', vorgabe: ['Gestaltung, Fortführung oder Ergänzung narrativer Texte', 'zusätzlich im LK: Gestaltung, Fortführung oder Ergänzung dramatischer Texte'], points: ['Perspektive, Stil und Figuren der Vorlage treu bleiben'] },
        ],
      },
    ],
  };

  // ---------------- Chemie GK ----------------
  const chemie = {
    id: 'chemie', name: 'Chemie', kurs: 'GK', rolle: '3. Abiturfach · schriftlich',
    exam: {
      kind: 'Schriftlich, Grundkurs', date: '2027-04-21', dateNote: 'Nachschreibtermin: Di, 11.5.2027 · Beginn 9:00 Uhr',
      facts: [
        ['Dauer', '255 Minuten inkl. Auswahlzeit (bei fachpraktischen Aufgaben ggf. länger)'],
        ['Auswahl', '4 Aufgaben, du wählst 3 aus'],
        ['Hilfsmittel', 'Ländergemeinsame Formelsammlung oder „Dokument mit Formeln und relevanten Werten für das Fach Chemie“, WTR oder CAS/MMS, Rechtschreibwörterbuch'],
      ],
    },
    hints: [
      'Du wählst 3 von 4 Aufgaben – lern breit genug, damit du eine Aufgabe sicher weglassen kannst.',
      'Reaktionsgleichungen, Mechanismen und Berechnungen (pH, Zellspannung, Enthalpie) sauber üben.',
      'Struktur-Eigenschafts-Beziehungen begründen ist in fast jeder Aufgabe gefragt.',
    ],
    source: 'Vorgaben Abitur 2027 – Chemie (Gymnasium/Gesamtschule), Grundkurs',
    areas: [
      {
        name: 'Säuren, Basen und analytische Verfahren',
        topics: [
          { id: 'sb-protolyse', title: 'Protolysereaktionen & Gleichgewicht', vorgabe: ['Säure-Base-Konzept nach Brønsted, Säure-/Base-Konstanten (KS, pKS, KB, pKB), Reaktionsgeschwindigkeit, chemisches Gleichgewicht, Massenwirkungsgesetz (Kc), pH-Wert-Berechnungen wässriger Lösungen von starken Säuren und starken Basen', 'Fokus: Reaktionsgeschwindigkeit · Massenwirkungsgesetz · pH-Wert-Berechnungen bei vollständiger Protolyse'], points: ['Korrespondierende Säure-Base-Paare', 'pH = −lg c(H₃O⁺), pOH, pH + pOH = 14'] },
          { id: 'sb-analytik', title: 'Analytische Verfahren & Titration', vorgabe: ['Nachweisreaktionen (Fällungsreaktion, Farbreaktion, Gasentwicklung), Nachweise von Ionen, Säure-Base-Titrationen von starken Säuren und starken Basen (mit Umschlagspunkt)', 'Fokus: Qualitativer Nachweis von Gasen und Ionen · Säure-Base-Titrationen mit Auswertung und Fehleranalyse'], points: ['Knallgasprobe, Glimmspanprobe, Kalkwasserprobe', 'Halogenid-Nachweis mit Silbernitrat, Sulfat mit Bariumchlorid', 'Konzentration aus Titrationsvolumen berechnen'] },
          { id: 'sb-energetik', title: 'Energetische Aspekte & Kalorimetrie', vorgabe: ['Erster Hauptsatz der Thermodynamik, Neutralisationsenthalpie, Kalorimetrie', 'Fokus: Berechnungen mithilfe des Ersten Hauptsatzes · Bestimmung von Reaktionsenthalpien mittels Kalorimetrie'], points: ['Q = c · m · ΔT, ΔH = −Q / n'] },
          { id: 'sb-ionen', title: 'Ionengitter, Ionenbindung', vorgabe: ['Ionengitter, Ionenbindung'], points: ['Eigenschaften von Salzen erklären'] },
        ],
      },
      {
        name: 'Elektrochemische Prozesse und Energetik',
        topics: [
          { id: 'ec-redox', title: 'Redoxreaktionen', vorgabe: ['Redoxreaktionen als Elektronenübertragungsreaktionen', 'Fokus: Redoxreaktionen als dynamische Gleichgewichtsreaktionen · Donator-Akzeptor-Konzept'], points: ['Oxidationszahlen bestimmen, Teilgleichungen aufstellen und ausgleichen'] },
          { id: 'ec-galvanisch', title: 'Galvanische Zellen & Spannungsquellen', vorgabe: ['Metallbindung (Metallgitter, Elektronengasmodell), Ionenbindung, elektrochemische Spannungsreihe, elektrochemische Spannungsquellen, Berechnung der Zellspannung', 'Fokus: Batterien, Akkumulatoren, Brennstoffzelle · Heterogene Katalyse bei Brennstoffzellen'], points: ['Daniell-Element, Anode/Kathode, Minus-/Pluspol', 'ΔE = E(Akzeptor) − E(Donator)', 'Lithium-Ionen-Akku, Wasserstoff-Brennstoffzelle'] },
          { id: 'ec-elektrolyse', title: 'Elektrolyse', vorgabe: ['Elektrolyse', 'Fokus: Anwendungen mit Reaktion und Teilreaktionen, z. B. Galvanisieren'], points: ['Unterschied galvanische Zelle ↔ Elektrolyse'] },
          { id: 'ec-alternativ', title: 'Alternative Energieträger', vorgabe: ['Alternative Energieträger', 'Fokus: Effizienz · Nachhaltigkeit'], points: ['Wasserstoff, Power-to-X – Vor- und Nachteile bewerten'] },
          { id: 'ec-korrosion', title: 'Korrosion & Korrosionsschutz', vorgabe: ['Sauerstoff- und Säurekorrosion, Korrosionsschutz', 'Fokus: Korrosion · Korrosionsschutz · Lokalelemente'], points: ['Opferanode, Verzinken, passiver Schutz'] },
          { id: 'ec-energetik', title: 'Energetik: Standardreaktionsenthalpien, Hess, Katalyse', vorgabe: ['Erster Hauptsatz der Thermodynamik, Standardreaktionsenthalpien, Satz von Hess, heterogene Katalyse', 'Fokus: Erster Hauptsatz und Standardreaktionsenthalpien bei elektrochemischen Vorgängen · Effizienz und Nachhaltigkeit mithilfe thermodynamischer Daten · Heterogene Katalyse'], points: ['ΔrH° = Σ ΔfH°(Produkte) − Σ ΔfH°(Edukte)', 'Energiediagramme mit und ohne Katalysator'] },
        ],
      },
      {
        name: 'Reaktionswege in der organischen Chemie',
        topics: [
          { id: 'oc-gruppen', title: 'Funktionelle Gruppen & Nachweise', vorgabe: ['Hydroxygruppe, Carbonylgruppe, Carboxygruppe, Estergruppe, Aminogruppe', 'Fokus: Einfluss funktioneller Gruppen auf Stoffeigenschaften und Reaktionsverhalten · Ausgewählte Isomere'], points: ['Nomenklatur der Stoffklassen', 'Fehling-/Silberspiegelprobe, Nachweise je Gruppe'] },
          { id: 'oc-alkene', title: 'Alkene, Alkine, Halogenalkane', vorgabe: ['Alkene, Alkine, Halogenalkane', 'Fokus: Nachweis von Doppelbindungen (siehe elektrophile Addition, Fette)'], points: ['Bromwasserprobe'] },
          { id: 'oc-bindung', title: 'Elektronenpaarbindung & Molekülgeometrie', vorgabe: ['Einfach- und Mehrfachbindungen, Oxidationszahlen, Molekülgeometrie (EPA-Modell)', 'Fokus: Redoxreaktionen · Molekülgeometrie'], points: ['Tetraedrisch, trigonal-planar, linear, gewinkelt'] },
          { id: 'oc-isomerie', title: 'Konstitutions- und Stereoisomerie', vorgabe: ['Konstitutionsisomerie und Stereoisomerie (cis-trans-Isomerie)', 'Fokus: Struktur-Eigenschaftsbeziehungen (z. B. Fettsäuren)'], points: ['Gesättigte vs. ungesättigte Fettsäuren, Schmelztemperaturen'] },
          { id: 'oc-ww', title: 'Inter- und intramolekulare Wechselwirkungen', vorgabe: ['Inter- und intramolekulare Wechselwirkungen', 'Fokus: Stoffeigenschaften und Reaktionsverhalten'], points: ['Van-der-Waals-Kräfte, Dipol-Dipol, Wasserstoffbrücken → Siedetemperatur, Löslichkeit'] },
          { id: 'oc-fette', title: 'Naturstoffe: Fette', vorgabe: ['Naturstoffe: Fette', 'Fokus: Aufbau und Eigenschaften · Qualität'], points: ['Triglyceride, Iodzahl/Verseifung, Härtung'] },
          { id: 'oc-mechanismen', title: 'Reaktionsmechanismen', vorgabe: ['Radikalische Substitution, elektrophile Addition'], points: ['Start, Kettenfortpflanzung, Abbruch', 'π-Komplex, Carbokation, Bromonium-Ion'] },
          { id: 'oc-ester', title: 'Estersynthese & Le Chatelier', vorgabe: ['Estersynthese: Homogene Katalyse, Prinzip von Le Chatelier', 'Fokus: Estersynthese als katalysierte Gleichgewichtsreaktion'], points: ['Gleichgewichtsverschiebung durch Konzentration, Temperatur'] },
        ],
      },
      {
        name: 'Moderne Werkstoffe',
        topics: [
          { id: 'mw-kunststoffe', title: 'Kunststoffe: Struktur und Eigenschaften', vorgabe: ['Kunststoffklassen (Thermoplaste, Duroplaste, Elastomere)', 'Fokus: Struktur-Eigenschaftsbeziehungen'], points: ['Vernetzungsgrad und Verhalten beim Erwärmen'] },
          { id: 'mw-synthese', title: 'Kunststoffsynthese', vorgabe: ['Verknüpfung von Monomeren zu Makromolekülen, Polymerisation', 'Fokus: Polymerisate · Polyester (siehe Estersynthese)'], points: ['Polymerisation vs. Polykondensation'] },
          { id: 'mw-rohstoffe', title: 'Rohstoffgewinnung und -verarbeitung', vorgabe: ['Rohstoffgewinnung und -verarbeitung', 'Fokus: Verarbeitung von Erdöl und nachwachsenden Rohstoffen'], points: ['Fraktionierte Destillation, Cracken', 'Biobasierte Kunststoffe'] },
          { id: 'mw-recycling', title: 'Recycling & Kunststoffverwertung', vorgabe: ['Recycling: Kunststoffverwertung', 'Fokus: Bewertung von Kunststoffen · Trennung und Verwertung'], points: ['Werkstoffliches, rohstoffliches, energetisches Recycling', 'Bewerten mit Kriterien (Ökobilanz)'] },
        ],
      },
    ],
  };

  // ---------------- Erdkunde bilingual (4. Fach) ----------------
  const erdkunde = {
    id: 'erdkunde', name: 'Erdkunde bili', kurs: 'GK', rolle: '4. Abiturfach · mündlich · bilingual (Englisch)',
    exam: {
      kind: 'Mündliche Prüfung (4. Fach)', date: '2027-05-10', dateNote: 'Frühester Beginn der mündlichen Prüfungen im 4. Fach – deinen genauen Termin legt die Schule fest.',
      facts: [
        ['Ablauf', 'Vorbereitungszeit mit einer Aufgabe aus dem Unterricht der Q-Phase, dann Prüfung: zusammenhängender Vortrag + Prüfungsgespräch'],
        ['Sprache', 'Im bilingualen Sachfach i. d. R. auf Englisch – kläre das mit deiner Lehrkraft'],
        ['Inhalt', 'Inhaltsfelder 3–7 der Qualifikationsphase (Kernlehrplan Geographie)'],
      ],
    },
    hints: [
      'Als 4. Fach ist Erdkunde mündlich. Die Fokussierungen stammen aus den Vorgaben für die schriftliche Prüfung – sie zeigen aber gut, was in der Q-Phase im Mittelpunkt stand.',
      'Bilingual: Bewertet werden vorrangig die fachlichen Leistungen; die Sprache fließt in die Darstellungsleistung ein. Lerne die englischen Fachbegriffe!',
      'Englische Operatoren (describe, explain, analyse, assess, evaluate, discuss …) kennen.',
      'Materialauswertung üben: Karten, Diagramme, Klimadiagramme, Statistiken (Atlas!).',
    ],
    source: 'Vorgaben Abitur 2027 – Geographie (Gymnasium/Gesamtschule), Grund- und Leistungskurs; Hinweise für das bilinguale Sachfach',
    areas: [
      {
        name: 'IF 3: Landwirtschaftliche Strukturen in verschiedenen Klima- und Vegetationszonen',
        intro: 'Agriculture in different climate and vegetation zones',
        topics: [
          { id: 'if3-tropen', title: 'Landwirtschaft in den Tropen & Weltwirtschaft', vorgabe: ['Landwirtschaftliche Produktion in den Tropen vor dem Hintergrund weltwirtschaftlicher Prozesse'], points: ['Plantation agriculture, cash crops, shifting cultivation', 'Global value chains (e.g. palm oil, cocoa, soy)'] },
          { id: 'if3-intensiv', title: 'Intensivierung in gemäßigter Zone & Subtropen', vorgabe: ['Intensivierung der landwirtschaftlichen Produktion in der gemäßigten Zone und in den Subtropen'], points: ['Irrigation, agribusiness, factory farming, greenhouse farming (e.g. Almería)'] },
          { id: 'if3-nachhaltig', title: 'Ressourcengefährdung vs. Nachhaltigkeit', tag: 'Fokus', vorgabe: ['Landwirtschaft im Spannungsfeld zwischen Ressourcengefährdung und Nachhaltigkeit', 'Fokus: Landwirtschaftliche Produktion im Kontext des Klimawandels'], points: ['Soil degradation, desertification, salinisation', 'Adaptation and mitigation in agriculture'] },
        ],
      },
      {
        name: 'IF 4: Bedeutungswandel von Standortfaktoren',
        intro: 'Changing importance of location factors',
        topics: [
          { id: 'if4-strukturwandel', title: 'Strukturwandel industriell geprägter Räume', vorgabe: ['Strukturwandel industriell geprägter Räume'], points: ['Ruhr area: coal and steel → services, knowledge economy', 'Hard and soft location factors'] },
          { id: 'if4-wachstum', title: 'Wachstumsregionen & Digitalisierung', tag: 'Fokus', vorgabe: ['Herausbildung von Wachstumsregionen', 'Fokus: Veränderung von Raumstrukturen im Kontext von Digitalisierung (Standortfaktor digitale Infrastruktur, Onlinehandel, Verlagerung von Arbeitsplätzen, digital vernetzte Güter- und Personenverkehre, Veränderung von Pendlerströmen)'], points: ['Clusters (e.g. Silicon Valley), high-tech regions', 'E-commerce logistics, remote work and commuting'] },
        ],
      },
      {
        name: 'IF 5: Stadtentwicklung und Stadtstrukturen',
        intro: 'Urban development and urban structures',
        topics: [
          { id: 'if5-merkmale', title: 'Merkmale, Differenzierung & Wandel von Städten', tag: 'Fokus', vorgabe: ['Merkmale, innere Differenzierung und Wandel von Städten', 'Fokus: Entwicklung urbaner Räume im Kontext des Klimawandels', 'Fokus: Veränderung von Raumstrukturen im Kontext von Digitalisierung'], points: ['City models (European, North American, Latin American …)', 'Gentrification, suburbanisation, reurbanisation', 'Urban heat island, climate-adapted cities, smart city'] },
          { id: 'if5-metropol', title: 'Metropolisierung & Marginalisierung', vorgabe: ['Metropolisierung und Marginalisierung als Elemente eines weltweiten Verstädterungsprozesses'], points: ['Megacities, primacy, informal settlements (slums)', 'Push and pull factors of rural-urban migration'] },
          { id: 'if5-demografie', title: 'Demografischer & sozialer Wandel in der Stadt', vorgabe: ['Demografischer und sozialer Wandel als Herausforderung für zukunftsorientierte Stadtentwicklung'], points: ['Ageing, segregation, affordable housing, shrinking cities'] },
        ],
      },
      {
        name: 'IF 6: Sozioökonomische Entwicklungsstände von Räumen',
        intro: 'Socio-economic development of regions',
        topics: [
          { id: 'if6-disparitaeten', title: 'Merkmale & Ursachen räumlicher Disparitäten', vorgabe: ['Merkmale und Ursachen räumlicher Disparitäten'], points: ['Indicators: GDP, HDI, Gini coefficient', 'Development theories, core-periphery'] },
          { id: 'if6-demografie', title: 'Demografische Prozesse & Tragfähigkeit', vorgabe: ['Demografische Prozesse in ihrer Bedeutung für die Tragfähigkeit von Räumen'], points: ['Demographic transition model, population pyramids', 'Carrying capacity'] },
          { id: 'if6-strategien', title: 'Strategien gegen Disparitäten', vorgabe: ['Strategien und Instrumente zur Reduzierung regionaler, nationaler und globaler Disparitäten'], points: ['Development cooperation, SDGs, microcredits, fair trade, regional policy (EU)'] },
        ],
      },
      {
        name: 'IF 7: Dienstleistungen in Wirtschafts- und Beschäftigungsstrukturen',
        intro: 'Services and their importance for economic and employment structures',
        topics: [
          { id: 'if7-tertiaer', title: 'Tertiärisierung', vorgabe: ['Entwicklung von Wirtschafts- und Beschäftigungsstrukturen im Prozess der Tertiärisierung'], points: ['Three-sector model (Fourastié)', 'Knowledge-based services, financial centres'] },
          { id: 'if7-tourismus', title: 'Wirtschaftsfaktor Tourismus', vorgabe: ['Wirtschaftsfaktor Tourismus in seiner Bedeutung für unterschiedlich entwickelte Räume'], points: ['Mass tourism vs. sustainable tourism, overtourism', 'Tourism in developing countries: chances and risks'] },
        ],
      },
    ],
  };

  const SUBJECTS = [mathe, englisch, chemie, erdkunde];

  // ---------------- Termine ----------------
  const EVENTS = [
    // Ferien NRW (Ferienordnung, schulministerium.nrw)
    { date: '2026-12-23', end: '2027-01-06', title: 'Weihnachtsferien', type: 'ferien' },
    { date: '2027-03-22', end: '2027-04-03', title: 'Osterferien', type: 'ferien' },
    { date: '2027-05-18', title: 'Pfingstferien (1 Tag)', type: 'ferien' },
    { date: '2027-07-19', end: '2027-08-31', title: 'Sommerferien', type: 'ferien' },
    // Gesetzliche Feiertage NRW
    { date: '2027-01-01', title: 'Neujahr', type: 'ferien' },
    { date: '2027-03-26', title: 'Karfreitag', type: 'ferien' },
    { date: '2027-03-29', title: 'Ostermontag', type: 'ferien' },
    { date: '2027-05-01', title: 'Tag der Arbeit', type: 'ferien' },
    { date: '2027-05-06', title: 'Christi Himmelfahrt', type: 'ferien' },
    { date: '2027-05-17', title: 'Pfingstmontag', type: 'ferien' },
    { date: '2027-05-27', title: 'Fronleichnam', type: 'ferien' },
    // Rahmentermine Abitur 2027 (Runderlass vom 30.5.2025)
    { date: '2026-12-22', title: 'Ende 1. Halbjahr Q2', type: 'schule', note: 'Letzter Schultag vor den Weihnachtsferien.' },
    { date: '2027-01-15', title: 'Ausgabe der Schullaufbahnbescheinigungen', type: 'schule' },
    { date: '2027-03-18', title: 'Zulassung: 1. Konferenz des Zentralen Abiturausschusses', type: 'schule', note: 'Entscheidung über die Zulassung zur Abiturprüfung.' },
    { date: '2027-03-19', title: 'Letzter Unterrichtstag Q2', type: 'schule' },
    { date: '2027-04-05', end: '2027-04-09', title: 'Prüfungsvorbereitung an der Schule (Pflicht)', type: 'schule', note: 'Teilnahme ist verpflichtend; Organisation durch deine Schule.' },
    { date: '2027-04-13', end: '2027-05-05', title: 'Zeitraum schriftliche Abiturprüfungen', type: 'schule' },
    { date: '2027-04-21', time: '09:00', title: 'Abitur Chemie (GK)', type: 'abi', subject: 'chemie' },
    { date: '2027-04-30', time: '09:00', title: 'Abitur Englisch (LK)', type: 'abi', subject: 'englisch' },
    { date: '2027-05-05', time: '09:00', title: 'Abitur Mathematik (LK)', type: 'abi', subject: 'mathe' },
    { date: '2027-05-10', title: 'Ab heute: mündliche Prüfungen im 4. Fach (Erdkunde)', type: 'abi', subject: 'erdkunde', note: 'Deinen genauen Termin legt die Schule fest.' },
    { date: '2027-05-11', title: 'Nachschreibtermin Chemie', type: 'schule', subject: 'chemie', note: 'Nur bei Krankheit o. Ä. am Haupttermin.' },
    { date: '2027-05-20', title: 'Nachschreibtermin Englisch', type: 'schule', subject: 'englisch', note: 'Nur bei Krankheit o. Ä. am Haupttermin.' },
    { date: '2027-05-24', title: 'Nachschreibtermin Mathematik', type: 'schule', subject: 'mathe', note: 'Nur bei Krankheit o. Ä. am Haupttermin.' },
    { date: '2027-07-02', title: 'Letzter Tag mündliche Prüfungen im 1.–3. Fach', type: 'schule' },
    { date: '2027-07-03', title: 'Spätester Tag der Zeugnisausgabe', type: 'schule', note: 'Den genauen Termin legt deine Schule fest.' },
  ];

  const GENERAL_INFO = [
    {
      title: 'Deine Abiturfächer',
      items: [
        '1./2. Fach: Mathematik LK und Englisch LK – schriftlich',
        '3. Fach: Chemie GK – schriftlich',
        '4. Fach: Erdkunde bilingual (Englisch) – mündlich',
        'Zusätzliche mündliche Prüfungen im 1.–3. Fach sind möglich (freiwillig oder von der Schule angesetzt) – spätestens am 2.7.2027.',
      ],
    },
    {
      title: 'So wird das Abi berechnet (Überblick)',
      items: [
        'Gesamtqualifikation: max. 900 Punkte = Block I (Qualifikationsphase, max. 600) + Block II (Abiturprüfung, max. 300).',
        'Block II: Die Punkte jedes der 4 Prüfungsfächer werden ×5 gerechnet; bei zusätzlicher mündlicher Prüfung zählt schriftlich doppelt, mündlich einfach.',
        'Bestehen: mind. 200 Punkte in Block I und mind. 100 Punkte in Block II; in Block II mind. 2 Fächer mit je mind. 25 Punkten (5 Punkte ×5), darunter ein LK.',
        'Ab 300 Punkten bestanden (Note 4,0); ab 823 Punkten Note 1,0.',
        'Die genauen Regeln (APO-GOSt) und deine persönliche Berechnung bekommst du von deiner Beratungslehrkraft.',
      ],
    },
    {
      title: 'Tipps für die Prüfungsphase',
      items: [
        'Osterferien (22.3.–3.4.) gut nutzen: Danach folgt direkt die Pflicht-Prüfungsvorbereitung und am 21.4. Chemie.',
        'Alte Abituraufgaben üben – deine Schule hat Zugriff auf die Aufgaben der Vorjahre.',
        'Alle Prüfungen beginnen um 9:00 Uhr – sei früh da und denk an Ausweis, Taschenrechner, Wörterbücher.',
        'Die Vorbereitung entsprechend den Vorgaben liegt laut Erlass „grundsätzlich in der Verantwortung der Schülerinnen und Schüler selbst“.',
      ],
    },
  ];

  const SOURCES = [
    { label: 'Vorgaben Abitur 2027 – Mathematik', url: 'https://www.standardsicherung.schulministerium.nrw.de/system/files/media/document/file/mathematik_2027_gg.pdf' },
    { label: 'Vorgaben Abitur 2027 – Englisch (geänderte Fassung)', url: 'https://www.standardsicherung.schulministerium.nrw.de/system/files/media/document/file/englisch_2027_gg_neu.pdf' },
    { label: 'Vorgaben Abitur 2027 – Chemie', url: 'https://www.standardsicherung.schulministerium.nrw.de/system/files/media/document/file/chemie_2027_gg.pdf' },
    { label: 'Vorgaben Abitur 2027 – Geographie', url: 'https://www.standardsicherung.schulministerium.nrw.de/system/files/media/document/file/geographie_2027_gg.pdf' },
    { label: 'Rahmentermine und Fachprüfungstermine Abitur 2027 (BASS)', url: 'https://bass.schule.nrw/pdf/192.pdf' },
    { label: 'Ferienordnung NRW bis 2029/30', url: 'https://www.schulministerium.nrw/service/ferienordnung-nrw-bis-2029-30' },
    { label: 'Ländergemeinsame Formelsammlung & Mathe-Materialien', url: 'https://www.standardsicherung.schulministerium.nrw.de/zentralabitur-gost/faecher/mathematik' },
  ];

  return { SUBJECTS, EVENTS, EVENT_TYPES, GENERAL_INFO, SOURCES, DATA_STAND };
})();
