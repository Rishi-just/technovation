import { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Eyebrow, WireframeShell } from "../../components/wireframe-shell";

const resources: Record<string, { title: string; eyebrow: string; intro: string; sections: { title: string; body: string }[] }> = {
  team: { title: "Festival team", eyebrow: "PEOPLE BEHIND THE FEST", intro: "Organizer and faculty contact details will be published here once confirmed.", sections: [{ title: "Faculty coordinators", body: "Event-specific coordinators are listed on each event detail page. General contact information is still to be announced." }, { title: "Student team", body: "The TECHNOVATION student organizing team will be introduced here." }] },
  accommodation: { title: "Accommodation & travel", eyebrow: "PLAN YOUR VISIT", intro: "Accommodation, travel directions and campus arrival details will be shared when confirmed.", sections: [{ title: "Accommodation", body: "Reservation options, availability and rates have not been provided yet." }, { title: "Getting to campus", body: "Campus directions and arrival guidance will be added before registration opens." }] },
  faq: { title: "Frequently asked questions", eyebrow: "NEED A QUICK ANSWER?", intro: "Browse the planets and event details without an account. Registration needs a verified Firebase account.", sections: [{ title: "When and where is the festival?", body: "The current event plan lists 7–9 January 2027. Individual event times and venues appear on their event pages when provided." }, { title: "How do I choose events?", body: "Explore a planet by category, open an event detail page, then choose Sign in to register. The event is preselected in the registration form." }, { title: "How do I create an account?", body: "Create a Firebase email-and-password account and verify your email. Registration remains unavailable until the organizers connect Firebase configuration." }, { title: "Can I pay online?", body: "The site does not collect payment. Follow the official instructions from event organizers for any fee." }] },
  gallery: { title: "Gallery", eyebrow: "MOMENTS FROM THE FEST", intro: "TECHNOVATION photos and past-edition highlights will appear here when the organizers provide them.", sections: [{ title: "Past editions", body: "There are no confirmed gallery assets in the current materials yet." }] },
  login: { title: "Participant login", eyebrow: "PORTAL ACCESS", intro: "Participant login is not active yet. Portal access details will be shared by the organizers.", sections: [{ title: "Need to register?", body: "Registration details and the event selection flow are available on the registration page." }] },
};

export function generateStaticParams() { return Object.keys(resources).map(slug => ({ slug })); }
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> { return { title: `${resources[params.slug]?.title ?? "Information"} · TECHNOVATION 2027` }; }

export default function ResourcePage({ params }: { params: { slug: string } }) {
  if (params.slug === "login") redirect("/login");
  const resource = resources[params.slug];
  if (!resource) notFound();
  return <WireframeShell><main className="wf-content"><section className="wf-page-intro"><Eyebrow>{resource.eyebrow}</Eyebrow><h1>{resource.title}</h1><p>{resource.intro}</p></section><section className="wf-resource-list">{resource.sections.map((section, index) => <article key={section.title}><span>0{index + 1}</span><div><h2>{section.title}</h2><p>{section.body}</p></div></article>)}</section><Link className="wf-primary-button" href={params.slug === "login" ? "/register" : "/events"}>{params.slug === "login" ? "Explore registration" : "Explore events"} <span>↗</span></Link></main></WireframeShell>;
}
