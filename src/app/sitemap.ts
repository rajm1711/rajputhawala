import { MetadataRoute } from "next";
import { caseStudies } from "@/data/caseStudiesData";
import { projects } from "@/data/resumeData";
import { articles } from "@/data/articlesData";
import { longFormCaseStudies } from "@/data/longFormCaseStudiesData";

const SITE_URL = "https://rajputhawala.vercel.app";
const STATIC_LAST_MOD = new Date("2026-12-19");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: STATIC_LAST_MOD,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: STATIC_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: STATIC_LAST_MOD,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: STATIC_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/services/nextjs-development`,
      lastModified: STATIC_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/services/mern-development`,
      lastModified: STATIC_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/services/ecommerce-development`,
      lastModified: STATIC_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/case-studies`,
      lastModified: STATIC_LAST_MOD,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/articles`,
      lastModified: STATIC_LAST_MOD,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: STATIC_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/projects/${caseStudies.find((cs) => cs.id === project.id)?.slug || project.id}`,
    lastModified: STATIC_LAST_MOD,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const caseStudyRoutes: MetadataRoute.Sitemap = longFormCaseStudies.map(
    (cs) => ({
      url: `${SITE_URL}/case-studies/${cs.slug}`,
      lastModified: STATIC_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.85,
    }),
  );

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${SITE_URL}/articles/${article.slug}`,
    lastModified: STATIC_LAST_MOD,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...projectRoutes,
    ...caseStudyRoutes,
    ...articleRoutes,
  ];
}
