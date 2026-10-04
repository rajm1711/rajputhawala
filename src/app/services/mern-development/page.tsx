import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
export const metadata: Metadata = {
  title: "Full-Stack Web Application Development | Raj Puthawala",
  description:
    "Custom dashboards, business tools, APIs, and web applications built with React, Next.js, and Node.js.",
  alternates: { canonical: "/services/mern-development" },
};
export default function Page() {
  return <ServicePage slug="mern-development" />;
}
