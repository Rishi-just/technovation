import { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Eyebrow, WireframeShell } from "../../components/wireframe-shell";

const resources: Record<string, { title: string; eyebrow: string; intro: string; sections: { title: string; body: string }[] }> = {
  team: { title: "Festival team", eyebrow: "PEOPLE BEHIND THE FEST", intro: "Organizer and faculty contact details will be published here once confirmed.", sections: [{ title: "Faculty coordinators", body: "Event-specific coordinators are listed on each event detail page. General contact information is still to be announced." }, { title: "Student team", body: "The TECHNOVATION student organizing team will be introduced here." }] },
  accommodation: { title: "Accommodation & travel", eyebrow: "PLAN YOUR VISIT", intro: "Accommodation, travel directions and campus arrival details will be shared when confirmed.", sections: [{ title: "Accommodation", body: "Reservation options, availability and rates have not been provided yet." }, { title: "Getting to campus", body: "Campus directions and arrival guidance will be added before registration opens." }] },
  faq: {
    title: "Frequently asked questions",
    eyebrow: "NEED A QUICK ANSWER?",
    intro: "Find answers about TECHNOVATION 2027, event selection, registration and planning your visit.",
    sections: [
      { title: "When and where is TECHNOVATION 2027?", body: "The festival is scheduled for 7–9 January 2027 at Career Point University, Kota. Check each event for its exact venue and time." },
      { title: "How do I register?", body: "Select Register to open the official Google Form." },
      { title: "Do I need an account to browse events?", body: "No. You can explore planets, categories and event details without signing in." },
      { title: "How do I find an event?", body: "Browse the planets or use the Events page to search and filter by category." },
      { title: "Can I participate as a team?", body: "It depends on the event. Check its team size and eligibility details." },
      { title: "Who can participate?", body: "Eligibility varies by event. Each event profile lists the available requirements." },
      { title: "How much is the registration fee?", body: "Fees vary. Check the event profile for the individual or team fee." },
      { title: "Can I pay online here?", body: "The website does not collect payments. Follow the official organizer's instructions for fees." },
      { title: "Where can I find the schedule?", body: "Visit Schedule or check the date, time and venue on the event profile." },
      { title: "Are prizes available?", body: "Check the event's Prizes section for the announced awards." },
      { title: "Who can help with event questions?", body: "Contact the coordinator listed on the event profile when an email is available." },
      { title: "Is accommodation available?", body: "Accommodation options and rates have not yet been confirmed on the website." },
    ],
  },
  gallery: { title: "Gallery", eyebrow: "MOMENTS FROM THE FEST", intro: "TECHNOVATION photos and past-edition highlights will appear here when the organizers provide them.", sections: [{ title: "Past editions", body: "There are no confirmed gallery assets in the current materials yet." }] },
  login: { title: "Participant login", eyebrow: "PORTAL ACCESS", intro: "Participant login is not active yet. Portal access details will be shared by the organizers.", sections: [{ title: "Need to register?", body: "Registration details and the event selection flow are available on the registration page." }] },
};

export function generateStaticParams() { return Object.keys(resources).map(slug => ({ slug })); }
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> { return { title: `${resources[params.slug]?.title ?? "Information"} · TECHNOVATION 2027` }; }

export default function ResourcePage({ params }: { params: { slug: string } }) {
  if (params.slug === "login") redirect("/login");
  const resource = resources[params.slug];
  if (!resource) notFound();
  return <WireframeShell><main className="wf-content"><section className="wf-page-intro"><Eyebrow>{resource.eyebrow}</Eyebrow><h1>{resource.title}</h1><p>{resource.intro}</p></section><section className="wf-resource-list">{resource.sections.map((section, index) => <article key={section.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{section.title}</h2><p>{section.body}</p></div></article>)}</section><Link className="wf-primary-button" href={params.slug === "login" ? "/register" : "/events"}>{params.slug === "login" ? "Explore registration" : "Explore events"} <span>↗</span></Link></main></WireframeShell>;
}