"use server";

import {
  readContactCategories,
  saveContactSubmission,
  validateContactInput,
} from "@/lib/contact";
import type { ContactFormState } from "./form-state";

export async function submitContact(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const categories = await readContactCategories();
  const categoryId =
    categories.find((category) => category.name === "Other")?.id ?? "";

  const errors = await validateContactInput({
    name,
    email,
    message,
    categoryId,
    projectId: null,
  });

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors };
  }

  await saveContactSubmission({ name, email, message, categoryId, projectId: null });

  return { status: "success", errors: {} };
}
