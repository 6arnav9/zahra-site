import type { Metadata } from "next";
import ContactPageClient from "../components/pages/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us | Al Zahra HR",
  description:
    "Get in touch with Al Zahra HR in Dubai, UAE. Contact us for workforce hiring or agency partnerships.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
