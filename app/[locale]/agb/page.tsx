/**
 * AGB für Test und Abo, für Unternehmen und Privatkunden (Ali, 29.12.2026). Regeln nur für Privatkunden: Ziffer 22.
 *
 * Zahlen aus dem Programm (Repo solveOS: core/billing/plans.py, KOSTEN.md). Ändern sie sich, hier nachziehen.
 * Löschfristen (Ziffern 10 und 13): core/company/retention.py; Ansage und Zustimmung am Telefon: core/speech/phone/consent.py
 * Quellen, abgerufen am 22.12.2026:
 * - gesetze-im-internet.de: BGB §§ 14, 276, 305b, 307, 310, 314, 536a; ProdHaftG 2026 (§ 2: Software); PAngV § 1
 * - Privatkunden (29.12.2026): BGB §§ 309 Nr. 9, 312j, 312k, 355 bis 357a, 327 bis 327s; EGBGB Art. 246a § 1, Anlagen 1 und 2
 *   (amtliche Muster, Wortlaut nicht ändern); dieselbe Belehrung verschickt solveOS core/billing/consumer.py
 * - Data Act (EU) 2023/2854, Art. 23 bis 31 (Anbieterwechsel): bundesnetzagentur.de/1065728
 * - KI-Verordnung (EU) 2024/1689, Art. 50 (Hinweis auf KI)
 * - Anthropic on Bedrock Commercial Terms (A.1, D.3, D.4) und anthropic.com/legal/aup; AWS Agreement 6.4, aws.amazon.com/aup
 */
import LegalLayout from "@/components/LegalLayout";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "AGB | Solvomind" };

export default async function AgbPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LegalLayout title="Allgemeine Geschäfts&shy;bedingungen" locale={locale as Locale}>
      <p className="text-sm text-muted">Stand: 02.01.2027</p>

      <h2>1. Geltung und Vertragspartner</h2>
      <p>
        (1) Diese AGB gelten für Test und Abo der Software Solvomind. Anbieter ist
        Ali Alizadeh, handelnd unter Solvomind, Washingtonallee 35, 22111 Hamburg,
        E-Mail: <a href="mailto:ali.alizadeh@solvomind.de">ali.alizadeh@solvomind.de</a>{" "}
        („Solvomind“, „wir“).
      </p>
      <p>
        (2) Solvomind können Unternehmen und Privatpersonen nutzen.
        <strong> Privatkunden</strong> sind Verbraucher im Sinne von § 13 BGB. Für sie
        gilt zusätzlich Ziffer 22, die bei Abweichungen vorgeht. Wer für ein Unternehmen
        abschließt, bestätigt, dass er dazu berechtigt ist. „Unternehmen“ meint in diesen
        AGB auch das Konto eines Privatkunden, „Firmenwissen“ auch dessen eigene Inhalte.
      </p>
      <p>
        (3) Abweichende Bedingungen des Kunden gelten nur, wenn wir ihnen
        ausdrücklich zustimmen. Einzelne Vereinbarungen gehen diesen AGB vor. Für
        „Individuell“ gilt der dafür geschlossene eigene Vertrag.
      </p>

      <h2>2. Leistung</h2>
      <p>
        (1) Solvomind ist eine Software im Internet, in der KI-Agenten Fragen
        beantworten und Aufgaben erledigen. Sie nutzen dafür das Firmenwissen des
        Kunden und die Dienste, die er verbindet. Den Umfang des Abos beschreibt die
        Preisübersicht in Solvomind beim Abschluss.
      </p>
      <p>
        (2) Wir schulden die Bereitstellung der Software, nicht einen bestimmten
        wirtschaftlichen Erfolg oder ein bestimmtes Ergebnis der KI.
      </p>
      <p>
        (3) Wir dürfen Solvomind weiterentwickeln und die eingesetzten KI-Modelle
        durch mindestens gleichwertige ersetzen. Wesentliche vereinbarte Funktionen
        schränken wir während eines bezahlten Zeitraums nicht ein, außer Gesetz,
        Sicherheit oder der Wegfall eines Vorlieferanten zwingen dazu. In diesem Fall
        informieren wir so früh wie möglich, und der Kunde kann fristlos kündigen und
        erhält bereits bezahltes Entgelt für die Restzeit zurück.
      </p>

      <h2>3. Vertragsschluss</h2>
      <p>
        (1) Der Test beginnt, wenn der Kunde seinen Testzugang einlöst und diesen AGB
        und dem <a href={`/${locale}/avv`}>Vertrag zur Auftragsverarbeitung</a>{" "}
        zustimmt. Ein Anspruch auf einen Test besteht nicht.
      </p>
      <p>
        (2) Das Abo bestellt ein Inhaber in Solvomind. Vor der Bestellung zeigt
        Solvomind Abo, Personenzahl, Zeitraum und Preis. Der Klick auf „Kostenpflichtig
        abonnieren“ ist das verbindliche Angebot. Der Vertrag kommt zustande, sobald
        die erste Zahlung bestätigt und das Abo freigeschaltet ist.
      </p>
      <p>(3) Vertragssprache ist Deutsch. Die AGB können auf dieser Seite gespeichert und gedruckt werden.</p>

      <h2>4. Test</h2>
      <p>
        (1) Der Test ist kostenlos. Er dauert 14 Tage und enthält 5.000 Credits
        und 1 GB Speicher, soweit in der Einladung nichts anderes steht. Zahlungsdaten sind nicht nötig.
      </p>
      <p>
        (2) Der Test endet von selbst und geht <strong>nicht</strong> in ein
        kostenpflichtiges Abo über. Der Kunde kann ihn jederzeit beenden.
      </p>
      <p>
        (3) Der Test dient dem Ausprobieren. Eine bestimmte Verfügbarkeit ist nicht
        zugesagt. Solvomind kann im Test insbesondere zwischen 20 und 8 Uhr
        abgeschaltet sein.
      </p>

      <h2>5. Abo und Preise</h2>
      <div className="legal-table">
        <table>
          <thead>
            <tr><th></th><th>Starter</th><th>Team</th></tr>
          </thead>
          <tbody>
            <tr><th>Preis im Monat</th><td>49 €</td><td>129 €</td></tr>
            <tr><th>Preis im Jahr</th><td>490 €</td><td>1.290 €</td></tr>
            <tr><th>Personen inklusive</th><td>1</td><td>5</td></tr>
            <tr><th>Personen höchstens</th><td>4</td><td>10</td></tr>
            <tr><th>Weitere Person im Monat</th><td>12 €</td><td>10 €</td></tr>
            <tr><th>Weitere Person im Jahr</th><td>120 €</td><td>100 €</td></tr>
            <tr><th>Credits im Monat</th><td>10.000</td><td>30.000</td></tr>
            <tr><th>Credits je weitere Person im Monat</th><td>3.000</td><td>3.000</td></tr>
            <tr><th>Abteilungen</th><td>bis zu 3</td><td>alle</td></tr>
            <tr><th>Speicher</th><td>5 GB</td><td>25 GB</td></tr>
            <tr><th>Je 5 GB mehr Speicher im Monat</th><td>10 €</td><td>10 €</td></tr>
            <tr><th>Je 5 GB mehr Speicher im Jahr</th><td>100 €</td><td>100 €</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        (1) Die Preise in der Tabelle sind Nettopreise. Hinzu kommt die gesetzliche
        Umsatzsteuer. Privatkunden finden ihre Endpreise in Ziffer 22.
        Maßgeblich ist der Preis, der bei der Bestellung angezeigt wird.
      </p>
      <p>
        (2) Ein Wechsel in ein größeres Abo, weitere Personen und mehr Speicher gelten
        sofort, der Preis wird anteilig berechnet. Bei einem kleineren Abo, weniger
        Personen oder weniger Speicher
        wird zu viel gezahltes Entgelt mit der nächsten Rechnung verrechnet. Die
        monatlichen Credits ändern sich ab der nächsten Gutschrift.
      </p>
      <p>
        (3) Zum Speicher zählen hochgeladene und erstellte Dateien, der Papierkorb und
        das Firmenwissen samt Suchindex. Ist er voll, kann der Kunde nichts Neues
        hochladen, bis er Platz schafft oder Speicher dazubucht. Gelöscht wird deshalb
        nichts.
      </p>
      <p>
        (4) Für Abos, die vor dem 02.01.2027 abgeschlossen wurden, gelten Preise,
        Credits und Berechnung des Verbrauchs wie beim Abschluss vereinbart und ohne
        Speichergrenze weiter, bis der Kunde das Abo wechselt oder wir sie nach
        Ziffer 20 ändern.
      </p>

      <h2>6. Credits</h2>
      <p>
        (1) Die Nutzung der KI wird in Credits abgerechnet. 1.000 Credits entsprechen
        1 €. Credits gelten nur innerhalb von Solvomind für das Unternehmen, dem
        sie gutgeschrieben sind. Sie sind nicht übertragbar und kein Zahlungsmittel.
      </p>
      <p>
        (2) Der Verbrauch einer Anfrage hängt von ihrer Länge, der gewählten Stufe und
        den genutzten Funktionen ab. Er berechnet sich aus dem Preis des KI-Anbieters,
        umgerechnet in Euro zum Tageskurs der Europäischen Zentralbank, zuzüglich
        100 %. Solvomind zeigt den Verbrauch an. Der Kunde kann ein Monatsbudget
        festlegen.
      </p>
      <p>
        (3) Credits aus dem Abo kommen jeden Monat, auch bei jährlicher Zahlung. Mit
        laufendem Abo kann der Kunde 10.000, 25.000, 50.000 oder 100.000 Credits für
        10, 25, 50 oder 100 € aufladen.
      </p>
      <p>
        (4) Sind die Credits verbraucht, hält die KI an. Es entstehen keine
        automatischen Nachkäufe. Bereits laufende Anfragen werden beendet und können
        zu einem kleinen Minus führen, das mit der nächsten Gutschrift verrechnet wird.
      </p>
      <p>
        (5) Nicht genutzte Credits verfallen nicht, solange das Abo läuft. Nach dem
        Ende des Abos sind sie nicht nutzbar. Schließt der Kunde innerhalb der Frist aus
        Ziffer 10 ein neues Abo ab, stehen sie wieder zur Verfügung. Danach verfallen
        sie.
      </p>
      <p>
        (6) Nicht genutzte Credits werden nicht ausgezahlt. Ausnahme: Endet der Vertrag,
        weil wir ordentlich kündigen oder weil der Kunde aus einem wichtigen Grund
        kündigt, den wir zu vertreten haben, erstatten wir den Preis der noch nicht
        genutzten aufgeladenen Credits. Credits aus dem Abo gelten dabei als zuerst
        verbraucht.
      </p>

      <h2>7. Zahlung</h2>
      <p>
        (1) Das Entgelt ist im Voraus für den gewählten Zeitraum fällig, Aufladungen
        sofort. Die Zahlung läuft über den Dienstleister Stripe mit den angebotenen
        Zahlungsarten. Rechnungen stellen wir elektronisch bereit.
      </p>
      <p>
        (2) Schlägt eine Zahlung fehl, informieren wir den Kunden. Bleibt sie länger als
        3 Tage offen, können wir die KI anhalten, bis bezahlt ist. Der Zugriff auf die
        eigenen Daten bleibt.
      </p>
      <p>
        (3) Der Kunde kann nur mit unbestrittenen oder rechtskräftig festgestellten
        Forderungen aufrechnen. Das gilt nicht für Gegenansprüche aus demselben Vertrag.
      </p>

      <h2>8. Laufzeit und Kündigung</h2>
      <p>
        (1) Das Abo läuft einen Monat oder ein Jahr und verlängert sich jeweils um
        denselben Zeitraum, wenn es nicht vorher gekündigt wird.
      </p>
      <p>
        (2) Der Kunde kann jederzeit zum Ende des bezahlten Zeitraums kündigen, direkt in
        Solvomind unter den Einstellungen zum Abo oder per E-Mail. Bis dahin kann er
        Solvomind weiter nutzen und die Kündigung zurücknehmen.
      </p>
      <p>
        (3) Wir können mit einer Frist von 2 Monaten zum Ende eines bezahlten Zeitraums
        per E-Mail kündigen.
      </p>
      <p>
        (4) Das Recht zur Kündigung aus wichtigem Grund bleibt. Ein wichtiger Grund für
        uns ist insbesondere, wenn der Kunde trotz Mahnung länger als 30 Tage nicht zahlt
        oder schwer gegen Ziffer 11 verstößt.
      </p>

      <h2>9. Wechsel zu einem anderen Anbieter</h2>
      <p>
        (1) Der Kunde mit einem Abo kann nach der EU-Datenverordnung (Data Act) jederzeit
        zu einem anderen Anbieter oder auf eigene Systeme wechseln oder seine Daten
        löschen lassen. Es genügt eine Mitteilung per E-Mail mit einer Frist von
        höchstens 2 Monaten.
      </p>
      <p>
        (2) Danach unterstützen wir den Wechsel innerhalb von 30 Tagen, halten den Dienst
        in dieser Zeit aufrecht und schützen die Daten weiter. Ist diese Frist technisch
        nicht machbar, teilen wir das innerhalb von 14 Arbeitstagen mit Begründung mit
        und nennen eine andere Frist von höchstens 7 Monaten. Der Kunde kann die
        Übergangszeit einmal verlängern.
      </p>
      <p>
        (3) Übertragbar sind Firmenwissen, Dateien, Chats, Jobs, Personen und
        Einstellungen des Kunden in gängigen Formaten. Nicht übertragbar sind Zugangsdaten
        zu verbundenen Diensten sowie unsere Software und Geschäftsgeheimnisse.
      </p>
      <p>
        (4) Nach der Übergangszeit kann der Kunde seine Daten noch mindestens 30 Tage
        abrufen. Danach löschen wir sie nach Ziffer 10. Der Vertrag endet mit dem
        abgeschlossenen Wechsel oder, wenn der Kunde nur löschen lassen will, mit Ablauf
        der Mitteilungsfrist.
      </p>
      <p>
        (5) Für den Wechsel berechnen wir nichts. Das für den laufenden Zeitraum bereits
        gezahlte Entgelt wird bei einem vorzeitigen Wechsel nicht erstattet.
      </p>
      <p>
        (6) Die Daten liegen in Rechenzentren in der EU (siehe{" "}
        <a href={`/${locale}/avv`}>Vertrag zur Auftragsverarbeitung</a>, Anhänge III und IV)
        und unterliegen dem Recht der EU und des jeweiligen Mitgliedstaats. Dort stehen
        auch die Maßnahmen, die sie vor unberechtigtem Zugriff schützen.
      </p>

      <h2>10. Löschfristen und Daten nach Vertragsende</h2>
      <p>
        (1) Nach dem Ende von Test oder Abo kann der Kunde seine Daten
        <strong> 30 Tage</strong> lang ansehen und herunterladen. Danach löschen wir sie.
        In Sicherungen verschwinden sie spätestens nach weiteren 30 Tagen.
      </p>
      <p>
        (2) Ein Inhaber kann die Löschung schon früher auslösen, auch während der
        Laufzeit. Restlaufzeit und Credits verfallen dann ohne Erstattung.
      </p>
      <p>
        (3) Rechnungen und andere Unterlagen, die wir gesetzlich aufbewahren müssen,
        behalten wir bis zum Ende dieser Fristen.
      </p>
      <p>
        (4) Schon während Test und Abo löscht Solvomind automatisch: <strong>Anrufe nach
        90 Tagen</strong>, <strong>Chats mit ihren Anhängen 12 Monate nach der letzten
        Nachricht</strong> und das Protokoll der Agenten nach 12 Monaten. Angepinnte Chats
        bleiben, Anrufe werden auch angepinnt gelöscht. Was der Kunde länger braucht, lädt er
        vorher herunter. Alle Fristen stehen im{" "}
        <a href={`/${locale}/avv`}>Vertrag zur Auftragsverarbeitung</a>, Anhang II, für
        Privatkunden in der <a href={`/${locale}/datenschutz`}>Datenschutzerklärung</a>.
      </p>

      <h2>11. Pflichten des Kunden und erlaubte Nutzung</h2>
      <p>(1) Der Kunde sorgt dafür, dass</p>
      <ul>
        <li>nur berechtigte Personen Zugang haben und Zugangsdaten geheim bleiben,</li>
        <li>er die Inhalte, die er eingibt oder verbindet, nutzen darf,</li>
        <li>Rollen, Freigaben und dauerhafte Erlaubnisse für Agenten zu seinem Unternehmen passen,</li>
        <li>er Störungen und Verdacht auf Missbrauch unverzüglich meldet.</li>
      </ul>
      <p>(2) Nicht erlaubt ist,</p>
      <ul>
        <li>Solvomind für rechtswidrige, täuschende oder schädigende Zwecke zu nutzen,</li>
        <li>den Zugang oder Credits weiterzuverkaufen oder Dritten als eigenen Dienst anzubieten,</li>
        <li>Schutzmaßnahmen oder Grenzen zu umgehen oder die Software unzulässig nachzubauen,</li>
        <li>mit Solvomind oder den Ergebnissen KI-Modelle zu trainieren, die mit den genutzten Modellen konkurrieren,</li>
        <li>Solvomind aus Ländern zu nutzen, in denen die KI-Anbieter ihre Dienste nicht anbieten.</li>
      </ul>
      <p>
        (3) Es gelten außerdem die Nutzungsregeln der KI-Anbieter:{" "}
        <a href="https://www.anthropic.com/legal/aup" target="_blank" rel="noopener noreferrer">Anthropic Usage Policy</a>{" "}
        und{" "}
        <a href="https://aws.amazon.com/de/aup/" target="_blank" rel="noopener noreferrer">AWS Acceptable Use Policy</a>.
      </p>
      <p>
        (4) Bei einem erheblichen Verstoß dürfen wir den betroffenen Zugang sperren,
        soweit das nötig ist. Wir informieren den Kunden vorher, wenn das möglich ist, und
        heben die Sperre auf, sobald der Grund entfällt.
      </p>
      <p>
        (5) Verletzt der Kunde diese Pflichten schuldhaft und nehmen uns Dritte deshalb in
        Anspruch, ersetzt er uns den entstandenen Schaden.
      </p>

      <h2>12. Ergebnisse der KI</h2>
      <p>
        (1) <strong>KI kann Fehler machen.</strong> Antworten können falsch,
        unvollständig oder veraltet sein und anderen Ergebnissen ähneln. Der Kunde prüft
        sie, bevor er sie nutzt, freigibt oder weitergibt.
      </p>
      <p>
        (2) Ergebnisse sind keine Rechts-, Steuer-, Finanz- oder medizinische Beratung.
        Nutzt der Kunde sie für Empfehlungen oder Entscheidungen mit erheblichen Folgen für
        Menschen, zum Beispiel zu Recht, Gesundheit, Finanzen, Versicherung, Kredit,
        Wohnen, Bildung oder Beschäftigung, muss eine fachkundige Person sie vorher prüfen.
        Der Kunde legt den Einsatz von KI gegenüber den Betroffenen offen.
      </p>
      <p>
        (3) Haben Außenstehende direkt mit einem Agenten zu tun, sorgt der Kunde dafür,
        dass sie das von Anfang an erkennen. Am Telefon sagt es der Agent selbst (Ziffer 13).
        Pflichten nach der KI-Verordnung der EU, die
        den Betreiber treffen, erfüllt der Kunde.
      </p>
      <p>
        (4) Dauerhaft erlaubte Aktionen führt der Agent ohne weitere Rückfrage im Namen des
        Kunden aus. Der Kunde entscheidet, welche das sind.
      </p>

      <h2>13. Sprache und Telefon</h2>
      <p>
        (1) Für Telefonagenten nutzt der Kunde seinen eigenen Vertrag mit einem
        Telefonanbieter. Dessen Kosten trägt er selbst.
      </p>
      <p>
        (2) Der Telefonagent sagt zu Beginn jedes Anrufs, dass er eine KI ist, und fragt, ob
        er mitschreiben darf. Der Kunde kann beides nicht abschalten. Legt er eine eigene
        Begrüßung fest, steht sie davor und darf der Ansage nicht widersprechen.
      </p>
      <p>
        (3) Eine Mitschrift entsteht nur, wenn der Anrufer klar zustimmt. Nimmt er die
        Zustimmung im Gespräch zurück, wird sie verworfen. Ohne Zustimmung bleiben
        Rufnummer, Zeitpunkt und Dauer, ein Vermerk ohne Inhalt über die Schritte des Agenten
        und, wenn der Anrufer das möchte, eine Notiz für den Rückruf. Der Ton wird nie
        gespeichert.
      </p>
      <p>
        (4) Für die Daten der Anrufer bleibt der Kunde verantwortlich, auch wenn der Agent die
        Zustimmung für ihn erfragt. Der Kunde prüft, ob Ansage und Frage für seine Anrufe
        ausreichen, informiert die Anrufer über alles Weitere, zum Beispiel in seiner
        Datenschutzerklärung, und bearbeitet ihre Anfragen zu Auskunft, Widerruf und Löschung.
      </p>
      <p>(5) Telefonagenten sind nicht für Notrufe geeignet.</p>

      <h2>14. Verbundene Dienste</h2>
      <p>
        Verbindet der Kunde Dienste anderer Anbieter, gelten dafür seine Verträge mit diesen
        Anbietern. Für deren Verfügbarkeit und Änderungen sind wir nicht verantwortlich. Der
        Kunde kann jede Verbindung wieder trennen.
      </p>

      <h2>15. Verfügbarkeit und Hilfe</h2>
      <p>
        (1) Im Abo stellen wir Solvomind durchgehend bereit, mit der Sorgfalt eines
        ordentlichen Anbieters. Einen bestimmten Prozentsatz sagen wir nicht zu.
        Unterbrechungen sind möglich durch Wartung, Sicherheitsupdates, Störungen bei
        Vorlieferanten oder höhere Gewalt. Planbare längere Wartungen kündigen wir an und
        legen sie möglichst in Zeiten mit wenig Nutzung.
      </p>
      <p>
        (2) Hilfe gibt es per E-Mail auf Deutsch. Bestimmte Reaktionszeiten sind nur
        zugesagt, wenn das vereinbart ist.
      </p>
      <p>
        (3) Wir sichern die Daten täglich, um den Betrieb wiederherzustellen. Der Kunde
        bewahrt wichtige Unterlagen zusätzlich selbst auf.
      </p>

      <h2>16. Rechte</h2>
      <p>
        (1) Die Inhalte des Kunden bleiben seine. Wir nutzen sie nur, um die Leistung zu
        erbringen, und nicht zum Training von KI-Modellen.
      </p>
      <p>
        (2) An den Ergebnissen beanspruchen wir keine Rechte. Ob an ihnen Schutzrechte
        entstehen, richtet sich nach dem Gesetz.
      </p>
      <p>
        (3) An der Software erhält der Kunde für die Laufzeit ein einfaches, nicht
        übertragbares Recht zur Nutzung für das eigene Unternehmen.
      </p>

      <h2>17. Datenschutz und Vertraulichkeit</h2>
      <p>
        (1) Für personenbezogene Daten, die wir im Auftrag verarbeiten, gilt der{" "}
        <a href={`/${locale}/avv`}>Vertrag zur Auftragsverarbeitung</a>. Er geht diesen AGB
        vor. Alles Weitere steht in der{" "}
        <a href={`/${locale}/datenschutz`}>Datenschutzerklärung</a>.
      </p>
      <p>
        (2) Beide Seiten behandeln vertrauliche Informationen der anderen Seite vertraulich
        und nutzen sie nur für den Vertrag. Das gilt nach Vertragsende 3 Jahre weiter, für
        Geschäftsgeheimnisse, solange sie geheim sind.
      </p>

      <h2>18. Mängel</h2>
      <p>
        (1) Mängel beseitigen wir in angemessener Zeit, nachdem der Kunde sie gemeldet hat.
        Es gelten die gesetzlichen Regeln über die Miete.
      </p>
      <p>
        (2) Die Haftung ohne Verschulden für Mängel, die schon bei Vertragsschluss vorhanden
        waren (§ 536a Abs. 1 Alternative 1 BGB), ist ausgeschlossen. Ziffer 19 Absatz 1
        bleibt unberührt.
      </p>
      <p>
        (3) Dass die KI einzelne falsche Ergebnisse liefert (Ziffer 12), ist für sich genommen
        kein Mangel.
      </p>

      <h2>19. Haftung</h2>
      <p>
        (1) Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von
        Leben, Körper oder Gesundheit, bei arglistig verschwiegenen Mängeln, im Umfang einer
        übernommenen Garantie und nach dem Produkthaftungsgesetz.
      </p>
      <p>
        (2) Bei leichter Fahrlässigkeit haften wir nur, wenn wir eine wesentliche Pflicht
        verletzen, also eine Pflicht, die den Vertrag erst möglich macht und auf die der Kunde
        vertrauen darf. Die Haftung ist dann auf den vertragstypischen, vorhersehbaren
        Schaden begrenzt. Im Übrigen ist sie ausgeschlossen.
      </p>
      <p>
        (3) Für den kostenlosen Test haften wir nur nach Absatz 1.
      </p>
      <p>
        (4) Bei Datenverlust ist die Haftung nach Absatz 2 auf den Aufwand begrenzt, der auch
        entstanden wäre, wenn der Kunde wichtige Unterlagen angemessen selbst gesichert hätte.
      </p>
      <p>
        (5) Das gilt auch für unsere Mitarbeiter und Erfüllungsgehilfen. Ansprüche
        betroffener Personen nach der DSGVO bleiben unberührt.
      </p>

      <h2>20. Änderung von Preisen und AGB</h2>
      <p>
        (1) Preise und AGB für ein laufendes Abo ändern wir nur zum Beginn eines neuen
        Zeitraums. Für Privatkunden gilt Ziffer 22 Absatz 7. Wir teilen die Änderung mindestens 6 Wochen vorher per E-Mail mit. Bei
        monatlicher Zahlung gilt sie frühestens ab dem ersten Zeitraum nach dieser Frist.
      </p>
      <p>
        (2) Der Kunde kann bis dahin zum Ende des laufenden Zeitraums kündigen. Kündigt er
        nicht, verlängert sich das Abo zu den neuen Bedingungen. Auf diese Folge weisen wir
        in der Mitteilung hin.
      </p>
      <p>
        (3) Bereits gutgeschriebene Credits behalten ihren Wert. Ändert sich durch einen
        Wechsel des Abos die Berechnung des Verbrauchs, rechnen wir sie so um, dass sie
        für gleich viel KI reichen.
      </p>

      <h2>21. Schluss</h2>
      <p>
        (1) Es gilt deutsches Recht ohne das UN-Kaufrecht.
      </p>
      <p>
        (2) Ist der Kunde Kaufmann, juristische Person des öffentlichen Rechts oder
        öffentlich-rechtliches Sondervermögen, ist Hamburg Gerichtsstand.
      </p>
      <p>
        (3) Ist eine Regelung unwirksam, bleiben die übrigen wirksam. An die Stelle der
        unwirksamen Regelung tritt das Gesetz.
      </p>

      <h2>22. Zusätzliche Regeln für Privatkunden</h2>
      <p>
        (1) <strong>Endpreise.</strong> Privatkunden zahlen monatlich. Diese Preise
        enthalten 19 % Umsatzsteuer:
      </p>
      <div className="legal-table">
        <table>
          <thead>
            <tr><th></th><th>Starter</th><th>Team</th></tr>
          </thead>
          <tbody>
            <tr><th>Preis im Monat</th><td>58,31 €</td><td>153,51 €</td></tr>
            <tr><th>Weitere Person im Monat</th><td>14,28 €</td><td>11,90 €</td></tr>
            <tr><th>Je 5 GB mehr Speicher im Monat</th><td>11,90 €</td><td>11,90 €</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        10.000, 25.000, 50.000 oder 100.000 Credits zum Aufladen kosten 11,90 €, 29,75 €,
        59,50 € oder 119 €.
      </p>
      <p>
        (2) <strong>Laufzeit.</strong> Das Abo läuft zuerst einen Monat und danach auf
        unbestimmte Zeit weiter. Privatkunden können es jederzeit zum Ende des bezahlten
        Monats kündigen, in Solvomind, per E-Mail oder ohne Anmeldung unter{" "}
        <a href="https://app.solvomind.de/kuendigen">Verträge hier kündigen</a>.
      </p>
      <p>
        (3) <strong>Widerruf.</strong> Privatkunden können jeden Vertrag 14 Tage lang
        widerrufen, auch eine Aufladung. Die Belehrung steht am Ende dieser Ziffer.
        Haben sie verlangt, dass wir sofort beginnen, behalten wir den Preis der verbrauchten
        Credits und vom übrigen Preis den Anteil der vergangenen Tage. Den Rest zahlen wir
        zurück. Bei einer Aufladung behalten wir nur den Preis der verbrauchten Credits daraus.
      </p>
      <p>
        (4) <strong>Mängel und Änderungen.</strong> Es gelten die gesetzlichen Rechte bei
        digitalen Produkten (§§ 327 bis 327s BGB), einschließlich der nötigen Aktualisierungen
        während der Laufzeit. Ziffer 18 Absatz 2 gilt nicht. Solvomind ändern wir nur aus
        einem triftigen Grund, etwa neue Technik, Sicherheit, Gesetze oder der Wegfall eines
        Vorlieferanten, ohne zusätzliche Kosten und mit klarer Information. Verschlechtert
        eine Änderung Zugang oder Nutzung mehr als nur unerheblich, informieren wir vorher per
        E-Mail, und der Kunde kann innerhalb von 30 Tagen kostenlos kündigen.
      </p>
      <p>
        (5) <strong>Was außerdem nicht gilt.</strong> Für Privatkunden gelten nicht: das
        Aufrechnungsverbot in Ziffer 7 Absatz 3, der Ausschluss der Erstattung in Ziffer 9
        Absatz 5, soweit das Gesetz eine Erstattung vorsieht, und die Pflicht zum Schadensersatz
        in Ziffer 11 Absatz 5 über das gesetzliche Maß hinaus. Endet der Vertrag durch
        Widerruf oder wegen eines Mangels, richtet sich die Rückzahlung auch bei Credits nach dem
        Gesetz.
      </p>
      <p>
        (6) <strong>Datenschutz.</strong> Nutzt ein Privatkunde Solvomind nur persönlich oder
        familiär, braucht er keinen Vertrag zur Auftragsverarbeitung. Wie wir seine Daten
        verarbeiten, steht in der <a href={`/${locale}/datenschutz`}>Datenschutzerklärung</a>.
      </p>
      <p>
        (7) <strong>Neue Preise und AGB.</strong> Ziffer 20 Absätze 1 und 2 gelten nicht. Preise
        und AGB eines laufenden Abos ändern wir nur, wenn der Privatkunde ausdrücklich
        zustimmt. Schweigen gilt nicht als Zustimmung. Stimmt er nicht zu, können beide Seiten
        nach Ziffer 8 kündigen.
      </p>
      <p>
        (8) <strong>Recht und Streit.</strong> Zwingende Schutzvorschriften des Landes, in dem
        der Privatkunde wohnt, bleiben anwendbar. Wir nehmen nicht an
        Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teil und sind dazu
        nicht verpflichtet.
      </p>

      <h3>Widerrufsbelehrung</h3>
      <p><strong>Widerrufsrecht</strong></p>
      <p>
        Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu
        widerrufen.
      </p>
      <p>Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.</p>
      <p>
        Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (Ali Alizadeh, Solvomind, Washingtonallee 35, 22111 Hamburg, Telefon +49 40 33464611, E-Mail ali.alizadeh@solvomind.de) mittels einer eindeutigen
        Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über Ihren
        Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das beigefügte
        Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.
      </p>
      <p>
        Sie können Ihr Widerrufsrecht auch online unter{" "}
        <a href="https://app.solvomind.de/widerrufen">https://app.solvomind.de/widerrufen</a> ausüben. Wenn Sie diese Online-Funktion
        nutzen, übermitteln wir Ihnen auf einem dauerhaften Datenträger (z. B. durch eine
        E-Mail) unverzüglich eine Eingangsbestätigung mit Informationen zum Inhalt der
        Widerrufserklärung sowie dem Datum und der Uhrzeit ihres Eingangs.
      </p>
      <p>
        Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung
        des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.
      </p>
      <p><strong>Folgen des Widerrufs</strong></p>
      <p>
        Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen
        erhalten haben, einschließlich der Lieferkosten (mit Ausnahme der zusätzlichen Kosten,
        die sich daraus ergeben, dass Sie eine andere Art der Lieferung als die von uns
        angebotene, günstigste Standardlieferung gewählt haben), unverzüglich und spätestens
        binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren
        Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir
        dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es
        sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden
        Ihnen wegen dieser Rückzahlung Entgelte berechnet.
      </p>
      <p>
        Haben Sie verlangt, dass die Dienstleistungen während der Widerrufsfrist beginnen soll,
        so haben Sie uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem
        Zeitpunkt, zu dem Sie uns von der Ausübung des Widerrufsrechts hinsichtlich dieses
        Vertrags unterrichten, bereits erbrachten Dienstleistungen im Vergleich zum Gesamtumfang
        der im Vertrag vorgesehenen Dienstleistungen entspricht.
      </p>

      <h3>Muster-Widerrufsformular</h3>
      <p>
        (Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie bitte dieses Formular aus und
        senden Sie es zurück.)
      </p>
      <ul>
        <li>An Ali Alizadeh, Solvomind, Washingtonallee 35, 22111 Hamburg, Telefon +49 40 33464611, E-Mail ali.alizadeh@solvomind.de:</li>
        <li>
          Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den
          Kauf der folgenden Waren (*)/die Erbringung der folgenden Dienstleistung (*)
        </li>
        <li>Bestellt am (*)/erhalten am (*)</li>
        <li>Name des/der Verbraucher(s)</li>
        <li>Anschrift des/der Verbraucher(s)</li>
        <li>Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)</li>
        <li>Datum</li>
      </ul>
      <p>(*) Unzutreffendes streichen.</p>
    </LegalLayout>
  );
}
