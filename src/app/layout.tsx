import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/i18n/LanguageContext";

export const metadata: Metadata = {
  title: "Ryan Oliveira — Full Stack Developer",
  description:
    "Full Stack Developer (Node.js | TypeScript) in Fortaleza, Brazil. Production TMS, SEFAZ tax integrations and backend architecture with NestJS, React and PostgreSQL.",
  openGraph: {
    title: "Ryan Oliveira — Full Stack Developer",
    description: "Node.js · TypeScript · NestJS · React · PostgreSQL. Building systems that perform under real-world load.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryan Oliveira — Full Stack Developer",
    description: "Node.js · TypeScript · NestJS · React · PostgreSQL. Building systems that perform under real-world load.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
