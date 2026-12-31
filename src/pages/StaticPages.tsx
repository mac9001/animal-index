const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'contact@mainindex.fun';

export function AboutPage() {
  return (
    <article className="panel prose-block">
      <h1>About Animal Index</h1>
      <p>
        Animal Index is an independent wildlife reference atlas built as part of the Main Index network. It organizes
        mammals, birds, reptiles, amphibians, fish, and invertebrates alongside Earth&apos;s major terrestrial,
        freshwater, and marine biomes.
      </p>
      <h2>Data Sources &amp; Methodology</h2>
      <p>
        Species profiles, measurements, and conservation classifications are compiled from the IUCN Red List of
        Threatened Species, peer-reviewed zoological literature, and national wildlife agencies. Sizes, speeds, and
        lifespans represent documented wild adult benchmarks rather than captive outliers.
      </p>
      <h2>How to Use the Atlas</h2>
      <p>
        Browse by taxonomic class, explore biome pages to see how predators and herbivores interact within the same
        ecosystem, or use the Compare tool to contrast any two species side by side.
      </p>
    </article>
  );
}

export function ContactPage() {
  return (
    <article className="panel prose-block">
      <h1>Contact</h1>
      <p>
        Questions, taxonomic corrections, or feedback about Animal Index can be sent to{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      <p>
        If you notice an updated IUCN Red List assessment or a scientific name revision, please include the species name
        and a link to the primary source.
      </p>
    </article>
  );
}

export function PrivacyPage() {
  return (
    <article className="panel prose-block">
      <h1>Privacy Policy</h1>
      <p>
        Animal Index is a static informational website. We do not require user accounts, collect personal registration
        details, or sell user data.
      </p>
      <p>
        Standard web analytics or advertising services, when enabled, may use cookies or aggregate traffic telemetry to
        measure page performance and serve relevant ads. You can manage cookie preferences through your browser
        settings at any time.
      </p>
    </article>
  );
}

export function TermsPage() {
  return (
    <article className="panel prose-block">
      <h1>Terms of Use</h1>
      <p>
        All wildlife profiles, measurements, and biome summaries on Animal Index are provided for educational and
        informational reference only. While care is taken to verify biological figures against primary zoological
        sources, no warranty of completeness is implied.
      </p>
    </article>
  );
}
