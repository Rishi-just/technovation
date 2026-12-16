import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TECHNOVATION — Beyond the Ordinary",
  description: "An interplanetary journey through innovation, technology and creativity.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}