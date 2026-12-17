import { Metadata } from "next";
import { WireframeShell, Eyebrow } from "../components/wireframe-shell";
import RegistrationGate from "./registration-gate";

export const metadata: Metadata = { title: "Register · TECHNOVATION 2027" };

export default function RegisterPage({ searchParams }: { searchParams: { event?: string } }) {
  return <WireframeShell><main className="wf-content wf-register-page"><section className="wf-page-intro"><Eyebrow>YOUR PLACE IN THE ORBIT · SIGNED-IN PARTICIPANTS</Eyebrow><h1>Register</h1><p>Your registration is saved securely after you sign in and review your event choices.</p></section><RegistrationGate initialEvent={searchParams.event ?? ""} /></main></WireframeShell>;
}
