import { Metadata } from "next";
import { events, eventCategories } from "../../lib/events";
import { WireframeShell, Eyebrow } from "../components/wireframe-shell";
import EventsBrowser from "./events-browser";

export const metadata: Metadata = { title: "Events · TECHNOVATION 2027" };

export default function EventsPage({ searchParams }: { searchParams: { category?: string } }) {
  return <WireframeShell><main className="wf-content">
    <section className="wf-page-intro"><Eyebrow>THE FESTIVAL · {events.length} EVENTS</Eyebrow><h1>Events</h1><p>Find your next challenge across {eventCategories.length} TECHNOVATION categories.</p></section>
    <EventsBrowser initialCategory={searchParams.category} />
  </main></WireframeShell>;
}
