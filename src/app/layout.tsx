import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollMotion from "@/components/ScrollMotion";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
const title = "Raj Puthawala | Freelance Web & Full-Stack Developer";
const description =
  "Freelance websites, e-commerce experiences, and full-stack web applications built by Raj Puthawala. Based in Surat, India, available for remote projects and developer roles.";
export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://rajputhawala.vercel.app"),
  authors: [{ name: "Raj Puthawala" }],
  creator: "Raj Puthawala",
  verification: { google: "I18Hmg_JsrJ-t_CLfzJBUNblYwSNCs6y8F19Kt-ekJ4" },
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Raj Puthawala",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Raj Puthawala — Freelance full-stack developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Raj Puthawala",
    jobTitle: "Freelance Full-Stack Developer",
    url: "https://rajputhawala.vercel.app",
    sameAs: [
      "https://github.com/rajm1711",
      "https://www.linkedin.com/in/raj-puthawala-6b4620147/",
    ],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Web Development",
    ],
  };
  return (
    <html lang="en">
      <body
        className={inter.variable + " " + outfit.variable + " " + mono.variable}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <ScrollMotion />
        <Footer />
      </body>
    </html>
  );
}
