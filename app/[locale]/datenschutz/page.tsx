import LegalLayout from "@/components/LegalLayout";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "Datenschutzerklärung | solvomind" };


export default async function DatenschutzPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LegalLayout title="Datenschutzerklärung" locale={locale as Locale}>
      <p className="text-sm text-muted">
        Stand: {new Date().toLocaleDateString("de-DE")}
      </p>

      <h2>1. Verantwortlicher</h2>
      <p>
        Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) und
        anderer nationaler Datenschutzgesetze ist:
        <br />
        <br />
        Ali Alizadeh · solvomind
        <br />
        Washingtonallee 35
        <br />
        22111 Hamburg
        <br />
        E-Mail: ali.alizadeh@solvomind.de
      </p>
      <p className="text-sm text-muted">
        Hinweis: Die Gewerbeanmeldung und Gewerbenummer befinden sich derzeit
        in Bearbeitung. Die Angaben werden nach Abschluss des Verfahrens
        ergänzt.
      </p>

      <h2>2. Allgemeine Hinweise</h2>
      <p>
        Der Schutz Ihrer persönlichen Daten ist uns wichtig. Wir verarbeiten
        Ihre Daten ausschließlich auf Grundlage der gesetzlichen Bestimmungen
        (DSGVO, BDSG, TDDDG). In dieser Datenschutzerklärung informieren wir
        Sie über Art, Umfang und Zweck der Verarbeitung personenbezogener
        Daten auf unserer Website.
      </p>

      <h2>3. Hosting</h2>
      <p>
        Diese Website wird bei <strong>Vercel Inc.</strong> (440 N Barranca
        Ave #4133, Covina, CA 91723, USA) gehostet. Beim Aufruf der Seite
        werden technisch notwendige Daten (z. B. IP-Adresse, Datum/Uhrzeit,
        aufgerufene Seite, Browser-Typ) durch den Hoster verarbeitet. Eine
        Übermittlung in die USA findet auf Basis der EU-Standard­vertrags­klauseln
        statt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
        Interesse an einer sicheren und zuverlässigen Bereitstellung der
        Website).
      </p>
      <p>
        Weitere Informationen:{" "}
        <a
          href="https://vercel.com/legal/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          vercel.com/legal/privacy-policy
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
        (Art. 6 Abs. 1 lit. f DSGVO).
      </p>

      <h2>5. Kontaktaufnahme</h2>
      <p>
        Wenn Sie uns per E-Mail Anfragen zukommen lassen, werden Ihre Angaben
        inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks
        Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei mir
        gespeichert. Diese Daten gebe ich nicht ohne Ihre Einwilligung weiter.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung)
        bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der
        Beantwortung).
      </p>
      <p>
        Der E-Mail-Link dieser Website öffnet Ihr lokales E-Mail-Programm.
        Dabei werden keine Daten an einen Server von uns übermittelt.
        Erst wenn Sie die E-Mail aus Ihrem Programm versenden, werden die
        Daten an uns übertragen.
      </p>

      <h2>6. Guides, Warteliste und E-Mails</h2>
      <p>
        Unsere Guides schalten Sie frei, indem Sie Ihre E-Mail-Adresse und
        optional Ihren Vornamen und Ihre Firma angeben. Damit willigen Sie
        ein, dass wir Ihnen den Guide und gelegentlich E-Mails zu
        KI-Automatisierung schicken, etwa neue Guides, Praxisbeispiele oder
        eine persönliche Nachricht. Rechtsgrundlage ist Ihre Einwilligung
        (Art. 6 Abs. 1 lit. a DSGVO, § 7 Abs. 2 Nr. 2 UWG).
      </p>
      <p>
        <strong>Warteliste für Solvo OS:</strong> Auf die Warteliste tragen
        Sie sich mit Ihrer E-Mail-Adresse und optional Ihrer Firma ein. Mit
        dem Haken im Formular willigen Sie ein, dass wir Ihnen per E-Mail
        Bescheid geben, sobald Sie Solvo OS nutzen können. Die Zahl der
        Einträge zeigt uns außerdem, wie groß das Interesse an Solvo OS ist.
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
        § 25 Abs. 1 TDDDG). Eine Übermittlung in die USA erfolgt auf
        Grundlage Ihrer Einwilligung (Art. 49 Abs. 1 lit. a DSGVO). Im Fall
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

      <h2>10. Ihre Rechte</h2>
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

      <h2>11. Beschwerderecht bei der Aufsichtsbehörde</h2>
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

      <h2>12. SSL-/TLS-Verschlüsselung</h2>
      <p>
        Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung
        vertraulicher Inhalte eine SSL-/TLS-Verschlüsselung. Eine verschlüsselte
        Verbindung erkennen Sie an „https://" und dem Schloss-Symbol in der
        Adresszeile Ihres Browsers.
      </p>

      <h2>13. Aktualität und Änderung dieser Datenschutzerklärung</h2>
      <p>
        Diese Datenschutzerklärung ist aktuell gültig. Durch geänderte
        gesetzliche bzw. behördliche Vorgaben kann es notwendig werden, diese
        Datenschutzerklärung anzupassen.
      </p>

      <p className="text-xs text-muted pt-8">
        Bitte ersetzen Sie alle in eckigen Klammern markierten Platzhalter
        durch Ihre tatsächlichen Daten. Diese Vorlage ist keine
        Rechtsberatung. Wir empfehlen eine abschließende Prüfung durch eine
        fachkundige Stelle.
      </p>
    </LegalLayout>
  );
}
