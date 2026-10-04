import type { Metadata } from "next";
import Contact from "@/components/Contact";
export const metadata: Metadata = {
  title: "Let’s Talk | Raj Puthawala",
  description:
    "Discuss a freelance website, e-commerce project, web application, or developer opportunity with Raj Puthawala.",
  alternates: { canonical: "/contact" },
};
export default function ContactPage() {
  return <Contact />;
}
