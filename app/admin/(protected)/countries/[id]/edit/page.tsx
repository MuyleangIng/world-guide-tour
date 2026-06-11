import { redirect } from "next/navigation";

export default async function EditCountryPage() {
  redirect("/admin/countries");
}
