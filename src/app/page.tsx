import type { Metadata } from "next";
import HomePage from "@/features/home/HomePage";

export const metadata: Metadata = {
  title: "Alexandru Roventa — Full Stack Developer",
  description:
    "Personal portfolio — Full Stack Developer with experience in Next.js, React, MongoDB and TypeScript.",
  openGraph: {
    title: "Alexandru Roventa — Full Stack Developer",
    description:
      "Personal portfolio — Full Stack Developer with experience in Next.js, React, MongoDB and TypeScript.",
    url: "https://alexandru-roventa.ro",
    siteName: "Alexandru Roventa",
    locale: "en_US",
    type: "website",
  },
};

export default function Home() {
  return <HomePage />;
}
