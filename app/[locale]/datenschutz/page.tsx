/**
 * Quellen, abgerufen am 22.12.2026: DSGVO Art. 13, 28, 45, 46; TDDDG § 25; EU-US Data Privacy Framework: AWS (Hosting seit 23.12.2026, siehe Ziffer 3),
 * Cal.com (cal.com/privacy), Stripe (stripe.com/de/legal/dpa); Aufbewahrung: § 147 AO, § 14b UStG, § 257 HGB.
 * Angaben zur Software (Ziffer 10): aus dem Programm (Repo solveOS). Ändert sich dort etwas, hier nachziehen.
 * Löschfristen: solveOS core/company/retention.py; Ansage und Zustimmung am Telefon: core/speech/phone/consent.py (01.01.2027).
 * Anmeldung mit Microsoft: solveOS core/accounts/oidc_login.py; Anschrift: microsoft.com/de-de/privacy/privacystatement (01.01.2027).
 */
import LegalLayout from "@/components/LegalLayout";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "Datenschutzerklärung | Solvomind" };


export default async function DatenschutzPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LegalLayout title="Datenschutz&shy;erklärung" locale={locale as Locale}>
      <p className="text-sm text-muted">
        Stand: 01.01.2027
      </p>

      <h2>1. Verantwortlicher</h2>
      <p>
        Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) und
        anderer nationaler Datenschutzgesetze ist:
        <br />
        <br />
        Ali Alizadeh · Solvomind
        <br />
        Washingtonallee 35
        <br />
        22111 Hamburg
        <br />
        E-Mail: ali.alizadeh@solvomind.de
      </p>
      <h2>2. Allgemeine Hinweise</h2>
      <p>
        Der Schutz Ihrer persönlichen Daten ist uns wichtig. Wir verarbeiten
        Ihre Daten ausschließlich auf Grundlage der gesetzlichen Bestimmungen
        (DSGVO, BDSG, TDDDG). In dieser Datenschutzerklärung informieren wir
        Sie über Art, Umfang und Zweck der Verarbeitung personenbezogener
        Daten auf unserer Website (Ziffern 3 bis 9) und in unserer Software
        Solvomind (Ziffer 10).
      </p>

      <h2>3. Hosting</h2>
      {/* Quellen (23.12.2026): aws.amazon.com/agreement (Vertragspartner EU: Amazon Web Services EMEA SARL),
          AWS DPA als Teil der Service Terms mit Standardvertragsklauseln, aws.amazon.com/compliance/eu-us-data-privacy-framework,
          docs.aws.amazon.com/amplify/hosting/userguide/welcome.html (Auslieferung über das weltweite CDN von AWS). */}
      <p>
        Diese Website wird bei <strong>Amazon Web Services</strong> gehostet
        (AWS Amplify). Vertragspartner ist die Amazon Web Services EMEA SARL,
        38 Avenue John F. Kennedy, L-1855 Luxemburg. Die Server stehen in der
        Region Stockholm (Schweden). Damit die Seite schnell lädt, wird sie
        über das weltweite Auslieferungsnetz (CDN) von AWS ausgeliefert, in
        der Regel über einen Standort in der Nähe der Besucher. Beim Aufruf der Seite werden
        technisch notwendige Daten (z. B. IP-Adresse, Datum/Uhrzeit,
        aufgerufene Seite, Browser-Typ) durch AWS verarbeitet. Mit AWS besteht
        ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO. Falls Daten
        in die USA gelangen: AWS ist nach dem EU-US Data Privacy Framework
        zertifiziert (Angemessenheitsbeschluss, Art. 45 DSGVO), ergänzend
        gelten die EU-Standard­vertrags­klauseln (Art. 46 DSGVO).
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
        an einer sicheren und zuverlässigen Bereitstellung der Website).
      </p>
      <p>
        Weitere Informationen:{" "}
        <a
          href="https://aws.amazon.com/de/privacy/"
          target="_blank"
          rel="noopener noreferrer"
        >
          aws.amazon.com/de/privacy
        </a>
        .
      </p>

      <h2>4. Server-Logfiles</h2>
      <p>
        Bei jedem Aufruf werden vom Hoster automatisch Informationen in
        sogenannten Server-Logfiles erfasst, die Ihr Browser übermittelt. Dies
        sind:
      </p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Browsertyp und Browserversion</li>
        <li>verwendetes Betriebssystem</li>
        <li>Referrer URL</li>
        <li>Hostname des zugreifenden Rechners</li>
        <li>Uhrzeit der Serveranfrage</li>
        <li>IP-Adresse</li>
      </ul>
      <p>
        Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht
        vorgenommen. Die Speicherung erfolgt zur Gewährleistung eines
        störungsfreien Betriebs und zur Optimierung der Website
        (Art. 6 Abs. 1 lit. f DSGVO). Sie werden nur so lange
        gespeichert, wie es für Betrieb und Sicherheit nötig ist.
      </p>

      <h2>5. Kontaktaufnahme</h2>
      <p>
        Wenn Sie uns per E-Mail Anfragen zukommen lassen, werden Ihre Angaben
        inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks
        Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns
        gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung)
        bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der
        Beantwortung). Wir löschen die Nachrichten, sobald sie nicht mehr
        gebraucht werden und keine gesetzliche Aufbewahrungspflicht besteht.
        Unser E-Mail-Postfach liegt bei der IONOS SE (siehe Ziffer 6).
      </p>
      <p>
        Der E-Mail-Link dieser Website öffnet Ihr lokales E-Mail-Programm.
        Dabei werden keine Daten an einen Server von uns übermittelt.
        Erst wenn Sie die E-Mail aus Ihrem Programm versenden, werden die
        Daten an uns übertragen.
      </p>

      <h2>6. Guides, Warteliste und E-Mails</h2>
      <p>
        Unsere Guides schalten Sie frei, indem Sie Ihre E-Mail-Adresse angeben. Damit willigen Sie
        ein, dass wir Ihnen den Guide und gelegentlich E-Mails zu
        KI-Automatisierung schicken, etwa neue Guides, Praxisbeispiele oder
        eine persönliche Nachricht. Rechtsgrundlage ist Ihre Einwilligung
        (Art. 6 Abs. 1 lit. a DSGVO, § 7 Abs. 2 Nr. 2 UWG).
      </p>
      <p>
        <strong>Warteliste für Solvomind:</strong> Auf die Warteliste tragen
        Sie sich mit Ihrer E-Mail-Adresse und optional Ihrer Firma ein. Mit
        dem Haken im Formular willigen Sie ein, dass wir Ihnen per E-Mail
        Bescheid geben, sobald Sie Solvomind nutzen können. Die Zahl der
        Einträge zeigt uns außerdem, wie groß das Interesse an Solvomind ist.
        Damit unsere E-Mails in Ihrer Sprache ankommen, speichern wir, ob Sie
        sich auf der deutschen oder englischen Seite eingetragen haben.
        Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO,
        § 7 Abs. 2 Nr. 2 UWG). Double-Opt-in, Speicherort und Widerruf
        gelten für die Warteliste genauso wie unten beschrieben.
      </p>
      <p>
        <strong>Double-Opt-in:</strong> Nach der Anmeldung erhalten Sie eine
        E-Mail mit einem Bestätigungslink. Weitere E-Mails schicken wir erst,
        wenn Sie bestätigt haben. Bestätigen Sie nicht, löschen wir Ihre
        Angaben automatisch nach 30 Tagen. Um Ihre Einwilligung nachweisen zu
        können, speichern wir den Zeitpunkt von Anmeldung und Bestätigung,
        Ihre IP-Adresse, den Browser-Typ und den Wortlaut der Einwilligung
        (Art. 6 Abs. 1 lit. c und f DSGVO). Freiwillig können Sie nach der
        Anmeldung angeben, was Sie als Erstes automatisieren möchten. Das
        hilft uns, Ihnen passende Inhalte zu schicken.
      </p>
      <p>
        Ihre Angaben werden von der Website (siehe Ziffer 3) an einen von
        uns gemieteten Server der <strong>IONOS SE</strong> (Elgendorfer
        Str. 57, 56410 Montabaur) in Deutschland weitergeleitet und dort
        gespeichert. Die E-Mails versenden wir über unser E-Mail-Postfach,
        ebenfalls bei der IONOS SE. Mit IONOS besteht ein Vertrag zur
        Auftragsverarbeitung (Art. 28 DSGVO). Eine Weitergabe an
        Newsletter-Dienste oder andere Dritte findet nicht statt.
      </p>
      <p>
        In Ihrem Browser wird lokal (localStorage) vermerkt, dass Sie die
        Guides freigeschaltet haben, damit Sie sich nicht erneut eintragen
        müssen. Das ist für die von Ihnen gewünschte Freischaltung
        erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Es wird kein Cookie gesetzt,
        und der Vermerk wird nicht an uns übertragen.
      </p>
      <p>
        Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft
        widerrufen, zum Beispiel mit einer kurzen E-Mail an
        ali.alizadeh@solvomind.de oder über den Abmeldelink in unseren
        E-Mails. Danach schicken wir Ihnen keine E-Mails mehr. Ihre
        Adresse und den Nachweis der früheren Einwilligung bewahren wir nur
        so lange auf, wie das zum Nachweis erforderlich ist.
      </p>

      <h2>7. Terminbuchung über Cal.com</h2>
      <p>
        Für die Buchung eines kostenlosen Erstgesprächs binden wir im
        Kontaktbereich einen Kalender unseres Dienstleisters{" "}
        <strong>Cal.com, Inc.</strong> (USA) ein. Der Kalender wird{" "}
        <strong>nur geladen, wenn Sie zuvor eingewilligt haben</strong>, entweder
        über „Alle akzeptieren“ im Datenschutz-Hinweis oder über die
        Schaltfläche „Kalender laden“ im Kontaktbereich. Erst dann wird eine
        Verbindung zu Servern von Cal.com aufgebaut. Dabei können
        technisch bedingte sowie funktionale Cookies gesetzt und Daten wie
        Ihre IP-Adresse an Cal.com übermittelt werden.
      </p>
      <p>
        Wenn Sie darüber einen Termin buchen, werden zusätzlich die von
        Ihnen eingegebenen Daten (z. B. Name, E-Mail-Adresse, Telefonnummer,
        gewählter Termin, optionale Angaben) an Cal.com übermittelt und dort
        verarbeitet, um den Termin zu organisieren, Erinnerungen zu
        versenden und den Videoraum für das Gespräch bereitzustellen. Eine Übermittlung in die USA kann dabei stattfinden.
        Rechtsgrundlage für das Laden des Kalenders und den Zugriff auf
        Ihr Endgerät ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO,
        § 25 Abs. 1 TDDDG). Cal.com ist nach dem
        EU-US Data Privacy Framework zertifiziert, für das ein
        Angemessenheitsbeschluss der EU-Kommission besteht (Art. 45 DSGVO). Im Fall
        einer Buchung ist zusätzlich die Vertragsanbahnung Rechtsgrundlage
        (Art. 6 Abs. 1 lit. b DSGVO). Sie können Ihre Einwilligung jederzeit
        mit Wirkung für die Zukunft widerrufen, indem Sie im Footer auf
        „Cookie-Einstellungen“ klicken und „Nur notwendige“ wählen.
      </p>
      <p>
        Weitere Informationen zur Datenverarbeitung durch Cal.com finden Sie
        in dessen Datenschutzerklärung:{" "}
        <a
          href="https://cal.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          cal.com/privacy
        </a>
        . Alternativ erreichen Sie uns weiterhin direkt per E-Mail (siehe
        Ziffer 5), ohne dass eine Verbindung zu Cal.com aufgebaut wird.
      </p>

      <h2>8. Cookies und Tracking</h2>
      <p>
        Diese Website selbst verwendet keine Cookies zu Tracking- oder
        Marketing­zwecken und bindet keine externen Analyse-Dienste (z. B.
        Google Analytics, Meta Pixel) ein. Der in Ziffer 7 beschriebene
        Cal.com-Kalender kann eigene Cookies setzen, wird aber erst nach
        Ihrer Einwilligung geladen.
      </p>
      <p>
        Ihre Auswahl im Datenschutz-Hinweis speichern wir im lokalen Speicher
        Ihres Browsers (localStorage), damit der Hinweis nicht bei jedem Besuch
        erneut erscheint. Diese Speicherung ist technisch erforderlich (§ 25
        Abs. 2 Nr. 2 TDDDG), es werden dabei keine Daten an uns oder Dritte
        übertragen. Sie können die Auswahl jederzeit über
        „Cookie-Einstellungen“ im Footer ändern oder durch Löschen der
        Website-Daten in Ihrem Browser zurücksetzen.
      </p>

      <h2>9. Schriftarten (Google Fonts, lokal eingebunden)</h2>
      <p>
        Diese Website nutzt zur einheitlichen Darstellung von Schriftarten
        sogenannte „Google Fonts", die durch Next.js automatisch lokal
        gehostet werden. Es findet beim Aufruf der Seite keine Verbindung zu
        Servern von Google statt.
      </p>

      <h2>10. Unsere Software Solvomind</h2>
      <h3>Wer verantwortlich ist</h3>
      <p>
        Für Konto, Anmeldung, Vertrag und Abrechnung sind wir verantwortlich.
        Die Inhalte in Solvomind (Chats, Dateien, Firmenwissen, verbundene
        Dienste, Gespräche und Anrufe) verarbeiten wir <strong>im Auftrag des
        Unternehmens</strong>, das Solvomind nutzt. Grundlage ist der{" "}
        <a href={`/${locale}/avv`}>Vertrag zur Auftragsverarbeitung</a>. Bei Fragen
        zu diesen Inhalten wenden Sie sich bitte zuerst an das Unternehmen.
      </p>
      <p>
        Nutzen Sie Solvomind als <strong>Privatperson</strong>, gibt es keinen
        Vertrag zur Auftragsverarbeitung. Dann verarbeiten wir auch Ihre Inhalte
        selbst verantwortlich, nur um Solvomind für Sie bereitzustellen (Art. 6
        Abs. 1 lit. b DSGVO). Enthalten Ihre Inhalte Daten anderer Menschen, ist
        Rechtsgrundlage Art. 6 Abs. 1 lit. f DSGVO, unser Interesse, den Vertrag mit
        Ihnen zu erfüllen. Was unten über „das Unternehmen“ steht, gilt dann für Sie.
      </p>
      <h3>Testanfrage und Konto</h3>
      <p>
        Fragen Sie einen Test an, speichern wir Name, E-Mail-Adresse, Ihre
        Nachricht und bei Firmen den Firmennamen. Kündigen oder widerrufen Sie einen
        Vertrag online, erhalten wir Ihre Angaben dazu per E-Mail und bewahren sie als
        Nachweis auf. Schicken Sie uns in Solvomind Feedback, speichern wir Ihren Text mit
        Ihrem Namen, Ihrer E-Mail-Adresse, Ihrem Unternehmen und der Seite, auf der Sie
        waren, und erhalten es auch per E-Mail. Für Ihr Konto speichern wir Name, E-Mail-Adresse, Ihr
        Unternehmen, Ihre Rolle und Ihr Passwort in einer Form, die niemand
        auslesen kann. Ohne die Angaben zum Konto ist die Nutzung nicht möglich.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, bei Personen, die für ein
        Unternehmen handeln, Art. 6 Abs. 1 lit. f DSGVO (Vertrag mit dem
        Unternehmen).
      </p>
      <h3>Anmeldung mit Google</h3>
      <p>
        Melden Sie sich mit Google an, leiten wir Sie zu{" "}
        <strong>Google Ireland Limited</strong> (Gordon House, Barrow Street,
        Dublin 4, Irland) weiter. Wir erhalten von Google Ihren Namen, Ihre
        E-Mail-Adresse und eine Kennung Ihres Google-Kontos, aber nicht Ihr
        Passwort. Google erfährt, dass Sie sich bei Solvomind anmelden, und
        verarbeitet diese Daten in eigener Verantwortung, auch in den USA. Die
        Anmeldung mit Google ist freiwillig, Sie können stattdessen E-Mail und
        Passwort nutzen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b und f DSGVO. Mehr
        dazu:{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">policies.google.com/privacy</a>.
      </p>
      <h3>Anmeldung mit Microsoft</h3>
      <p>
        Melden Sie sich mit Microsoft an, leiten wir Sie zu{" "}
        <strong>Microsoft Ireland Operations Limited</strong> (One Microsoft Place,
        South County Business Park, Leopardstown, Dublin 18, Irland) weiter. Wir
        erhalten von Microsoft Ihren Namen, Ihre E-Mail-Adresse, eine Kennung Ihres
        Microsoft-Kontos und die Kennung der Organisation, zu der es gehört, aber
        nicht Ihr Passwort. Microsoft erfährt, dass Sie sich bei Solvomind anmelden,
        und verarbeitet diese Daten in eigener Verantwortung, auch in den USA. Die
        Anmeldung mit Microsoft ist freiwillig, Sie können stattdessen E-Mail und
        Passwort nutzen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b und f DSGVO. Mehr
        dazu:{" "}
        <a href="https://www.microsoft.com/de-de/privacy/privacystatement" target="_blank" rel="noopener noreferrer">microsoft.com/de-de/privacy/privacystatement</a>.
      </p>
      <h3>Sicherheit, Cookies und Speicher im Browser</h3>
      <p>
        Zur Anmeldung setzen wir ein notwendiges Cookie. Es gilt höchstens 30 Tage.
        Bei der Anmeldung mit Google oder Microsoft kommt für wenige Minuten ein weiteres hinzu.
        Darstellung und Entwürfe merkt sich Ihr Browser selbst. Zu jeder Anmeldung
        speichern wir den Browser-Typ. Zum Schutz vor Missbrauch zählen wir
        Anmeldeversuche und Anfragen, auch je IP-Adresse. Diese Zähler löschen wir
        nach etwa 2 Tagen. Werbung und Tracking gibt es in Solvomind nicht.
        Rechtsgrundlagen sind § 25 Abs. 2 Nr. 2 TDDDG und Art. 6 Abs. 1 lit. f DSGVO
        (Sicherheit).
      </p>
      <h3>Hosting und KI</h3>
      <p>
        Solvomind läuft bei <strong>Amazon Web Services EMEA SARL</strong> (38 Avenue
        John F. Kennedy, L-1855 Luxemburg) in Schweden. Die KI-Modelle Claude laufen
        über AWS in Rechenzentren in der EU. AWS speichert Eingaben und Antworten
        nach der Verarbeitung nicht, gibt sie nicht an den Hersteller des Modells
        weiter und trainiert damit keine KI. Eine Ausnahme gilt, wenn Darstellungen
        sexuellen Kindesmissbrauchs erkannt werden: Diese Fälle prüft und meldet
        AWS. AWS gehört zu einem Konzern mit Sitz in den USA. Für den Fall einer
        Übermittlung dorthin sind die EU-Standardvertragsklauseln vereinbart
        (Art. 46 DSGVO).
      </p>
      <h3>Sprache und Telefon</h3>
      <p>
        Sprechen Sie mit einem Agenten, wandelt Amazon Nova bei AWS in Schweden die
        Sprache um. Den Ton speichern wir nie. Nach einem Sprachgespräch in Solvomind
        steht die Mitschrift im Chat.
      </p>
      <p>
        <strong>Anrufe:</strong> Rufen Sie bei einem Unternehmen an, das einen
        Telefonagenten von Solvomind einsetzt, ist dieses Unternehmen verantwortlich. Wir
        verarbeiten den Anruf in seinem Auftrag. Der Agent sagt zu Beginn immer, dass er
        eine KI ist, und fragt, ob er mitschreiben darf. Das Unternehmen kann beides nicht
        abschalten.
      </p>
      <p>
        <strong>Mit Ihrer Zustimmung</strong> speichern wir Rufnummer, Zeitpunkt, Dauer, die
        Mitschrift und die Schritte des Agenten ab Ihrer Zustimmung, dazu als Nachweis den
        Zeitpunkt, die Frage und Ihre Antwort. Die Zustimmung ist freiwillig.
        Rechtsgrundlage der Mitschrift ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).
        Sie können sie im Gespräch jederzeit zurücknehmen, dann verwerfen wir Mitschrift und
        Nachweis. Nach dem Anruf wenden Sie sich dafür an das Unternehmen.
      </p>
      <p>
        <strong>Ohne klares Ja</strong> speichern wir nichts von dem, was Sie sagen, außer Sie
        wünschen einen Rückruf oder Termin. Es bleiben Rufnummer, Zeitpunkt und Dauer sowie
        ein Vermerk ohne Inhalt, ob der Agent etwas nachgeschlagen, einen Termin gebucht oder
        Sie weiterverbunden hat. Damit der Agent Sie versteht, verarbeitet die KI Ihre Stimme
        aber vom Beginn des Anrufs an, also schon vor Ihrer Antwort.
      </p>
      <p>
        <strong>Rückruf und Termin</strong> gibt es nur auf Ihren Wunsch, auch ohne
        Mitschrift. Für einen Rückruf speichern wir Name, Nummer und Anliegen. Buchen Sie
        einen Termin, gehen Name, E-Mail-Adresse, Rufnummer und Anliegen an den Kalender des
        Unternehmens.
      </p>
      <p>
        Anrufe löschen wir nach 90 Tagen mit allem, was in Solvomind dazu gespeichert ist.
      </p>
      <h3>Bezahlung</h3>
      <p>
        Zahlungen wickelt <strong>Stripe Payments Europe, Limited</strong> (One Wilton
        Park, Wilton Place, Dublin 2, D02 FX04, Irland) ab. Stripe erhält Firma,
        E-Mail-Adresse, Rechnungsadresse und Zahlungsdaten. Kartendaten geben Sie
        direkt bei Stripe ein, wir sehen sie nicht vollständig. Beim Öffnen des
        Zahlungsformulars lädt Ihr Browser Inhalte von Stripe. Dabei erhebt Stripe
        auch technische Daten wie die IP-Adresse, um Betrug zu verhindern, und ist
        dafür teils selbst verantwortlich. Eine Übermittlung in die USA erfolgt auf
        Grundlage des EU-US Data Privacy Framework und der
        EU-Standardvertragsklauseln. Rechtsgrundlagen sind Art. 6 Abs. 1 lit. b, c und
        f DSGVO. Mehr dazu:{" "}
        <a href="https://stripe.com/de/privacy" target="_blank" rel="noopener noreferrer">stripe.com/de/privacy</a>.
      </p>
      <h3>E-Mails und Termine</h3>
      <p>
        E-Mails des Systems, etwa Bestätigungen und Einladungen, verschicken wir über
        die IONOS SE (siehe Ziffer 6). Den Termin zur Einrichtung buchen Sie über
        Cal.com auf einer eigenen Seite, die sich erst nach Ihrem Klick öffnet (siehe
        Ziffer 7).
      </p>
      <h3>Wie lange wir speichern</h3>
      <p>
        Sobald eine dieser Fristen abgelaufen ist, löscht Solvomind automatisch, auch
        während Test und Abo. Anrufe, Chats und Protokoll löschen wir dabei im Auftrag des
        Unternehmens.
      </p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Anrufe mit Mitschrift, Rückruf-Notiz und Nachweis der Zustimmung: 90 Tage nach dem Anruf</li>
        <li>Chats und Sprachgespräche mit ihren Anhängen: 12 Monate nach der letzten Nachricht. Angepinnte Chats bleiben.</li>
        <li>Protokoll der Agenten: 12 Monate. Einträge zu einem Chat, den es noch gibt, bleiben so lange wie der Chat.</li>
        <li>Was jemand im Unternehmen löscht: bis zu 30 Tage im Papierkorb</li>
        <li>Anmeldungen: 7 Tage ohne Nutzung, spätestens 30 Tage nach der Anmeldung</li>
        <li>Einladungen: 30 Tage, nachdem sie abgelaufen sind</li>
        <li>Testanfragen, aus denen kein Test wird: 6 Monate nach der letzten Bearbeitung</li>
        <li>Feedback an uns: 24 Monate</li>
      </ul>
      <p>
        Nach dem Ende von Test oder Abo kann das Unternehmen seine Daten 30 Tage lang
        herunterladen. Dann löschen wir sie, auf Wunsch eines Inhabers früher. In
        Sicherungen verschwinden sie spätestens nach weiteren 30 Tagen. Hat ein
        Unternehmen weder Test noch Abo gehabt, bleiben seine Daten, bis ein Inhaber
        sie löscht oder die Löschung bei uns verlangt. Nach dem Löschen behalten wir
        einen Vermerk mit interner Nummer, Status und Datum, ohne Namen und Inhalte.
        Konten von Personen, die noch zu einem anderen Unternehmen gehören, bleiben
        bestehen.
        Rechnungen und Buchungsbelege bewahren wir 8 Jahre ab Ende des Jahres auf
        (§ 147 AO, § 14b UStG, § 257 HGB), den Nachweis über den Vertragsschluss, solange
        er gebraucht wird.
      </p>
      <h3>Keine automatischen Entscheidungen</h3>
      <p>
        Wir treffen über Sie keine Entscheidungen, die allein auf automatischer
        Verarbeitung beruhen (Art. 22 DSGVO).
      </p>

      <h2>11. Ihre Rechte</h2>
      <p>Sie haben jederzeit das Recht auf:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Auskunft über die zu Ihrer Person gespeicherten Daten (Art. 15 DSGVO)</li>
        <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
        <li>Löschung Ihrer Daten (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
        <li>Widerruf erteilter Einwilligungen (Art. 7 Abs. 3 DSGVO)</li>
      </ul>
      <p>
        Zur Ausübung Ihrer Rechte genügt eine formlose Nachricht an{" "}
        <a href="mailto:ali.alizadeh@solvomind.de">
          ali.alizadeh@solvomind.de
        </a>
        .
      </p>

      <h2>12. Beschwerderecht bei der Aufsichtsbehörde</h2>
      <p>
        Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde über
        die Verarbeitung Ihrer personenbezogenen Daten zu beschweren. Eine
        Übersicht der zuständigen Behörden in Deutschland finden Sie unter{" "}
        <a
          href="https://www.bfdi.bund.de/DE/Service/Anschriften/Laender/Laender-node.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          bfdi.bund.de
        </a>
        .
      </p>

      <h2>13. SSL-/TLS-Verschlüsselung</h2>
      <p>
        Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung
        vertraulicher Inhalte eine SSL-/TLS-Verschlüsselung. Eine verschlüsselte
        Verbindung erkennen Sie an „https://" und dem Schloss-Symbol in der
        Adresszeile Ihres Browsers.
      </p>

      <h2>14. Aktualität und Änderung dieser Datenschutzerklärung</h2>
      <p>
        Diese Datenschutzerklärung ist aktuell gültig. Durch geänderte
        gesetzliche bzw. behördliche Vorgaben kann es notwendig werden, diese
        Datenschutzerklärung anzupassen.
      </p>
    </LegalLayout>
  );
}
