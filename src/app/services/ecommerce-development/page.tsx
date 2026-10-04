import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
export const metadata: Metadata = {
  title: "Custom E-Commerce Development | Raj Puthawala",
  description:
    "Custom storefronts, product pages, shopping cart flows, and payment integrations for your e-commerce project.",
  alternates: { canonical: "/services/ecommerce-development" },
};
export default function Page() {
  return <ServicePage slug="ecommerce-development" />;
}
