/**
 * Pflichtangaben nach § 5 DDG (gesetze-im-internet.de/ddg/__5.html, abgerufen 22.12.2026): Eine Gewerbeanmeldung gehört nicht
 * dazu, die USt-IdNr. nur, wenn es eine gibt (Nr. 6), Berufsbezeichnung und Verleihungsstaat nur bei reglementierten Berufen (Nr. 5).
 */
import LegalLayout from "@/components/LegalLayout";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "Impressum | Solvomind" };

export default async function ImpressumPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <LegalLayout title="Impressum" locale={locale as Locale}>
      <p className="text-sm text-muted">
        Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz) / § 18 MStV.
      </p>

      <h2>Diensteanbieter</h2>
      <p>
        Ali Alizadeh
        <br />
        Solvomind
        <br />
        Washingtonallee 35
        <br />
        22111 Hamburg
        <br />
        Deutschland
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: <a href="tel:+494033464611">+49 40 33464611</a>
        <br />
        E-Mail: ali.alizadeh@solvomind.de
      </p>

      <h2>Redaktionell verantwortlich nach § 18 Abs. 2 MStV</h2>
      <p>
        Ali Alizadeh
        <br />
        Washingtonallee 35, 22111 Hamburg
      </p>

      <h2>Verbraucherstreitbeilegung / Universalschlichtungsstelle</h2>
      <p>
        Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren
        vor einer Verbraucherschlichtungsstelle teilzunehmen.
      </p>

      <h2>Haftung für Inhalte</h2>
      <p>
        Als Diensteanbieter bin ich gemäß § 7 Abs. 1 DDG für eigene Inhalte
        auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach
        §§ 8 bis 10 DDG bin ich als Diensteanbieter jedoch nicht verpflichtet,
        übermittelte oder gespeicherte fremde Informationen zu überwachen oder
        nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
        hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von
        Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Mein Angebot enthält ggf. Links zu externen Websites Dritter, auf
        deren Inhalte ich keinen Einfluss habe. Deshalb kann ich für diese
        fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der
        verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der
        Seiten verantwortlich.
      </p>

      <h2>Urheberrecht</h2>
      <p>
        Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen
        Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung,
        Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der
        Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des
        Autors.
      </p>
    </LegalLayout>
  );
}
