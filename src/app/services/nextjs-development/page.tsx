import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
export const metadata: Metadata = {
  title: "Freelance Next.js & Website Development | Raj Puthawala",
  description:
    "Responsive business websites and React frontends, built with Next.js and TypeScript. Work directly with Raj Puthawala.",
  alternates: { canonical: "/services/nextjs-development" },
};
export default function Page() {
  return <ServicePage slug="nextjs-development" />;
}
