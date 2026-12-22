import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/PageHero";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <h2 className="font-serif text-2xl mt-10 mb-3">{title}</h2>
    <div className="text-foreground/80 leading-relaxed space-y-3 text-sm">{children}</div>
  </div>
);

const Datenschutz = () => (
  <SiteLayout>
    <PageHero eyebrow="Rechtliches" title="Datenschutz" intro="Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Wir verarbeiten Ihre Daten daher ausschließlich auf Grundlage der gesetzlichen Bestimmungen (DSGVO, TKG 2003)." />
    <section className="py-16">
      <div className="container-editorial max-w-3xl">
        <Section title="Verantwortliche">
          <p>Michaela Kornherr</p>
            <p>Wolfsaugasse 6/2</p>
            <p>A-1200 Wien</p>
<p>
  E-Mail:{" "}
  <a
    href="mailto:michaela@faceandmore.at"
    className="text-foreground transition hover:text-rose"
  >
    michaela@faceandmore.at
  </a>
</p>
        </Section>
        <Section title="Kontaktaufnahme">
          <p>Wenn Sie per Formular auf der Website oder per E-Mail Kontakt mit uns aufnehmen, werden Ihre angegebenen Daten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.</p>
        </Section>
        <Section title="Terminbuchung über externe Anbieter">
          <p>Für Terminbuchungen werden Sie auf externe Plattformen (z.B. Treatwell oder Phorest) weitergeleitet. Dabei gelten die Datenschutzbestimmungen der jeweiligen Anbieter.</p>
        </Section>
        <Section title="Google Maps (Standortkarte)">
          <p>Auf unserer Website können Sie sich den Standort unseres Studios auf einer Karte von Google Maps anzeigen lassen. Die Karte wird nicht automatisch geladen. Erst wenn Sie auf „Karte laden“ klicken, stellt Ihr Browser eine Verbindung zu den Servern von Google her. Dabei werden insbesondere Ihre IP-Adresse sowie Informationen zu Browser und Gerät übertragen. Google kann dabei Cookies setzen bzw. auslesen. Auf diese Verarbeitung haben wir keinen Einfluss. Wenn Sie die Karte nicht laden, findet über die Karte keine Übertragung an Google statt.</p>
          <p>Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 165 Abs. 3 TKG 2021), die Sie durch den Klick auf „Karte laden“ erteilen. Die Einwilligung wird nicht gespeichert und gilt nur für den aktuellen Seitenaufruf. Sie können sie jederzeit widerrufen, indem Sie unter der Karte auf „Karte ausblenden“ klicken, die Seite neu laden oder verlassen. Beim Ausblenden wird die Karte vollständig von der Seite entfernt und die Verbindung zu Google Maps beendet; sie wird erst nach einem erneuten Klick auf „Karte laden“ wieder geladen. Bereits an Google übermittelte Daten können wir dadurch nicht zurückholen.</p>
          <p>Anbieter ist Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Google kann Daten auch an Google LLC in den USA übermitteln. Die Übermittlung stützt sich auf den Angemessenheitsbeschluss zum EU-US Data Privacy Framework bzw. ergänzend auf Standardvertragsklauseln. Weitere Informationen finden Sie in der Datenschutzerklärung von Google: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">https://policies.google.com/privacy</a></p>
        </Section>
        <Section title="Cookies">
          <p>Diese Website verwendet ausschließlich technisch notwendige Cookies, um die Funktionalität zu gewährleisten.</p>
        </Section>
                <Section title="Server-Logfiles">
          <p>Der Provider der Website erhebt und speichert automatisch Informationen (z.B. IP-Adresse, Browsertyp, Uhrzeit), die Ihr Browser automatisch übermittelt. Diese Daten sind nicht bestimmten Personen zuordenbar.</p>
        </Section>
        <Section title="Deine Rechte">
          <p>Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch zu. Wenn Sie glauben, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt, können Sie sich bei der österreichischen Datenschutzbehörde beschweren.</p>
        </Section>
      </div>
    </section>
  </SiteLayout>
);

export default Datenschutz;
