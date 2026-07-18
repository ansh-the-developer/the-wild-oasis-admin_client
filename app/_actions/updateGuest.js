"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { updateGuest as updateGuestDb } from "@/app/_lib/data-service";

export async function updateGuest(formData) {
  const id = formData.get("id");
  const nationalID = formData.get("nationalID") || null;
  const nationalityRaw = formData.get("nationality") || "";

  // SelectCountry encodes value as "Name%flagUrl".
  const [nationality, countryFlag] = String(nationalityRaw).split("%");

  if (!id) {
    throw new Error("Missing guest id");
  }

  const updated = {
    ...(nationalID ? { nationalID } : {}),
    ...(nationality ? { nationality } : {}),
    ...(countryFlag ? { countryFlag } : {}),
  };

  await updateGuestDb(id, updated);

  revalidatePath("/account/profile");
  revalidatePath("/account");
  redirect("/account/profile");
}
