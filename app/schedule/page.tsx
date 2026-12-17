import { Metadata } from "next";
import { WireframeShell, Eyebrow } from "../components/wireframe-shell";
import ScheduleDays from "./schedule-days";

export const metadata: Metadata = { title: "Schedule · TECHNOVATION 2027" };

export default function SchedulePage() {
  return <WireframeShell><main className="wf-content"><section className="wf-page-intro"><Eyebrow>THREE DAYS · ONE FESTIVAL</Eyebrow><h1>Schedule</h1><p>Explore the day-by-day program. Event times and venues will be added when confirmed.</p></section><ScheduleDays /></main></WireframeShell>;
}
