import { Metadata } from "next";
import { WireframeShell, Eyebrow } from "../components/wireframe-shell";
import EventsBrowser from "./events-browser";

export const metadata: Metadata = { title: "Events · TECHNOVATION 2027" };

export default function EventsPage({ searchParams }: { searchParams: { category?: string } }) {
  return <WireframeShell><main className="wf-content wf-events-page">
    <section className="wf-page-intro"><Eyebrow>THE FESTIVAL · 22 EVENTS ACROSS EIGHT PLANETS</Eyebrow><h1>Events</h1><p>Find your next challenge across eight TECHNOVATION categories.</p></section>
    <EventsBrowser initialCategory={searchParams.category} />
  </main></WireframeShell>;
}
