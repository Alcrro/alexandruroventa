export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import ContactForm from "@/features/contact/ContactForm";
import ContactModal from "@/features/contact/ContactModal";

export const metadata: Metadata = {
  title: "Alexandru Roventa — Contact",
  description: "Get in touch with Alexandru Roventa — Full Stack Developer.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactMePage() {
  return (
    <ContactModal>
      <ContactForm />
    </ContactModal>
  );
}
