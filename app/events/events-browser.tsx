"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { eventArtwork, eventCategories, eventSlug, events, EventCategory } from "../../lib/events";

export default function EventsBrowser({ initialCategory }: { initialCategory?: string }) {
  const [category, setCategory] = useState<EventCategory | "All">(() => eventCategories.some(item => item.name === initialCategory) ? initialCategory as EventCategory : "Technical Events");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("category");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = events.filter(event => (category === "All" || event.category === category) && (!q || `${event.title} ${event.category} ${event.summary ?? ""} ${event.coordinator ?? ""}`.toLowerCase().includes(q)));
    return sort === "title" ? matches.sort((a, b) => a.title.localeCompare(b.title)) : matches;
  }, [category, query, sort]);
  const visibleCategory = category === "All" ? "All categories" : category;

  return <section className="wf-events-browser" aria-label="Search and filter events">
    <div className="wf-event-tools">
      <label className="wf-search"><span className="sr-only">Search events</span><span aria-hidden="true">⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder={`Search all ${events.length} events`} /></label>
      <label className="wf-sort">Sort<select value={sort} onChange={e => setSort(e.target.value)}><option value="category">Category</option><option value="title">A to Z</option></select></label>
    </div>
    <div className="wf-category-tabs" aria-label="Filter by category">
      <button className={category === "All" ? "active" : ""} onClick={() => setCategory("All")}>All <span>{events.length}</span></button>
      {eventCategories.map(item => <button key={item.name} className={category === item.name ? "active" : ""} onClick={() => setCategory(item.name)}>{item.name}<span>{item.count}</span></button>)}
    </div>
    <div className="wf-results-heading"><h2>{query ? "Search results" : `Showing ${visibleCategory}`}</h2><span>{filtered.length} {filtered.length === 1 ? "event" : "events"}</span></div>
    {filtered.length ? <div className="wf-event-grid">{filtered.map((event, index) => {
      const slug = eventSlug(event.title);
      const href = `/events/${slug}`;
      const artwork = eventArtwork[event.title];
      return <Link href={href} className={`wf-event-card${artwork ? " has-art" : ""}`} key={slug}>
        {artwork && <img className="wf-card-art" src={artwork} alt="" aria-hidden="true" />}
        <div className="wf-card-copy">
          <span className="wf-card-index">{String(index + 1).padStart(2, "0")} <i>·</i> {event.category}</span>
          <h3>{event.title}</h3>
          <p>{event.summary || "Event details will be announced soon."}</p>
          {event.coordinator && <span className="wf-card-coordinator">COORDINATOR · {event.coordinator}</span>}
          <span className="wf-card-link">EXPLORE EVENT <b>↗</b></span>
        </div>
      </Link>;
    })}</div> : <div className="wf-empty-state"><span>NO MATCHES</span><h2>No events found</h2><p>Try another keyword or clear the selected category.</p><button className="wf-text-button" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters ↗</button></div>}
  </section>;
}
