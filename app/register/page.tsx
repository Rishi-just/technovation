import { Metadata } from "next";
import Link from "next/link";
import { WireframeShell, Eyebrow } from "../components/wireframe-shell";

const REGISTRATION_URL = "https://docs.google.com/forms/d/e/1FAIpQLSei1FdEDtHm3D1pI7NWT1mhGGAXCu6kqyjizEc1Nxt9FpYwWQ/viewform";

export const metadata: Metadata = { title: "Register · TECHNOVATION 2027" };

export default function RegisterPage() {
  return <WireframeShell><main className="wf-content wf-register-page"><section className="wf-page-intro"><Eyebrow>REGISTRATION</Eyebrow><h1>Register</h1><p>Complete your registration through the official Google Form.</p></section><div className="wf-auth-notice"><a className="wf-primary-button" href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">Open Registration Form <span>↗</span></a><span>You will be redirected to the official registration form.</span></div></main></WireframeShell>;
}
