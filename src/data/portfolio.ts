export const projectPresentation: Record<
  string,
  { image?: string; summary: string; kind: string; focus: string }
> = {
  "swan-ecom": {
    image: "swan-live.webp",
    summary:
      "A storefront that brings product discovery, a responsive catalog, and shopping cart flows together.",
    kind: "Independent project",
    focus: "E-commerce development",
  },
  "rhodeskin-clone": {
    image: "rhode-live.webp",
    summary:
      "A frontend recreation exploring product storytelling, a shopping bag drawer, and responsive interactions.",
    kind: "Personal recreation · Unaffiliated",
    focus: "Storefront & frontend",
  },
  "forma-studio": {
    image: "forma-live.webp",
    summary:
      "A creative studio website built around expressive typography, project galleries, and considered motion.",
    kind: "Independent project",
    focus: "Website development",
  },
  "edge-iq": {
    image: "edgeiq-live.webp",
    summary:
      "An ongoing personal project exploring market data, news sentiment, and trading journals in one interface.",
    kind: "Personal project · In progress",
    focus: "Full-stack application",
  },
  "assemble-teams": {
    summary:
      "A collaboration platform with community content, membership payments, and real-time messaging.",
    kind: "Team work at Codelamda Technology",
    focus: "Community platform",
  },
  inbuildify: {
    summary:
      "A real estate CRM connecting lead management, property inventory, reporting, and scheduling.",
    kind: "Team work at Codelamda Technology",
    focus: "Business software",
  },
  foreclosed: {
    image: "foreclosed-live.webp",
    summary:
      "A PHP service website that explains surplus funds recovery and guides visitors from questions to direct contact.",
    kind: "Independent project",
    focus: "PHP business website",
  },
  sovereignlending: {
    summary:
      "A financial website with mortgage calculations, repayment breakdowns, and inquiry flows.",
    kind: "Independent project",
    focus: "Interactive website",
  },
  ecombackend: {
    summary:
      "A Node.js API supporting products, authentication, shopping carts, and orders, deployed with Docker.",
    kind: "Independent project",
    focus: "Backend development",
  },
};
export const services = [
  {
    slug: "nextjs-development",
    title: "Websites that do your business justice.",
    short: "Websites & frontends",
    description:
      "For businesses that need a clear, well-built presence online. I turn your content and designs into a responsive website that feels good to use.",
    deliverables: [
      "Business and portfolio websites",
      "Figma-to-React implementation",
      "Responsive layouts and accessible interactions",
      "Search-friendly page structure and deployment",
    ],
    fit: "Business websites, agency partnerships, and frontend builds.",
    tools: "React · Next.js · TypeScript",
  },
  {
    slug: "mern-development",
    title: "Your next product, built end to end.",
    short: "Web apps & dashboards",
    description:
      "For ideas that need more than a landing page. I build the interface and the systems behind it, from accounts and data to day-to-day workflows.",
    deliverables: [
      "Custom dashboards and internal tools",
      "Authentication and user permissions",
      "APIs, database integration, and real-time features",
      "Testing, deployment, and a documented handover",
    ],
    fit: "Early products, business tools, and existing applications that need a developer.",
    tools: "Next.js · Node.js · MongoDB · PostgreSQL",
  },
  {
    slug: "ecommerce-development",
    title: "Make the path to purchase feel simple.",
    short: "E-commerce experiences",
    description:
      "For brands that need a custom shopping experience. I connect product discovery, cart interactions, and the backend your storefront needs.",
    deliverables: [
      "Custom product and collection pages",
      "Product variants, filters, and cart flows",
      "Payment and backend integrations",
      "Responsive storefront implementation",
    ],
    fit: "Custom storefronts and improvements to existing shopping experiences.",
    tools: "React · Next.js · Node.js · Stripe",
  },
];
