import { redirect } from "next/navigation";

export default function ContactHirePage() {
  redirect("/contact?tab=client");
}
