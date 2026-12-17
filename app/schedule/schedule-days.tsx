"use client";

import { useState } from "react";
import Link from "next/link";

const days = [
  { label: "Day 1", title: "Opening day", note: "The opening-day program will be announced soon.", items: ["Festival opening and event check-in", "Category events and showcases", "Full timings and venue details to be announced"] },
  { label: "Day 2", title: "Build and pitch", note: "The Grand Hackathon includes track-wise pitching on Day 2.", items: ["Grand Hackathon track pitches", "Workshops, competitions and showcases", "Full timings and venue details to be announced"] },
  { label: "Day 3", title: "Finale and results", note: "Hackathon results are planned for Day 3.", items: ["Grand Hackathon results", "Final-day events and festival close", "Full timings and venue details to be announced"] },
];

export default function ScheduleDays() {
  const [active, setActive] = useState(0);
  const day = days[active];
  return <section className="wf-schedule-module"><div className="wf-day-tabs" role="tablist" aria-label="Schedule day">{days.map((item, index) => <button key={item.label} role="tab" aria-selected={active === index} className={active === index ? "active" : ""} onClick={() => setActive(index)}>{item.label}<span>0{index + 1}</span></button>)}</div><div className="wf-day-panel" role="tabpanel"><div className="wf-day-heading"><span>DAY 0{active + 1} · PROGRAM OVERVIEW</span><h2>{day.title}</h2><p>{day.note}</p></div><div className="wf-timeline">{day.items.map((item, index) => <div className="wf-timeline-item" key={item}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item}</h3><p>Time and venue to be announced</p></div><b>—</b></div>)}</div><Link className="wf-text-button" href="/hackathon">Explore Grand Hackathon ↗</Link></div></section>;
}
