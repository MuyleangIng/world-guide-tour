import { redirect } from "next/navigation";

export default function NewCountryPage() {
  redirect("/admin/countries");
}
