import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eventSlug, eventsForCategory, findPlanet, planetDestinations } from "../../../lib/events";
import PlanetMobileArtwork from "../../components/planet-mobile-artwork";
import { Eyebrow, WireframeShell } from "../../components/wireframe-shell";

export function generateStaticParams() {
  return planetDestinations.map(planet => ({ slug: planet.id }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const planet = findPlanet(params.slug);
  return { title: planet ? `${planet.name} · ${planet.category} · TECHNOVATION 2027` : "Planet · TECHNOVATION 2027" };
}

export default function PlanetCategoryPage({ params }: { params: { slug: string } }) {
  const planet = findPlanet(params.slug);
  if (!planet) notFound();
  const categoryEvents = eventsForCategory(planet.category);

  return <WireframeShell><main className="planet-world-page">
    <section className={`planet-world-hero planet-world-${planet.id}`}>
      {planet.landscape && <Image className="planet-world-image" src={planet.landscape} alt={planet.landscapeAlt ?? `${planet.name} surface`} fill priority sizes="100vw" />}
      <div className="planet-world-shade" />
      <Link className="planet-world-back" href="/">← RETURN TO THE SOLAR SYSTEM</Link>
      <div className="planet-world-title"><Eyebrow>PLANET {planet.number} / 08 · {planet.category}</Eyebrow><h1>{planet.name}</h1><p>{planet.intro}</p><a className="planet-world-jump" href="#planet-events">{planet.category.toUpperCase()} <span>↓</span></a></div>
      <PlanetMobileArtwork id={planet.id} />
      <span className="planet-world-coordinate">SURFACE / {planet.name.toUpperCase()} · TECHNOVATION 2027</span>
    </section>
    <section className="wf-content planet-event-content" id="planet-events">
      <div className="wf-section-heading"><div><Eyebrow>{planet.category.toUpperCase()} · {categoryEvents.length} EVENTS</Eyebrow><h2>Choose your challenge.</h2></div><p>Open an event for its schedule, coordinator, fees and registration options.</p></div>
      <div className="wf-event-grid">{categoryEvents.map((event, index) => <Link className="wf-event-card" href={`/events/${eventSlug(event.title)}`} key={event.title}>
        <span className="wf-card-index">{String(index + 1).padStart(2, "0")} <i>·</i> {planet.name.toUpperCase()}</span>
        <h3>{event.title}</h3>
        <p>{event.summary ?? "Open this event to view the available schedule and participation details."}</p>
        {(event.date || event.coordinator) && <span className="wf-card-coordinator">{event.date ? event.date : "DATE TO BE ANNOUNCED"}{event.coordinator ? ` · ${event.coordinator}` : ""}</span>}
        <span className="wf-card-link">VIEW EVENT DETAILS <b>↗</b></span>
      </Link>)}</div>
    </section>
  </main></WireframeShell>;
}
