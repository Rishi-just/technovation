import { Metadata } from "next";
import { WireframeShell, Eyebrow } from "../components/wireframe-shell";
import SignInForm from "./sign-in-form";

export const metadata: Metadata = { title: "Participant sign in · TECHNOVATION 2027" };

export default function LoginPage({ searchParams }: { searchParams: { next?: string } }) {
  const nextPath = searchParams.next ?? "/register";
  return <WireframeShell><main className="wf-content wf-auth-page">
    <section className="wf-page-intro"><Eyebrow>PARTICIPANT PORTAL · FIREBASE</Eyebrow><h1>Welcome back.</h1><p>Sign in or create an account to register. You can explore planets and event details without signing in.</p></section>
    <SignInForm nextPath={nextPath} />
  </main></WireframeShell>;
}
