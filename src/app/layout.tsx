import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.scss";
import Navbar from "../features/navbar/Navbar";
import DarkThemeProvider from "./DarkThemeProvider";
import Footer from "@/features/footer/Footer";
import { Toaster } from "react-hot-toast";
import { ExperienceContextProvider } from "@/context/experienceContext/ExperienceContext";
import "./layout.scss"


const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL ?? "https://alexandru-roventa.ro"),
  title: "Alexandru Roventa — Full Stack Developer",
  description:
    "Personal portfolio — Full Stack Developer with experience in Next.js, React, MongoDB and TypeScript.",
  icons: {
    icon: "/eu.png",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const dynamic = "force-dynamic";
export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/eu.png" sizes="any" />
        <link rel="preconnect" href="https://alexandru-roventa.s3.eu-central-1.amazonaws.com" />
        <link rel="preconnect" href="https://ti-user-certificates.s3.amazonaws.com" />
      </head>
      <body className={`${inter.variable} font-sans`}>
        <DarkThemeProvider>
          <main>
            <Navbar />
            <ExperienceContextProvider>
              <div className="main root">
                {children}
                {modal}
              </div>
            </ExperienceContextProvider>
            <Footer />
          </main>
        </DarkThemeProvider>
        <Toaster position="top-right" />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
