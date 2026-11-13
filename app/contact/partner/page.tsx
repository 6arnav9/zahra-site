import { redirect } from "next/navigation";

export default function ContactPartnerPage() {
  redirect("/contact?tab=agency");
}
