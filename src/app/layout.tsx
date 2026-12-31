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

const SITE_URL = "https://rajputhawala.vercel.app";
const defaultTitle = "Raj Puthawala | Freelance Web & Full-Stack Developer";
const description =
  "Freelance Next.js & full-stack developer in Surat, India. Building fast websites, custom e-commerce storefronts, and web apps for clients worldwide.";

export const metadata: Metadata = {
  title: {
    default: defaultTitle,
    template: "%s | Raj Puthawala",
  },
  description,
  metadataBase: new URL(SITE_URL),
  authors: [{ name: "Raj Puthawala", url: SITE_URL }],
  creator: "Raj Puthawala",
  keywords: [
    "Freelance Web Developer",
    "Freelance Next.js Developer",
    "Freelance Full-Stack Developer India",
    "React Developer Surat",
    "MERN Stack Developer",
    "Custom E-commerce Developer",
    "TypeScript Developer",
    "Tailwind CSS",
    "shadcn/ui",
  ],
  verification: { google: "I18Hmg_JsrJ-t_CLfzJBUNblYwSNCs6y8F19Kt-ekJ4" },
  alternates: { canonical: "/" },
  openGraph: {
    title: defaultTitle,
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
        alt: "Raj Puthawala — Freelance web & full-stack developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Raj Puthawala — Freelance Web & Full-Stack Developer",
        description,
        inLanguage: "en-US",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Raj Puthawala",
        jobTitle: "Freelance Full-Stack & Next.js Developer",
        url: SITE_URL,
        image: `${SITE_URL}/images/raj-puthawala.jpg`,
        email: "mailto:rmputhawala@gmail.com",
        telephone: "+91-9376110969",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Surat",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        sameAs: [
          "https://github.com/rajm1711",
          "https://www.linkedin.com/in/raj-puthawala-6b4620147/",
          "https://himalayas.app/@rajputhawala",
        ],
        knowsAbout: [
          "React",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Node.js",
          "Express.js",
          "MongoDB",
          "PostgreSQL",
          "Tailwind CSS",
          "E-commerce Development",
          "Full-Stack Web Development",
          "WebSockets",
          "Stripe Integration",
          "Docker",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: "Raj Puthawala — Freelance Web Development",
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        logo: `${SITE_URL}/icon.svg`,
        priceRange: "$$",
        description,
        provider: { "@id": `${SITE_URL}/#person` },
        email: "rmputhawala@gmail.com",
        telephone: "+91-9376110969",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Surat",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        areaServed: [
          "India",
          "United States",
          "United Kingdom",
          "United Arab Emirates",
          "Australia",
          "Worldwide",
        ],
        serviceType: [
          "Websites & Landing Pages",
          "Website Redesign & Modernisation",
          "E-commerce Development",
          "Custom Web Applications & Dashboards",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Freelance Web Development Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Websites & Landing Pages",
                url: `${SITE_URL}/services/nextjs-development`,
                description:
                  "Responsive business websites, portfolio sites, and conversion-focused landing pages built with Next.js and React.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Website Redesign & Modernisation",
                url: `${SITE_URL}/services/nextjs-development`,
                description:
                  "UI/UX upgrades, responsiveness improvements, Core Web Vitals optimization, and frontend modernisation.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "E-commerce Development",
                url: `${SITE_URL}/services/ecommerce-development`,
                description:
                  "Custom storefronts, product and collection pages, cart flows, and Stripe/backend API integrations.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Custom Web Applications & Dashboards",
                url: `${SITE_URL}/services/mern-development`,
                description:
                  "Full-stack SaaS interfaces, business dashboards, CRM tools, authentication/RBAC, and API development.",
              },
            },
          ],
        },
      },
    ],
  };

  return (
    <html lang="en">
      <body
        className={inter.variable + " " + outfit.variable + " " + mono.variable}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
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
