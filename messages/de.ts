import { COMPANY, PRODUCT, SITE } from "@/lib/site";

/**
 * Alle Texte der Startseite (Deutsch). Die englische Fassung in en.ts hat
 * exakt dieselbe Struktur. „[1]“ in Antworten wird als Quellen-Marker
 * gerendert, {name} sind Platzhalter.
 *
 * Schritte in Demos: [toolId, Beschriftung, Zähler]
 */
export const de = {
  meta: {
    title: `${COMPANY}: maßgeschneiderte KI-Lösungen für Unternehmen aus Hamburg`,
    description: `${COMPANY} aus Hamburg entwickelt maßgeschneiderte KI-Lösungen für Unternehmen, passend zu Ihren Abläufen und Systemen. Dazu kommt unser Produkt ${PRODUCT}: ein KI-Agent für jede Abteilung.`,
    ogLocale: "de_DE",
  },

  productMeta: {
    title: `${PRODUCT}: ein KI-Agent für jede Abteilung | ${COMPANY}`,
    description: `${PRODUCT} bündelt Ihr Firmenwissen und gibt jeder Abteilung einen eigenen KI-Agenten. Jede Antwort mit Quelle, jeder Versand mit Ihrer Freigabe. Ein Produkt von ${COMPANY} aus Hamburg.`,
  },

  nav: {
    links: [
      { href: "#leistungen", label: "Leistungen" },
      { href: "#ablauf", label: "Ablauf" },
      { href: "#kundenstimmen", label: "Kundenstimmen" },
      { href: "#ueber-uns", label: "Über uns" },
      { href: "/de/guides", label: "Guides" },
    ],
    cta: "Erstgespräch buchen",
    switch: { href: "/de/solvo-os", label: PRODUCT },
    menu: "Menü öffnen",
    close: "Menü schließen",
    language: "Sprache",
    skip: "Zum Inhalt springen",
  },

  // Navigation auf der Produktseite /solvo-os: kein Umschalter, das Logo führt zurück zur Startseite
  productNav: {
    links: [
      { href: "#plattform", label: "Plattform" },
      { href: "#ablauf", label: "So funktioniert's" },
      { href: "#agenten", label: "Agenten" },
      { href: "#integrationen", label: "Integrationen" },
      { href: "#faq", label: "FAQ" },
    ],
    cta: "Auf die Warteliste",
  },

  depts: {
    sales: { name: "Vertrieb", agent: "Vertriebs-Agent", line: "Zielkunden · Ansprache · Nachfassen" },
    marketing: { name: "Marketing", agent: "Marketing-Agent", line: "Inhalte · Kampagnen · Reichweite" },
    service: { name: "Kundenservice", agent: "Service-Agent", line: "Anfragen · Tickets · Wissen" },
    operations: { name: "Betrieb", agent: "Betriebs-Agent", line: "Projekte · Termine · Abläufe" },
    finance: { name: "Finanzen", agent: "Finanz-Agent", line: "Rechnungen · Zahlungen · Liquidität" },
    admin: { name: "Verwaltung", agent: "Verwaltungs-Agent", line: "Dokumente · Verträge · Fristen" },
    people: { name: "Personal", agent: "Personal-Agent", line: "Bewerbungen · Onboarding · Urlaub" },
    insights: { name: "Analyse", agent: "Analyse-Agent", line: "Kennzahlen · Berichte · Markt" },
  },

  hero: {
    titleA: "Ihr Unternehmen arbeitet weiter.",
    titleB: "Auch wenn Ihre Mitarbeiter Feierabend haben.",
    sub: `${PRODUCT} gibt jeder Abteilung einen eigenen KI-Agenten. Er kennt Ihr Firmenwissen, arbeitet in Ihren Apps und erledigt wiederkehrende Jobs nach Zeitplan. Was Ihr Haus verlassen soll, geben Sie vorher frei.`,
    cta: "Auf die Warteliste",
    cta2: "So funktioniert's",
    try: "Probieren:",
    placeholder: "Fragen Sie Ihr Unternehmen …",
    send: "Senden",
    searching: "Durchsucht {n} Quellen",
    meta: "{n} Quellen · 1,4 s",
    asked: "Sie fragten",
    statusAsking: "Fragt …",
    statusThinking: "Denkt nach …",
    statusAnswering: "Antwortet …",
    statusDone: "Beantwortet in 1,4 s",
    caption: "FIRMENWISSEN",
    demos: [
      {
        dept: "sales",
        q: "Welches Angebot haben wir der Müller GmbH geschickt?",
        tools: ["googledrive", "gmail", "hubspot"],
        a: "Am 12. September ging Angebot A-2041 über 18.400 € an die Müller GmbH [1]. Herr Kaya hat am 19. nachgefragt [2], der Deal steht in HubSpot auf „Verhandlung“ [3].",
        sources: [["googledrive", "Angebot A-2041.pdf"], ["gmail", "Re: Ihr Angebot"], ["hubspot", "Deal · Müller GmbH"]],
      },
      {
        dept: "service",
        q: "Welche Fragen kamen diese Woche am häufigsten?",
        tools: ["zendesk", "gmail", "notion"],
        a: "Am häufigsten ging es um Lieferzeiten (41 Anfragen) [1] und um Rechnungskopien (23) [2]. Für beides gibt es schon Antworten in Ihrer Wissensbasis [3].",
        sources: [["zendesk", "Tickets · KW 45"], ["gmail", "Service-Postfach"], ["notion", "FAQ intern"]],
      },
      {
        dept: "finance",
        q: "Welche Rechnungen sind seit über 30 Tagen offen?",
        tools: ["datev", "stripe", "gmail"],
        a: "Sechs Rechnungen sind über 30 Tage offen, zusammen 21.300 € [1]. Zwei Kunden haben schon eine Erinnerung erhalten [2]. Die übrigen Mahnungen sind vorbereitet und warten auf Ihre Freigabe.",
        sources: [["datev", "Offene Posten"], ["gmail", "Zahlungserinnerungen"]],
      },
      {
        dept: "marketing",
        q: "Welcher Beitrag hat letzten Monat die meisten Anfragen gebracht?",
        tools: ["googleanalytics", "linkedin", "mailchimp"],
        a: "Die Fallstudie zur Lagerautomatisierung brachte 38 von 112 Anfragen [1]. LinkedIn-Beiträge mit Kundenzitat wurden doppelt so oft geklickt [2], der Oktober-Newsletter brachte weitere 21 [3].",
        sources: [["googleanalytics", "Anfragen · Oktober"], ["linkedin", "Beitrags-Statistik"], ["mailchimp", "Newsletter Oktober"]],
      },
    ],
  },

  band: { label: "Arbeitet mit den Tools, die Sie schon nutzen" },

  compare: {
    eyebrow: `Ohne und mit ${PRODUCT}`,
    title: "Alles an einem Ort.\nUnd jeder Agent kennt Sie.",
    sub: `Ohne ${PRODUCT} ist Ihre Arbeit über viele Websites und KI-Anbieter verteilt, und jede KI fängt wieder bei null an. Mit ${PRODUCT} arbeiten alle Agenten an einem Ort und teilen dasselbe Firmenwissen.`,
    off: `Ohne ${PRODUCT}`,
    on: `Mit ${PRODUCT}`,
    greet: "Wie kann ich helfen?",
    context: "Kurz zu unserer Firma: Wir sind …",
    explained: "Firma {n}× erklärt",
    open: "{n} Fenster offen",
    nav: ["Chat", "Agenten", "Jobs", "Wissen", "Apps", "Kosten"],
    team: "Ihr Team",
    hello: "Guten Morgen.",
    waits: "Eine Freigabe wartet auf Sie.",
    clear: "Alles freigegeben. Die Agenten arbeiten weiter.",
    ask: "Fragen Sie nach dem Stand …",
    waiting: "Wartet auf Ihre Freigabe",
    view: "Ansehen",
    approve: "Freigeben",
    approved: "Freigegeben",
    running: "Läuft gerade",
    briefing: "Tagesbriefing",
    brief: [["Freigaben warten auf Sie", ""], ["Läufe über Nacht erledigt", "12"], ["Termine heute", "2"]],
    memory: "Gemeinsames Firmenwissen",
    memoryText: "Alle 8 Agenten kennen Ihre Firma.",
    apps: "Verbundene Apps",
    offList: [
      ["Jede KI in einem eigenen Tab.", "ChatGPT hier, Claude dort, dazu Mail, CRM und Tabellen."],
      ["Jedes Mal von vorn.", "Jeder neue Chat fängt bei null an, Sie erklären Ihre Firma wieder."],
      ["Kein Überblick.", "Wer hat was gefragt, welche Antwort stimmt, wo liegt die Datei?"],
    ],
    onList: [
      ["Ein Ort für alles.", "Alle Agenten, KI-Modelle und Tools in einem Fenster."],
      ["Ein Gedächtnis für alle Agenten.", "Jeder Agent weiß, wer Sie sind und was Ihre Firma macht."],
      ["Überblick auf einen Blick.", "Sie sehen, welcher Agent gerade woran arbeitet."],
    ],
  },

  how: {
    eyebrow: "So funktioniert's",
    title: "Verbinden. Jobs festlegen. Arbeiten lassen.",
    connectLabel: "Apps verbinden",
    connect: "Verbinden",
    connected: "Verbunden",
    auditLabel: "Abteilungen einrichten",
    audited: "{n} von 8 eingerichtet",
    workLabel: "Agenten bei der Arbeit",
    status: { queued: "Wartet", working: "Läuft", done: "Fertig" },
    workRows: [
      { dept: "sales", job: "Erstansprache schreiben", result: "12 Entwürfe erstellt" },
      { dept: "finance", job: "Mahnungen vorbereiten", result: "6 Mahnungen bereit" },
      { dept: "service", job: "Tickets beantworten", result: "18 Antworten vorbereitet" },
    ],
    steps: [
      { title: "Apps verbinden", text: "Postfach, Ablage, CRM und Buchhaltung verbinden Sie mit wenigen Klicks. Aus Ihren Dokumenten, E-Mails und Ihrer Website entsteht das Firmenwissen, auf das alle Agenten zugreifen." },
      { title: "Jobs festlegen", text: "Sagen Sie dem Agenten im Chat, was er regelmäßig erledigen soll. Daraus wird ein Job, der nach Zeitplan läuft oder sobald eine neue E-Mail oder Datei ankommt." },
      { title: "Agenten arbeiten lassen", text: "Die Agenten erledigen ihre Jobs und legen Ihnen vor, was hinausgehen soll. Sie geben frei, ändern oder lehnen ab." },
    ],
  },

  features: {
    eyebrow: `Was ${PRODUCT} kann`,
    title: "Kennt Ihr Unternehmen.\nErledigt die Arbeit.",
    answers: {
      title: "Antworten mit Quellen.",
      text: "Fragen Sie alles zu Ihrem Unternehmen. Unter jeder Antwort steht, aus welcher Datei, E-Mail oder welchem Datensatz sie stammt.",
      q: "Welche Zahlungsziele haben wir mit Becker & Sohn vereinbart?",
      steps: [["googledrive", "Google Drive durchsucht", "14 Dateien"], ["gmail", "Verlängerung gelesen", "6 E-Mails"], ["datev", "Rechnungen in DATEV geprüft", "2 Belege"]],
      answered: "Aus 3 Quellen beantwortet",
      a: "30 Tage netto, 2 % Skonto bei Zahlung innerhalb von 10 Tagen [1]. Das gilt seit der Verlängerung im März [2], die letzten beiden Rechnungen kamen pünktlich [3].",
      sources: [["Rahmenvertrag v3.pdf", "Seite 4"], ["Re: Verlängerung", "12. März"], ["RE-2207, RE-2231", "DATEV"]],
      followup: "Rückfrage stellen …",
    },
    agents: {
      title: "Ein Agent für jede Abteilung.",
      text: "Jeder Agent hat seinen Tonfall, seine Regeln und sein Abteilungswissen. Die Zentrale behält den Überblick und gibt Aufträge an den passenden Agenten weiter.",
      running: "Aktiv",
      skills: "Jobs",
      counts: [18, 14, 16, 15, 17, 12, 10, 11],
    },
    models: {
      title: "Das passende Modell für jeden Agenten.",
      text: "Jeder Agent bekommt das Modell, das zu seiner Arbeit passt, dazu bis zu drei Ersatzmodelle. Fällt ein Anbieter aus, arbeitet der Agent mit dem nächsten weiter.",
      label: "Modell für den Finanz-Agenten",
      more: "+ bis zu 3 Ersatzmodelle",
      runs: "Ausführungen diesen Monat",
      runsCount: "1.284",
    },
    spend: {
      title: "Volle Kostenkontrolle.",
      text: "Sie legen ein Monatsbudget fest und sehen in Euro, was jede Abteilung verbraucht. Ist das Budget aufgebraucht, halten die Agenten an.",
      of: "von 600 € diesen Monat",
      pause: "Bei Limit pausieren",
    },
    skills: {
      title: "Jobs in Ihren Worten.",
      text: "Beschreiben Sie im Chat, was erledigt werden soll. Der Agent macht daraus einen Job und fragt nach, wann er laufen soll.",
      tag: "Vertrieb · Neuer Job",
      name: "Fällige Follow-ups",
      rows: [["WANN", "Jeden Werktag um 8 Uhr"], ["DANN", "Offene Kontakte prüfen, Nachfass-Mails entwerfen"], ["UND", "Jede Mail einzeln zur Freigabe vorlegen"]],
    },
    briefing: {
      title: "Ein Tagesbriefing für jeden.",
      text: "Jeden Morgen sieht jede Person, was die Agenten erledigt haben, was auf Freigabe wartet und welche Termine und E-Mails anstehen. Auf Wunsch kommt das Briefing per E-Mail.",
      from: "Tagesbriefing",
      time: "Di, 7:30",
      hello: "Guten Morgen, Sam.",
      rows: [["Freigaben warten auf Sie", "3"], ["Läufe über Nacht erledigt", "12"], ["Termine heute", "2"], ["Wichtige E-Mails", "5"], ["Besprechung von gestern zusammengefasst", "1"]],
    },
    private: {
      title: "Jede App nur für die Richtigen.",
      text: "Pro App legen Sie fest, wer sie nutzen darf: alle, nur Admins oder einzelne Abteilungen. Private Chats sieht nur, wer sie führt.",
      connecting: "Wird eingerichtet …",
      rows: [["gmail", "info@ihrefirma.de", "Alle", "all"], ["hubspot", "CRM", "Vertrieb", "lock"], ["datev", "Buchhaltung", "Finanzen", "lock"], ["stripe", "Zahlungen", "Nur Admins", "lock"], ["linkedin", "Unternehmensseite", "Marketing", "lock"]],
    },
    providers: {
      title: "Jeder KI-Anbieter. Auch lokale KI.",
      text: "Claude, GPT, Gemini, Mistral oder ein offenes Modell auf Ihrem eigenen Server: Sie binden sich an keinen Anbieter. Mit lokaler KI verlassen Ihre Daten das Haus nicht.",
      cloud: "Cloud-Anbieter",
      local: "Ihr Server",
      cloudRows: [["claude", "Anthropic"], ["openai", "OpenAI"], ["gemini", "Google"], ["mistral", "Mistral AI"]],
      localRows: ["Llama", "Qwen", "Gemma", "Mistral"],
      localSub: "Offenes Modell, läuft bei Ihnen",
      cloudNote: "Anbieter wechseln Sie pro Agent",
      localNote: "Keine Daten nach außen",
    },
  },

  team: {
    eyebrow: "Agenten",
    title: "Lernen Sie Ihr Team kennen.",
    sub: "Ein Agent pro Abteilung, jeder mit eigenen Jobs. Wählen Sie eine Abteilung und einen Job und sehen Sie zu, wie der Agent arbeitet.",
    startWith: "Starten mit",
    jobsToRun: "Jobs zum Ausführen",
    worksWith: "Arbeitet mit",
    used: "Genutzt",
    working: "Arbeitet …",
    done: "Fertig",
    message: "Nachricht an den {agent}",
    user: "SL",
    depts: {
      sales: {
        more: ["Leads aus Anfragen anlegen", "Angebote nachfassen", "CRM aktuell halten", "Gesprächsnotizen zusammenfassen"],
        tools: ["hubspot", "linkedin", "gmail", "googlesheets"],
        jobs: [
          { title: "Zielkundenliste erstellen", prompt: "Finde Handwerksbetriebe in Hamburg mit 20 bis 80 Mitarbeitenden.", steps: [["linkedin", "LinkedIn und Firmenregister durchsucht", "214 Firmen"], ["hubspot", "Mit Ihrem Idealkunden abgeglichen", "48 Treffer"]], a: "48 Betriebe passen zu Ihrem Idealkunden [1], bei 31 ist die Geschäftsführung namentlich bekannt [2].", result: "Zielkundenliste fertig", lines: ["48 Firmen, 31 mit Ansprechpartner", "In HubSpot gespeichert · Q4-Ziele"] },
          { title: "Persönliche Erstansprache schreiben", prompt: "Schreib Erstansprachen für die Q4-Zielkunden.", steps: [["hubspot", "Zielkunden aus HubSpot geladen", "48 Firmen"], ["googledocs", "In Ihrem Tonfall formuliert", "48 Entwürfe"]], a: "Jede Nachricht greift ein aktuelles Projekt der Firma auf [1] und folgt Ihrem Leitfaden für die Erstansprache [2].", result: "48 Entwürfe bereit", lines: ["Zur Prüfung in HubSpot-Sequenzen", "„Ihr Umbau am Hafen ist uns aufgefallen …“"] },
          { title: "Nachfass-Sequenzen starten", prompt: "Fasse bei allen nach, die seit 5 Tagen nicht geantwortet haben.", steps: [["gmail", "Offene Verläufe geprüft", "63 Verläufe"], ["hubspot", "Nachfass-Termine geplant", "19 Kontakte"]], a: "19 Kontakte bekommen eine zweite Nachricht [1]. Sobald jemand antwortet, stoppt die Sequenz automatisch [2].", result: "19 Nachfassungen geplant", lines: ["Versand Di bis Do, 9 bis 11 Uhr", "Stoppt bei jeder Antwort"] },
        ],
      },
      marketing: {
        more: ["LinkedIn-Post schreiben", "Kundenstimmen sammeln", "Website-Texte prüfen", "Themen für Beiträge finden"],
        tools: ["linkedin", "mailchimp", "googleanalytics", "meta"],
        jobs: [
          { title: "Beiträge für die Woche planen", prompt: "Plane fünf LinkedIn-Beiträge zu unserer neuen Fallstudie.", steps: [["googledrive", "Fallstudie und Kundenzitate gelesen", "3 Dokumente"], ["linkedin", "Beste Posting-Zeiten ermittelt", "90 Tage"]], a: "Fünf Beiträge mit unterschiedlichem Einstieg sind entworfen [1], terminiert auf die Zeiten mit der höchsten Reichweite [2].", result: "5 Beiträge eingeplant", lines: ["Mo bis Fr, jeweils 8:30 Uhr", "Warten auf Ihre Freigabe"] },
          { title: "Newsletter entwerfen", prompt: "Entwirf den November-Newsletter aus den Neuigkeiten des Monats.", steps: [["notion", "Neuigkeiten aus Notion gesammelt", "7 Einträge"], ["mailchimp", "Vorlage und Liste vorbereitet", "1.240 Empfänger"]], a: "Der Newsletter hat drei Themen und einen klaren Aufruf zum Erstgespräch [1]. Betreffzeilen in zwei Varianten für den A/B-Test liegen bei [2].", result: "Newsletter-Entwurf fertig", lines: ["2 Betreffzeilen zum Testen", "Versand geplant: Di, 10 Uhr"] },
          { title: "Kampagnen auswerten", prompt: "Welche Kampagne hat im Oktober am meisten gebracht?", steps: [["googleanalytics", "Anfragen nach Quelle ausgewertet", "112 Anfragen"], ["meta", "Anzeigenkosten abgeglichen", "4 Kampagnen"]], a: "Die Fallstudien-Kampagne lag mit 9,80 € pro Anfrage vorn [1], die Image-Anzeigen kosteten fast das Dreifache [2].", result: "Bericht erstellt", lines: ["Empfehlung: Budget umschichten", "Als PDF in Drive abgelegt"] },
        ],
      },
      service: {
        more: ["E-Mails vorsortieren", "Rückrufe planen", "FAQ aktuell halten", "Beschwerden weitergeben"],
        tools: ["zendesk", "gmail", "whatsapp", "notion"],
        jobs: [
          { title: "Neue Tickets beantworten", prompt: "Beantworte die neuen Tickets aus der Nacht.", steps: [["zendesk", "Neue Tickets gelesen", "23 Tickets"], ["notion", "Passende Antworten im Wissen gefunden", "18 Treffer"]], a: "18 Tickets haben eine fertige Antwort aus Ihrer Wissensbasis [1]. Fünf brauchen einen Menschen und sind dem Team zugewiesen [2].", result: "18 Antworten vorbereitet", lines: ["5 Tickets ans Team übergeben", "Ø Antwortzeit: 4 Minuten"] },
          { title: "Häufige Fragen ins Wissen übernehmen", prompt: "Welche Fragen fehlen noch in unserer FAQ?", steps: [["zendesk", "Tickets der letzten 30 Tage gruppiert", "412 Tickets"], ["notion", "Mit der FAQ abgeglichen", "26 Artikel"]], a: "Sieben häufige Fragen haben noch keinen Artikel [1]. Entwürfe dafür liegen in Notion zur Prüfung bereit [2].", result: "7 neue FAQ-Artikel", lines: ["Entwürfe in Notion", "Deckt 14 % der Tickets ab"] },
          { title: "Auf Bewertungen antworten", prompt: "Antworte auf die neuen Google-Bewertungen.", steps: [["gmail", "Neue Bewertungen erfasst", "9 Bewertungen"], ["notion", "Tonalität aus dem Leitfaden übernommen", "1 Leitfaden"]], a: "Für alle neun Bewertungen gibt es eine persönliche Antwort [1]. Die zwei kritischen sind markiert und gehen an Sie [2].", result: "9 Antworten entworfen", lines: ["2 kritische zur Prüfung", "7 freigabebereit"] },
        ],
      },
      operations: {
        more: ["Termine abstimmen", "Material nachbestellen", "Protokolle verteilen", "Fristen im Blick behalten"],
        tools: ["asana", "googlecalendar", "slack", "googlesheets"],
        jobs: [
          { title: "Neues Projekt anlegen", prompt: "Lege das Projekt für die Müller GmbH an.", steps: [["asana", "Projektvorlage angewendet", "12 Aufgaben"], ["googlecalendar", "Auftakttermin gebucht", "Di, 10 Uhr"]], a: "Das Projekt steht mit allen Aufgaben und Zuständigkeiten [1]. Der Auftakttermin ist im Kalender aller Beteiligten [2].", result: "Projekt startklar", lines: ["12 Aufgaben verteilt", "Auftakt: Dienstag, 10 Uhr"] },
          { title: "Wöchentlichen Statusbericht senden", prompt: "Schick den Kunden ihren Wochenstatus.", steps: [["asana", "Fortschritt aller Projekte geprüft", "8 Projekte"], ["gmail", "Berichte formuliert", "8 E-Mails"]], a: "Jeder Kunde bekommt einen kurzen Bericht mit erledigten und nächsten Schritten [1]. Zwei Verzögerungen sind offen benannt [2].", result: "8 Berichte versandbereit", lines: ["2 Verzögerungen markiert", "Versand nach Ihrer Freigabe"] },
          { title: "Engpässe erkennen", prompt: "Wo hakt es diese Woche?", steps: [["asana", "Überfällige Aufgaben gesucht", "14 Aufgaben"], ["slack", "Rückfragen im Team gelesen", "3 Kanäle"]], a: "Drei Projekte warten auf Material [1], zwei auf Freigaben vom Kunden [2]. Die Verantwortlichen sind informiert.", result: "Engpass-Übersicht fertig", lines: ["5 Projekte betroffen", "In Slack geteilt"] },
        ],
      },
      finance: {
        more: ["Zahlungseingänge prüfen", "Belege zuordnen", "Rechnungen erstellen", "Liquidität planen"],
        tools: ["datev", "stripe", "gmail", "googlesheets"],
        jobs: [
          { title: "Offene Rechnungen anmahnen", prompt: "Mahne alle Rechnungen an, die über 30 Tage offen sind.", steps: [["datev", "Offene Posten in DATEV geprüft", "14 Rechnungen"], ["gmail", "Frühere Erinnerungen gelesen", "6 Verläufe"]], a: "Sechs Rechnungen sind über 30 Tage offen, zusammen 21.300 € [1]. Die Erinnerungen sind in Ihrem Ton formuliert und gehen von Ihrem Postfach aus [2].", result: "6 Mahnungen vorbereitet", lines: ["21.300 € offen", "Versand aus Ihrem Postfach"] },
          { title: "Marge pro Kunde berichten", prompt: "Wie hoch war die Marge pro Kunde im Oktober?", steps: [["datev", "Umsätze und Kosten zugeordnet", "38 Kunden"], ["googlesheets", "Stunden aus der Zeiterfassung geladen", "1.120 Std."]], a: "Die durchschnittliche Marge lag bei 34 % [1]. Drei Kunden liegen unter 15 %, vor allem wegen ungeplanter Zusatzstunden [2].", result: "Margen-Bericht fertig", lines: ["3 Kunden unter 15 %", "Als Tabelle in Drive"] },
          { title: "Monatsabschluss vorbereiten", prompt: "Bereite den Monatsabschluss für Oktober vor.", steps: [["stripe", "Zahlungen mit Konto abgeglichen", "412 Buchungen"], ["datev", "Belege zugeordnet", "389 Belege"]], a: "412 Buchungen sind abgeglichen [1]. Drei Belege fehlen noch, darunter eine Stripe-Auszahlung über 2.400 € [2].", result: "Abschluss vorbereitet", lines: ["3 Punkte zur Prüfung", "Bericht an die Steuerkanzlei"] },
        ],
      },
      admin: {
        more: ["Verträge ablegen", "An Fristen erinnern", "Formulare ausfüllen", "Post verteilen"],
        tools: ["googledrive", "docusign", "outlook", "notion"],
        jobs: [
          { title: "Eingangspost sortieren", prompt: "Sortiere die eingescannte Post von heute.", steps: [["googledrive", "Scans gelesen und erkannt", "27 Dokumente"], ["outlook", "An zuständige Personen verteilt", "6 Personen"]], a: "Alle 27 Dokumente sind erkannt und abgelegt [1]. Zwei Schreiben haben eine Frist und stehen oben auf Ihrer Liste [2].", result: "Post verteilt", lines: ["2 Fristen markiert", "Abgelegt nach Ihrem Ordnersystem"] },
          { title: "Vertragsfristen überwachen", prompt: "Welche Verträge laufen in den nächsten 90 Tagen aus?", steps: [["googledrive", "Verträge durchsucht", "64 Verträge"], ["notion", "Fristenliste aktualisiert", "5 Fristen"]], a: "Fünf Verträge laufen in den nächsten 90 Tagen aus [1], bei zweien endet die Kündigungsfrist schon in drei Wochen [2].", result: "Fristen-Übersicht fertig", lines: ["2 dringend", "Erinnerungen im Kalender"] },
          { title: "Angebot zur Unterschrift senden", prompt: "Schick das Angebot A-2041 zur Unterschrift.", steps: [["googledrive", "Finale Version gefunden", "Angebot A-2041"], ["docusign", "Signatur-Umschlag erstellt", "2 Unterzeichner"]], a: "Das Angebot ist zur digitalen Unterschrift unterwegs [1]. Sie bekommen Bescheid, sobald beide Seiten unterschrieben haben [2].", result: "Zur Unterschrift versendet", lines: ["2 Unterzeichner", "Erinnerung nach 3 Tagen"] },
        ],
      },
      people: {
        more: ["Stellenanzeigen schreiben", "Bewerbern antworten", "Urlaub eintragen", "Zeugnisse entwerfen"],
        tools: ["personio", "gmail", "googlecalendar", "notion"],
        jobs: [
          { title: "Bewerbungen vorsortieren", prompt: "Sortiere die Bewerbungen für die Projektleitung vor.", steps: [["personio", "Bewerbungen gelesen", "37 Bewerbungen"], ["notion", "Mit dem Anforderungsprofil abgeglichen", "1 Profil"]], a: "Neun Bewerbungen erfüllen alle Muss-Kriterien [1]. Für jede gibt es eine kurze Zusammenfassung mit Stärken und offenen Fragen [2].", result: "9 Kandidaten vorgeschlagen", lines: ["Zusammenfassungen in Personio", "Entscheidung bleibt bei Ihnen"] },
          { title: "Onboarding vorbereiten", prompt: "Bereite das Onboarding für Lena ab dem 1. Dezember vor.", steps: [["notion", "Onboarding-Plan erstellt", "14 Schritte"], ["googlecalendar", "Einführungstermine gebucht", "5 Termine"]], a: "Lenas erste zwei Wochen sind geplant [1]. Zugänge sind beantragt und das Team ist informiert [2].", result: "Onboarding startklar", lines: ["5 Einführungstermine", "Zugänge beantragt"] },
          { title: "Fragen zum Urlaub beantworten", prompt: "Wie viele Urlaubstage hat das Team noch übrig?", steps: [["personio", "Urlaubskonten gelesen", "22 Personen"], ["googlecalendar", "Geplante Abwesenheiten geprüft", "Dezember"]], a: "Im Schnitt sind noch 6 Tage offen [1]. In der Woche vor Weihnachten sind schon 9 von 22 Personen abwesend [2].", result: "Übersicht erstellt", lines: ["Engpass KW 51", "Hinweis an die Teamleitung"] },
        ],
      },
      insights: {
        more: ["Kennzahlen täglich melden", "Umfragen auswerten", "Marktpreise beobachten", "Monatsbericht erstellen"],
        tools: ["googleanalytics", "googlesheets", "hubspot", "postgresql"],
        jobs: [
          { title: "Wochenbericht für die Geschäftsführung", prompt: "Erstelle den Wochenbericht für die Geschäftsführung.", steps: [["hubspot", "Pipeline und Abschlüsse geladen", "42 Deals"], ["googlesheets", "Kennzahlen zusammengeführt", "4 Quellen"]], a: "Umsatz liegt 8 % über Plan [1], die Pipeline ist um 60.000 € gewachsen [2]. Auffällig: Die Antwortzeit im Service ist gestiegen [3].", result: "Wochenbericht fertig", lines: ["1 Seite, 6 Kennzahlen", "Per E-Mail um 8 Uhr"] },
          { title: "Wettbewerber beobachten", prompt: "Was haben unsere Wettbewerber diesen Monat verändert?", steps: [["googledocs", "Websites und Preislisten verglichen", "5 Anbieter"], ["linkedin", "Neuigkeiten gesammelt", "12 Meldungen"]], a: "Zwei Anbieter haben ihre Preise erhöht [1], einer bietet jetzt ein Paket für Handwerksbetriebe an [2].", result: "Wettbewerbs-Update fertig", lines: ["2 Preisänderungen", "1 neues Angebot"] },
          { title: "Abweichungen erklären", prompt: "Warum sind die Anfragen im Oktober gesunken?", steps: [["googleanalytics", "Besucher und Quellen verglichen", "2 Monate"], ["postgresql", "Anfragen aus der Datenbank geladen", "1.904 Einträge"]], a: "Der Rückgang kommt fast vollständig aus Google-Anzeigen, die am 9. Oktober pausiert wurden [1]. Organische Anfragen sind sogar gestiegen [2].", result: "Ursache gefunden", lines: ["Anzeigen pausiert seit 9.10.", "Organisch +12 %"] },
        ],
      },
    },
  },

  integrations: {
    eyebrow: "Integrationen",
    title: "Verbindet sich mit Ihren Tools.",
    sub: "Nach Einsatzbereich sortiert. Fehlt eine App, binden Sie sie als eigenen Connector an oder wir übernehmen das für Sie.",
    all: "Alle",
    cats: {
      project: "Projekte", finance: "Finanzen", mail: "E-Mail", comms: "Kommunikation", crm: "CRM & Service",
      storage: "Ablage", docs: "Dokumente", scheduling: "Termine & Formulare", marketing: "Marketing & Shop", data: "Daten & Automatisierung",
    },
    prev: "Zurück",
    next: "Weiter",
    page: "Seite {n}",
    missingTitle: "Ihr Tool ist nicht dabei?",
    missingText: "Sagen Sie uns, welches Sie nutzen. Wir bauen die Anbindung.",
    missingCta: "Anbindung anfragen",
  },

  founder: {
    eyebrow: "Über uns",
    title: "Wer für Ihr Ergebnis verantwortlich ist.",
    name: "Ali Alizadeh",
    role: "Gründer",
    bio: [
      "Ali Alizadeh hat Solvomind in Hamburg gegründet und begleitet jedes Projekt selbst, von der ersten Analyse bis zum laufenden Betrieb.",
      "Sie haben einen Ansprechpartner, der Ihr Unternehmen kennt, die Lösung selbst entwickelt und auch danach erreichbar bleibt.",
    ],
    principles: {
      eyebrow: "Prinzipien",
      title: "Woran Sie uns messen können.",
      items: [
        ["Direkter Draht", "Sie sprechen immer mit der Person, die Ihr Projekt umsetzt. Per Telefon, E-Mail oder Video."],
        ["Auf Ihren Systemen", "Wir bauen auf den Tools auf, die Sie schon nutzen, statt alles neu aufzusetzen."],
        ["Ein Mensch gibt frei", "Die KI übernimmt die Routine. Wichtige Entscheidungen bestätigt immer jemand aus Ihrem Team."],
        ["Erfolg vorher festgelegt", "Vor Projektbeginn legen wir gemeinsam fest, woran wir den Erfolg messen."],
      ],
      cta: "Erstgespräch buchen",
    },
  },

  data: {
    eyebrow: "Ihre Daten",
    title: "Ihre Daten bleiben Ihre Daten.",
    items: [
      ["Kein Training mit Ihren Daten", "Ihre Inhalte werden nie zum Trainieren von KI-Modellen verwendet."],
      ["Getrennt pro Unternehmen", "Jedes Unternehmen hat sein eigenes Firmenwissen, getrennt von allen anderen."],
      ["DSGVO & EU-Verarbeitung", "Verarbeitung nach europäischen Datenschutzstandards, auf Wunsch in Ihrer eigenen Umgebung."],
      ["Ein Mensch gibt frei", "Wichtige Schritte bestätigt immer jemand aus Ihrem Team."],
    ],
  },

  faq: {
    eyebrow: "FAQ",
    title: "Häufige Fragen.",
    items: [
      [`Was ist ${PRODUCT}?`, `Mit ${PRODUCT} arbeiten in Ihrem Unternehmen KI-Agenten im Hintergrund. Jede Abteilung bekommt einen eigenen Agenten. Er greift auf Ihre verbundenen Systeme zu, etwa E-Mail, CRM, Buchhaltung und Dateien, und erledigt selbstständig die Jobs, die Sie ihm beschrieben haben. Dabei bleibt alles nachvollziehbar: Sie sehen jeden Schritt, und nichts geht raus, bevor ein Mensch es freigegeben hat.`],
      ["Wie erledigt ein Agent einen Job?", "Sie beschreiben den Job in normalen Sätzen, zum Beispiel: „Prüfe jeden Morgen die offenen Rechnungen und bereite Mahnungen vor.“ Der Agent arbeitet dann nach Zeitplan oder sobald eine neue E-Mail oder Datei ankommt. Er liest in Ihren Systemen, nutzt Ihr Firmenwissen und belegt jede Antwort mit einer Quelle. Das Ergebnis legt er Ihnen zur Freigabe vor."],
      ["Welche KI steckt dahinter?", `Das entscheiden Sie. ${PRODUCT} arbeitet mit Claude, GPT, Gemini, Mistral und weiteren Anbietern, auch mit offenen Modellen auf Ihrem eigenen Server. Pro Agent wählen Sie ein Modell und bis zu drei Ersatzmodelle.`],
      ["Was dürfen die Agenten ohne mich?", "Lesen, suchen und Entwürfe schreiben. Alles, was etwas verändert oder Ihr Haus verlässt, etwa eine E-Mail, ein Beitrag oder ein Eintrag im CRM, legt der Agent Ihnen vorher zur Freigabe vor. Jobs mit Zeitplan fragen immer. Jede Aktion steht im Protokoll, und Ihr Tagesbriefing zeigt, was erledigt ist und was auf Sie wartet."],
      ["Wie behalte ich die Kosten im Griff?", "Unter jeder Antwort steht, was sie gekostet hat, in Euro. Für das ganze Unternehmen und für einzelne Agenten legen Sie ein Monatsbudget fest. Ist es aufgebraucht, halten die Agenten an."],
      ["Was passiert mit unseren Daten?", "Ihre Daten werden nie zum Training von KI-Modellen verwendet. Jedes Unternehmen hat sein eigenes, getrenntes Firmenwissen. Wer alles im Haus behalten will, betreibt Solvo OS auf dem eigenen Server. Das richten wir als Agentur für Sie ein."],
      ["Brauchen wir technisches Vorwissen?", `Nein. Agenten und Jobs legen Sie im Chat an, in ganz normalen Sätzen. Wenn Sie bei der Einrichtung Hilfe möchten, übernimmt ${COMPANY} das für Sie.`],
    ],
    more: "Noch Fragen?",
    moreCta: "Schreiben Sie uns",
  },

  final: {
    title: `Bereit für Ihr eigenes ${PRODUCT}?`,
    sub: `In 15 Minuten zeigen wir Ihnen ${PRODUCT} und schauen gemeinsam, welche Jobs Ihre Agenten als Erstes übernehmen könnten.`,
    cta: "Demo buchen",
    cta2: "Nachricht schreiben",
    foot: "Kostenlos · 15 Minuten · per Video",
  },

  // Warteliste auf der Produktseite. Preise und Starttermin stehen noch nicht fest, deshalb nichts davon versprechen.
  waitlist: {
    eyebrow: "Warteliste",
    title: `Bereit für Ihr eigenes ${PRODUCT}?`,
    sub: `${PRODUCT} ist noch nicht frei verfügbar. Tragen Sie sich ein, dann sagen wir Ihnen Bescheid, sobald Sie es in Ihrem Unternehmen nutzen können.`,
    email: "E-Mail-Adresse",
    emailPh: "name@firma.de",
    company: "Firma",
    optional: "optional",
    companyPh: "Name Ihrer Firma",
    privacy: "Mehr dazu in der Datenschutzerklärung.",
    button: "Auf die Warteliste",
    busy: "Einen Moment …",
    errEmail: "Bitte prüfen Sie die E-Mail-Adresse.",
    errConsent: "Bitte setzen Sie den Haken, damit wir Ihnen schreiben dürfen.",
    errRate: "Zu viele Versuche. Bitte in ein paar Minuten noch einmal.",
    errGeneric: `Das hat gerade nicht geklappt. Bitte noch einmal versuchen oder kurz an ${SITE.email} schreiben.`,
    errOffline: "Keine Verbindung. Bitte noch einmal versuchen.",
    sentTitle: "Fast geschafft.",
    sentText: "Wir haben Ihnen eine E-Mail an {email} geschickt. Bitte bestätigen Sie darin Ihre Adresse. Erst dann stehen Sie auf der Warteliste.",
    sentHint: "Keine Mail da? Schauen Sie auch im Spam-Ordner nach.",
    doneTitle: "Sie stehen auf der Warteliste.",
    doneText: `Wir sagen Ihnen Bescheid, sobald Sie ${PRODUCT} nutzen können.`,
    demo: "Lieber vorher sehen?",
    demoCta: "Demo buchen",
    foot: "Unverbindlich · Abmeldung jederzeit mit einem Klick",
  },

  contact: {
    eyebrow: "Demo",
    title: "Wählen Sie einen passenden Termin.",
    sub: "15 Minuten per Video, kostenlos und unverbindlich. Nach der Buchung bekommen Sie sofort eine Bestätigung mit dem Link zum Gespräch.",
    alt: "Kein passender Termin dabei? Schreiben Sie uns direkt:",
  },

  origin: {
    eyebrow: "Wer dahinter steht",
    title: `${PRODUCT} kommt von ${COMPANY}.`,
    text: [
      `${COMPANY} ist eine KI-Agentur aus Hamburg und entwickelt maßgeschneiderte KI-Lösungen für Unternehmen. ${PRODUCT} ist unser eigenes Produkt. Wir setzen es selbst jeden Tag ein, in Marketing, Vertrieb und Buchhaltung.`,
      `Sie brauchen eine Lösung nach Maß oder möchten ${PRODUCT} auf Ihrem eigenen Server betreiben? Sprechen Sie mit uns.`,
    ],
    cta: `Mehr über ${COMPANY}`,
  },

  reviews: {
    eyebrow: "Kundenstimmen",
    title: "Was Kunden über die Zusammenarbeit sagen.",
    count: "{n} Bewertungen bei Google",
    source: "Google-Bewertung",
    view: "Ansehen",
    all: "Alle Bewertungen bei Google",
    notice: "Aus Google Maps, sortiert nach Relevanz. Google überprüft Bewertungen nicht.",
    open: "„",
    close: "“",
  },

  agency: {
    hero: {
      eyebrow: "KI-Agentur aus Hamburg",
      titleA: "Maßgeschneiderte KI-Lösungen",
      titleB: "für Ihr Unternehmen.",
      sub: "Wir schauen uns an, wo in Ihrem Unternehmen Zeit verloren geht, und entwickeln die KI-Lösung, die zu Ihren Abläufen und Systemen passt. Von der ersten Analyse bis zum laufenden Betrieb.",
      cta: "Kostenloses Erstgespräch",
      cta2: "Leistungen ansehen",
    },
    services: {
      eyebrow: "Leistungen",
      title: "Was wir für Sie übernehmen.",
      sub: "Von der ersten Analyse bis zum laufenden Betrieb, mit einem festen Ansprechpartner.",
      items: [
        ["Prozess-Analyse", "Wir gehen Ihre Abläufe Abteilung für Abteilung durch und zeigen Ihnen, wo KI wirklich Zeit spart und wo sie sich nicht lohnt.", "Abläufe · Systeme · Prioritäten"],
        ["KI-Lösungen nach Maß", "Wir entwickeln die Lösung um die Tools herum, die Sie schon nutzen. Ihr Team muss nichts Neues lernen, um davon zu profitieren.", "E-Mail · Kundenanfragen · Termine · Akquise"],
        [`${PRODUCT} auf Ihrem Server`, `${PRODUCT} läuft auf Ihrer eigenen Infrastruktur und mit der KI, die Sie wählen, auch mit offenen Modellen ohne Cloud. Ihre Daten verlassen das Haus nicht.`, "Eigener Server · Eigene KI · Eigenes Firmenwissen"],
        ["Einführung und Betreuung", "Wir richten alles ein, zeigen Ihrem Team, wie es damit arbeitet, und bleiben ansprechbar, wenn neue Aufgaben dazukommen.", "Einrichtung · Schulung · Weiterentwicklung"],
      ],
    },
    product: {
      eyebrow: "Unser Produkt",
      title: `${PRODUCT}: ein KI-Agent für jede Abteilung.`,
      text: `${PRODUCT} bündelt Ihr Firmenwissen und gibt jeder Abteilung einen eigenen KI-Agenten. Er arbeitet in Ihren Apps und erledigt wiederkehrende Jobs nach Zeitplan. Was Ihr Haus verlassen soll, geben Sie vorher frei.`,
      cta: `${PRODUCT} ansehen`,
    },
    method: {
      eyebrow: "Ablauf",
      title: "Vom ersten Gespräch bis zum laufenden Betrieb.",
      steps: [
        ["Erstgespräch", "15 Minuten, kostenlos", "Sie erzählen, wo es hakt. Wir sagen Ihnen offen, ob und wie KI dabei hilft."],
        ["Analyse", "", "Wir schauen uns Ihre Abläufe und Systeme an und legen gemeinsam fest, woran wir den Erfolg messen."],
        ["Umsetzung", "", "Wir bauen die Lösung in Ihre Systeme ein und testen sie gemeinsam mit Ihrem Team."],
        ["Betrieb", "", "Ihr Team arbeitet mit der Lösung. Kommt eine neue Aufgabe dazu, entwickeln wir sie weiter."],
      ],
      cta: "Erstgespräch buchen",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Häufige Fragen.",
      items: [
        [`Was ist der Unterschied zu ${PRODUCT}?`, `${PRODUCT} ist unser Produkt: KI-Agenten, die im Hintergrund die Jobs Ihrer Abteilungen erledigen, mit Ihrer Freigabe. Sie richten es selbst ein und nutzen es. Als Agentur entwickeln wir für Sie maßgeschneiderte KI-Lösungen: Anbindungen an Ihre Systeme, eigene KI-Agenten oder ${PRODUCT} auf Ihrem eigenen Server.`],
        ["Wie lange dauert die Umsetzung?", "Das hängt vom Umfang ab. Im kostenlosen Erstgespräch schauen wir uns Ihr Vorhaben an und sagen Ihnen danach, wie lange es realistisch dauert."],
        ["Funktioniert das mit unserer Software?", "In den meisten Fällen ja. Wir binden CRM, Kalender, Buchhaltung, Telefonanlagen und interne Datenbanken an. Fehlt eine Anbindung, bauen wir sie."],
        ["Brauchen wir technisches Vorwissen?", "Nein. Konzeption, Entwicklung und Einrichtung übernehmen wir. Sie kennen Ihre Abläufe, um den Rest kümmern wir uns."],
        ["Wie sicher sind unsere Daten?", "Sie entscheiden, wo Ihre Daten verarbeitet werden: mit lokalen KI-Modellen auf Ihren eigenen Servern oder bei europäischen Cloud-Diensten. Jeder Zugriff bleibt nachvollziehbar, und Ihre Daten werden nie zum Training von KI-Modellen verwendet."],
        ["Was kostet das?", "Das Erstgespräch ist kostenlos. Danach bekommen Sie für jeden Schritt ein festes Angebot, ohne versteckte Kosten."],
      ],
      more: "Noch Fragen?",
      moreCta: "Schreiben Sie uns",
    },
    contact: {
      eyebrow: "Erstgespräch",
      title: "Lassen Sie uns über Ihre Abläufe sprechen.",
      sub: "15 Minuten per Video, kostenlos und unverbindlich. Nach der Buchung bekommen Sie sofort eine Bestätigung mit dem Link zum Gespräch.",
      alt: "Kein passender Termin dabei? Schreiben Sie uns direkt:",
    },
  },

  consent: {
    title: "Datenschutz-Einstellungen",
    text: "Diese Website nutzt kein Tracking und keine Werbe-Cookies. Unseren Terminkalender stellt Cal.com bereit. Er wird erst mit Ihrer Einwilligung geladen. Dabei kann Cal.com Cookies setzen und Daten wie Ihre IP-Adresse auch in die USA übertragen. Ihre Wahl können Sie jederzeit über „Cookie-Einstellungen“ im Footer ändern.",
    privacy: "Zur Datenschutzerklärung",
    necessary: "Nur notwendige",
    all: "Alle akzeptieren",
    calTitle: "Terminkalender laden",
    calText: "Der Kalender wird von Cal.com bereitgestellt. Wenn Sie ihn laden, werden Daten wie Ihre IP-Adresse an Cal.com übertragen, auch in die USA.",
    calLoad: "Kalender laden",
  },

  footer: {
    claim: `${COMPANY} entwickelt maßgeschneiderte KI-Lösungen für Unternehmen. Unser Produkt ${PRODUCT} gibt jeder Abteilung einen eigenen KI-Agenten.`,
    product: PRODUCT,
    company: COMPANY,
    legal: "Rechtliches",
    follow: "Folgen",
    links: {
      platform: "Plattform", how: "So funktioniert's", integrations: "Integrationen", agents: "Agenten",
      services: "Leistungen", about: "Über uns", faq: "FAQ", contact: "Kontakt", imprint: "Impressum", privacy: "Datenschutz",
      guide: "Guides",
    },
    rights: "Alle Rechte vorbehalten.",
    made: "Gemacht in Hamburg.",
    cookies: "Cookie-Einstellungen",
  },

  legal: {
    back: "Zurück",
    badge: "Rechtliches",
    germanOnly: "",
  },
};
