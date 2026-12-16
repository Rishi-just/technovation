import { Metadata } from "next";
import { WireframeShell, Eyebrow } from "../components/wireframe-shell";
import RegistrationWizard from "./registration-wizard";

export const metadata: Metadata = { title: "Register · TECHNOVATION 2026" };

export default function RegisterPage({ searchParams }: { searchParams: { event?: string } }) {
  return <WireframeShell><main className="wf-content wf-register-page"><section className="wf-page-intro"><Eyebrow>YOUR PLACE IN THE ORBIT</Eyebrow><h1>Register</h1><p>Start with your details, choose your events, then review the payment step.</p></section><RegistrationWizard initialEvent={searchParams.event ?? ""} /></main></WireframeShell>;
}
