/**
 * Vertrag zur Auftragsverarbeitung: EU-Standardvertragsklauseln (Durchführungsbeschluss (EU) 2021/915), Wortlaut in lib/scc.ts.
 *
 * Quellen, abgerufen am 22.12.2026:
 * - Art. 28 Abs. 3, 7 und 9 DSGVO (Inhalt, Standardvertragsklauseln, elektronisches Format)
 * - AWS: aws.amazon.com/agreement (Vertragspartner für Deutschland), AWS DPA (Teil der Service Terms 1.14.1; Ziffer 6.1
 *   Ankündigung 30 Tage, 9.1 Vorfälle, 10 Zertifikate), aws.amazon.com/compliance/sub-processors
 * - Bedrock: Model Cards der Claude-Modelle (EU-Profil ab eu-north-1) und Nova 2.5 Sonic (nur in der Region),
 *   docs.aws.amazon.com/bedrock, Datenspeicherung und Missbrauchserkennung
 * - IONOS: ionos.de, AGB 12.3 und AVV Version 1.4
 * - Maßnahmen in Anhang III: aus dem Programm und infra/aws (Repo solveOS). Ändert sich dort etwas, hier nachziehen.
 * - Löschfristen in Anhang II: solveOS core/company/retention.py; Ansage und Zustimmung am Telefon: core/speech/phone/consent.py (01.01.2027)
 */
import LegalLayout from "@/components/LegalLayout";
import type { Locale } from "@/lib/i18n";
import { SCC, type SccBlock } from "@/lib/scc";

export const metadata = { title: "Vertrag zur Auftragsverarbeitung | Solvomind" };

function Block({ b }: { b: SccBlock }) {
  switch (b[0]) {
    case "h2": return <h2>{b[1]}</h2>;
    case "h3": return <h3>{b[1]}</h3>;
    case "h4": return <h4>{b[1]}</h4>;
    case "p": return <p>{b[1]}</p>;
    default: return (
      <div className={`flex gap-3 ${b[0] === "n" ? "pl-8" : ""}`}>
        <span className="w-5 shrink-0">{b[1]}</span>
        <p>{b[2]}</p>
      </div>
    );
  }
}

export default async function AvvPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LegalLayout title="Vertrag zur Auftrags&shy;verarbeitung" locale={locale as Locale}>
      <p className="text-sm text-muted">Stand: 01.01.2027</p>

      <p>
        Dieser Vertrag regelt, wie Solvomind personenbezogene Daten im Auftrag
        seiner Kunden verarbeitet (Art. 28 DSGVO). Er besteht aus den
        Standardvertragsklauseln der Europäischen Kommission nach dem
        Durchführungsbeschluss (EU) 2021/915 und den Anhängen I bis IV. Der
        Wortlaut der Klauseln ist unverändert. Von den vorgesehenen
        Wahlmöglichkeiten sind gewählt: die Verordnung (EU) 2016/679 (DSGVO)
        und in Klausel 7.7 die allgemeine Genehmigung mit einer Frist von
        14 Tagen. Die freiwillige Klausel 5 ist nicht vereinbart.
      </p>
      <p>
        Der Vertrag gehört zu den <a href={`/${locale}/agb`}>AGB</a>. Er wird
        elektronisch geschlossen, wenn der Kunde ihm in Solvomind zustimmt.
        Der Zeitpunkt wird gespeichert.
      </p>

      <h2>Standardvertragsklauseln</h2>
      {SCC.map((b, i) => <Block key={i} b={b} />)}

      <h2>Anhang I: Liste der Parteien</h2>
      <h3>Verantwortlicher</h3>
      <p>
        Der Kunde. Es gelten der Firmenname und die Kontaktdaten der
        zustimmenden Person aus dem Konto in Solvomind, beim Abo zusätzlich die
        dort angegebene Rechnungsadresse. Hat der Kunde einen
        Datenschutzbeauftragten, teilt er dessen Kontaktdaten per E-Mail mit.
      </p>
      <p>Unterschrift und Beitrittsdatum: elektronische Zustimmung in Solvomind mit gespeichertem Zeitpunkt.</p>
      <h3>Auftragsverarbeiter</h3>
      <p>
        Ali Alizadeh, handelnd unter Solvomind
        <br />
        Washingtonallee 35, 22111 Hamburg, Deutschland
        <br />
        Kontaktperson: Ali Alizadeh, Inhaber
        <br />
        E-Mail: <a href="mailto:ali.alizadeh@solvomind.de">ali.alizadeh@solvomind.de</a>
      </p>
      <p>
        Ein Datenschutzbeauftragter ist nicht benannt. Unterschrift und
        Beitrittsdatum: Bereitstellung dieses Vertrags in Solvomind, wirksam ab
        der Zustimmung des Kunden.
      </p>

      <h2>Anhang II: Beschreibung der Verarbeitung</h2>
      <h3>Betroffene Personen</h3>
      <ul>
        <li>Personen, die Solvomind im Unternehmen des Kunden nutzen</li>
        <li>weitere Beschäftigte des Kunden, die in dessen Inhalten vorkommen</li>
        <li>Kunden, Interessenten, Lieferanten, Bewerber und andere Kontakte des Kunden</li>
        <li>Personen, die mit einem Telefonagenten des Kunden sprechen</li>
      </ul>
      <h3>Arten personenbezogener Daten</h3>
      <ul>
        <li>Name, E-Mail-Adresse, Rolle und Rechte der Personen im Unternehmen</li>
        <li>Inhalte, die der Kunde eingibt oder hochlädt: Chats, Dateien, Firmenwissen, Aufträge an die Agenten</li>
        <li>Inhalte aus Diensten, die der Kunde verbindet, zum Beispiel E-Mails, Termine, Kontakte und Dokumente</li>
        <li>Antworten, Entwürfe und Protokolle der Agenten</li>
        <li>bei Sprachgesprächen in Solvomind: gesprochene Sprache während des Gesprächs und Mitschrift</li>
        <li>bei Anrufen: gesprochene Sprache während des Gesprächs, Rufnummer, Zeitpunkt, Dauer und ein Vermerk ohne Inhalt über die Schritte des Agenten</li>
        <li>bei Anrufen nur mit Zustimmung des Anrufers: Mitschrift, Inhalt der Schritte des Agenten und Nachweis der Zustimmung (Zeitpunkt, Frage und Antwort)</li>
        <li>bei Anrufen nur auf Wunsch des Anrufers: Name, Nummer und Anliegen für einen Rückruf oder Name, E-Mail-Adresse, Rufnummer und Anliegen für einen Termin</li>
      </ul>
      <h3>Sensible Daten</h3>
      <p>
        Solvomind ist nicht für besondere Kategorien personenbezogener Daten
        (Art. 9 und 10 DSGVO) vorgesehen. Der Kunde entscheidet, welche Inhalte
        er verarbeitet. Kommen solche Daten ausnahmsweise vor, gelten die
        Maßnahmen aus Anhang III, insbesondere die Trennung je Unternehmen, die
        Rechte je Abteilung und die Verschlüsselung.
      </p>
      <h3>Art der Verarbeitung</h3>
      <p>
        Speichern, Ordnen, Durchsuchen, Auswerten durch KI, Erstellen von Texten
        und Dateien, Umwandeln von Sprache in Text und zurück, Übermitteln an
        die vom Kunden verbundenen Dienste, Sichern und Löschen.
      </p>
      <h3>Zweck</h3>
      <p>
        Bereitstellung von Solvomind nach den AGB: KI-Agenten beantworten Fragen
        und erledigen Aufgaben für den Kunden. Dazu gehören Betrieb, Wartung,
        Fehlersuche und Hilfe auf Anfrage des Kunden. Die Inhalte des Kunden
        werden nicht zum Training von KI-Modellen genutzt.
      </p>
      <h3>Weisungen</h3>
      <p>
        Weisungen sind dieser Vertrag, die AGB und das, was der Kunde und seine
        berechtigten Personen in Solvomind einstellen, eingeben und freigeben.
        Weitere Weisungen gibt der Kunde per E-Mail.
      </p>
      <p>Mit diesem Vertrag weist der Kunde Solvomind außerdem an,</p>
      <ul>
        <li>Anrufe, Chats, Protokoll und die weiteren unter „Dauer“ genannten Daten nach den dort genannten Fristen automatisch zu löschen, auch während des Tests oder Abos,</li>
        <li>zu Beginn jedes Anrufs zu sagen, dass eine KI spricht, und für den Kunden die Zustimmung zur Mitschrift zu erfragen,</li>
        <li>die Zustimmung als Nachweis zu speichern und ohne klare Zustimmung keine Mitschrift anzulegen.</li>
      </ul>
      <h3>Dauer</h3>
      <p>
        Diese Daten löscht Solvomind auf Weisung des Kunden automatisch, auch
        während des Tests oder Abos:
      </p>
      <ul>
        <li><strong>Anrufe: 90 Tage nach dem Anruf,</strong> auch angepinnte und solche im Papierkorb. Gelöscht werden Rufnummer, Zeitpunkt, Dauer, Mitschrift, Nachweis der Zustimmung, Rückruf-Notiz und die Schritte des Agenten.</li>
        <li><strong>Chats und Sprachgespräche mit ihren Anhängen: 12 Monate nach der letzten Nachricht.</strong> Angepinnte Chats bleiben, solange sie angepinnt sind.</li>
        <li><strong>Protokoll der Agenten: 12 Monate.</strong> Einträge zu einem Chat, den es noch gibt, bleiben so lange wie der Chat.</li>
        <li><strong>Einladungen: 30 Tage,</strong> nachdem sie abgelaufen sind.</li>
        <li><strong>Was der Kunde selbst löscht: bis zu 30 Tage im Papierkorb.</strong> Dort kann er es auch sofort endgültig löschen.</li>
      </ul>
      <p>
        Alle anderen Daten, zum Beispiel Firmenwissen, Dateien, Jobs und von Agenten
        erstellte Dokumente, bleiben für die Dauer des Tests oder Abos. Was der
        Kunde länger als die genannten Fristen braucht, lädt er vorher herunter.
      </p>
      <p>
        Nach dem Ende von Test oder Abo kann der Kunde seine Daten 30 Tage lang
        herunterladen. Dann werden alle Daten gelöscht. Der Kunde kann
        die Löschung früher auslösen. Ohne Test oder Abo bleiben die Daten, bis ein
        Inhaber sie löscht oder die Löschung bei Solvomind verlangt. Die Fristen oben gelten
        auch dann. In Sicherungen und alten Dateifassungen
        werden die Daten spätestens nach weiteren 30 Tagen überschrieben oder
        gelöscht. Gesetzliche Aufbewahrungspflichten bleiben
        unberührt.
      </p>
      <h3>Unterauftragsverarbeiter</h3>
      <p>Gegenstand, Art und Dauer stehen in Anhang IV. Die Dauer entspricht der oben genannten.</p>

      <h2>Anhang III: Technische und organisatorische Maßnahmen</h2>
      <h3>Verschlüsselung</h3>
      <ul>
        <li>Verbindungen zwischen Browser und Solvomind sind mit TLS verschlüsselt.</li>
        <li>Festplatten, Datenbank, Dateien, Firmenwissen und Sicherungen sind verschlüsselt gespeichert.</li>
        <li>Zugangsdaten zu verbundenen Diensten sind zusätzlich einzeln verschlüsselt. Die Schlüssel liegen getrennt von der Datenbank.</li>
        <li>Passwörter werden nur als Hash nach Argon2id gespeichert.</li>
      </ul>
      <h3>Zugang und Zugriff</h3>
      <ul>
        <li>Zugang nur mit persönlichem Konto. Nach 10 Fehlversuchen wird die Anmeldung zeitweise gesperrt.</li>
        <li>Anmeldungen enden nach 7 Tagen ohne Nutzung, spätestens nach 30 Tagen.</li>
        <li>Der Kunde vergibt Rollen (Inhaber, Admin, Mitglied) und, je nach Abo, Rechte je Abteilung.</li>
        <li>Aktionen, die etwas verändern, warten auf eine Freigabe, außer ein Admin des Kunden hat sie dauerhaft erlaubt. Die Aktionen der Agenten werden protokolliert.</li>
        <li>Die Verwaltung von Solvomind hat eigene Konten mit Zwei-Faktor-Anmeldung und zeigt keine Chats, Dateien oder Firmenwissen.</li>
        <li>Technischen Zugang zum Server haben nur wenige Personen, soweit er für Betrieb und Wartung nötig ist. Sie sind zur Vertraulichkeit verpflichtet.</li>
      </ul>
      <h3>Trennung der Kunden</h3>
      <ul>
        <li>Die Datenbank erzwingt bei jeder Abfrage die Trennung nach Unternehmen.</li>
        <li>Jedes Unternehmen hat eine eigene Wissens-Datenbank und einen eigenen Ordner für Dateien.</li>
      </ul>
      <h3>Schutz von Server und Netz</h3>
      <ul>
        <li>Von außen sind nur die Anschlüsse für die Anwendung und, falls genutzt, für Telefonie offen. Datenbank, Dateien und Firmenwissen sind nicht öffentlich erreichbar.</li>
        <li>Rechenzentren und Gebäudeschutz liegen bei AWS (unter anderem ISO/IEC 27001, 27017, 27018 und 27701).</li>
      </ul>
      <h3>Verfügbarkeit und Wiederherstellung</h3>
      <ul>
        <li>Tägliche Sicherungen, eine zweite laufende Kopie der Datenbank in einem anderen Rechenzentrumsbereich.</li>
        <li>Überwachung mit automatischer Benachrichtigung bei Störungen.</li>
        <li>Schlägt eine Aktualisierung fehl, kehrt das System zur vorigen Fassung zurück.</li>
      </ul>
      <h3>Datensparsamkeit und Löschung</h3>
      <ul>
        <li>Der KI-Dienst speichert Eingaben und Antworten nach der Verarbeitung nicht. Einzige Ausnahme ist die bei AWS vorgesehene Prüfung und Meldung, wenn Darstellungen sexuellen Kindesmissbrauchs erkannt werden.</li>
        <li>Der Ton von Sprachgesprächen und Anrufen wird nie gespeichert.</li>
        <li>Bei jedem Anruf sagt das Programm, dass eine KI spricht, und fragt nach der Zustimmung zur Mitschrift. Der Kunde kann das nicht abschalten, auch nicht mit einer eigenen Begrüßung.</li>
        <li>Ohne klare Zustimmung wird keine Mitschrift gespeichert. Nimmt der Anrufer die Zustimmung im Gespräch zurück, wird die Mitschrift verworfen.</li>
        <li>Ein Programm prüft die Löschfristen aus Anhang II stündlich und löscht abgelaufene Daten.</li>
      </ul>
      <h3>Unterstützung des Verantwortlichen</h3>
      <ul>
        <li>Der Kunde kann Inhalte in Solvomind selbst einsehen, ändern, löschen und herunterladen. Was dort nicht geht, erledigt Solvomind auf Anfrage per E-Mail.</li>
        <li>Verletzungen des Schutzes personenbezogener Daten meldet Solvomind unverzüglich nach Bekanntwerden per E-Mail an die Inhaber des Kundenkontos.</li>
        <li>Nachweise und Auskünfte für Prüfungen stellt Solvomind auf Anfrage bereit.</li>
      </ul>
      <h3>Überprüfung</h3>
      <p>Die Maßnahmen werden bei wesentlichen Änderungen des Systems überprüft und dürfen durch gleichwertige oder bessere ersetzt werden.</p>

      <h2>Anhang IV: Liste der Unterauftragsverarbeiter</h2>
      <p>
        Der Kunde genehmigt den Einsatz dieser Unterauftragsverarbeiter. Über
        Änderungen informiert Solvomind die Inhaber des Kundenkontos mindestens
        14 Tage vorher per E-Mail.
      </p>
      <h3>1. Amazon Web Services EMEA SARL</h3>
      <p>
        38 Avenue John F. Kennedy, L-1855 Luxemburg
        <br />
        Kontakt für Datenschutz:{" "}
        <a href="https://aws.amazon.com/de/compliance/gdpr-center/" target="_blank" rel="noopener noreferrer">aws.amazon.com/de/compliance/gdpr-center</a>
      </p>
      <ul>
        <li><strong>Server, Datenbank, Dateien, Firmenwissen, Sicherungen:</strong> Region Stockholm (Schweden).</li>
        <li><strong>KI-Modelle (Claude über Amazon Bedrock):</strong> Verarbeitung je nach Auslastung in den EU-Regionen Stockholm, Frankfurt, Irland, Paris, Mailand und Spanien. AWS gibt die Inhalte nicht an den Hersteller Anthropic weiter und trainiert damit keine Modelle.</li>
        <li><strong>Sprache (Amazon Nova über Amazon Bedrock):</strong> nur Region Stockholm.</li>
      </ul>
      <p>
        AWS gehört zu einem Konzern mit Sitz in den USA. Eine Verarbeitung der
        Inhalte außerhalb der EU ist nicht vorgesehen. Für den Fall einer
        Übermittlung in ein Drittland enthält der Auftragsverarbeitungsvertrag
        von AWS die Standardvertragsklauseln der EU. Die weiteren
        Unterauftragnehmer von AWS stehen unter{" "}
        <a href="https://aws.amazon.com/de/compliance/sub-processors/" target="_blank" rel="noopener noreferrer">aws.amazon.com/de/compliance/sub-processors</a>.
      </p>
      <h3>2. IONOS SE</h3>
      <p>
        Elgendorfer Straße 57, 56410 Montabaur, Deutschland
        <br />
        Kontakt für Datenschutz:{" "}
        <a href="https://www.ionos.de/terms-gtc/datenschutzerklaerung/" target="_blank" rel="noopener noreferrer">ionos.de/terms-gtc/datenschutzerklaerung</a>
      </p>
      <ul>
        <li><strong>Versand von E-Mails des Systems,</strong> etwa Einladungen, Bestätigungen und Links zum Zurücksetzen des Passworts: Name, E-Mail-Adresse und Inhalt der Nachricht. Verarbeitung in der EU oder im EWR.</li>
      </ul>
      <h3>Keine Unterauftragsverarbeiter</h3>
      <p>
        Dienste, die der Kunde selbst verbindet, zum Beispiel sein
        E-Mail-Anbieter, Kalender, CRM oder Telefonanbieter, beauftragt der
        Kunde selbst. Für sie gelten die Verträge des Kunden mit diesen
        Anbietern. Die Zahlung und die Anmeldung mit Google betreffen das
        Vertragsverhältnis mit Solvomind und stehen in der{" "}
        <a href={`/${locale}/datenschutz`}>Datenschutzerklärung</a>.
      </p>
    </LegalLayout>
  );
}
