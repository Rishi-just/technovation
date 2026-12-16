import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow, WireframeShell } from "../../components/wireframe-shell";

const resources: Record<string, { title: string; eyebrow: string; intro: string; sections: { title: string; body: string }[] }> = {
  team: { title: "Festival team", eyebrow: "PEOPLE BEHIND THE FEST", intro: "Organizer and faculty contact details will be published here once confirmed.", sections: [{ title: "Faculty coordinators", body: "Event-specific coordinators are listed on each event detail page. General contact information is still to be announced." }, { title: "Student team", body: "The TECHNOVATION student organizing team will be introduced here." }] },
  accommodation: { title: "Accommodation & travel", eyebrow: "PLAN YOUR VISIT", intro: "Accommodation, travel directions and campus arrival details will be shared when confirmed.", sections: [{ title: "Accommodation", body: "Reservation options, availability and rates have not been provided yet." }, { title: "Getting to campus", body: "Campus directions and arrival guidance will be added before registration opens." }] },
  faq: { title: "Frequently asked questions", eyebrow: "NEED A QUICK ANSWER?", intro: "Event logistics are still being finalized. We’ll update these answers as details are confirmed.", sections: [{ title: "When and where is the festival?", body: "Dates, times and venue details have not been announced yet." }, { title: "How do I choose events?", body: "Browse the event directory by category, open an event detail page, then use its registration link to preselect that event." }, { title: "Can I pay or submit registration now?", body: "The payment portal is not connected. The registration page currently lets you review the wireframe flow; it does not submit participant data or accept payment." }, { title: "Where are team sizes and event rules?", body: "Team sizes, fees, rules and problem statements will be added after the organizers confirm them." }] },
  gallery: { title: "Gallery", eyebrow: "MOMENTS FROM THE FEST", intro: "TECHNOVATION photos and past-edition highlights will appear here when the organizers provide them.", sections: [{ title: "Past editions", body: "There are no confirmed gallery assets in the current materials yet." }] },
  login: { title: "Participant login", eyebrow: "PORTAL ACCESS", intro: "Participant login is not active yet. Portal access details will be shared by the organizers.", sections: [{ title: "Need to register?", body: "Registration details and the event selection flow are available on the registration page." }] },
};

export function generateStaticParams() { return Object.keys(resources).map(slug => ({ slug })); }
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> { return { title: `${resources[params.slug]?.title ?? "Information"} · TECHNOVATION 2026` }; }

export default function ResourcePage({ params }: { params: { slug: string } }) {
  const resource = resources[params.slug];
  if (!resource) notFound();
  return <WireframeShell><main className="wf-content"><section className="wf-page-intro"><Eyebrow>{resource.eyebrow}</Eyebrow><h1>{resource.title}</h1><p>{resource.intro}</p></section><section className="wf-resource-list">{resource.sections.map((section, index) => <article key={section.title}><span>0{index + 1}</span><div><h2>{section.title}</h2><p>{section.body}</p></div></article>)}</section><Link className="wf-primary-button" href={params.slug === "login" ? "/register" : "/events"}>{params.slug === "login" ? "Explore registration" : "Explore events"} <span>↗</span></Link></main></WireframeShell>;
}
