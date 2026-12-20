import { MetadataRoute } from "next";
import { getGithubProjects } from "@/_lib/github/getGithubProjects";
import { getCertificates } from "@/_lib/certificates/getCertificates";

const BASE_URL = process.env.NEXTAUTH_URL ?? "https://alexandru-roventa.ro";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/projects`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/skills`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/certificates`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/experience`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/cv`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/contact`, changeFrequency: "yearly", priority: 0.5 },
  ];

  const [projects, certificates] = await Promise.all([
    getGithubProjects().catch(() => []),
    getCertificates({ documentsPerPage: 100 }).catch(() => ({ data: [] })),
  ]);

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    lastModified: project.updatedAt ? new Date(project.updatedAt) : undefined,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const certificateRoutes: MetadataRoute.Sitemap = certificates.data.map((certificate) => ({
    url: `${BASE_URL}/certificates/${certificate.slug}`,
    lastModified: certificate.date ? new Date(certificate.date) : undefined,
    changeFrequency: "yearly",
    priority: 0.4,
  }));

  return [...staticRoutes, ...projectRoutes, ...certificateRoutes];
}
