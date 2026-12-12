import { NextResponse } from "next/server";
import {
  readContactCategories,
  readContactSubmissions,
  saveContactSubmission,
  validateContactInput,
} from "@/lib/contact";

export async function GET() {
  const submissions = await readContactSubmissions();
  return NextResponse.json({ submissions });
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { status: "error", error: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  const data = (
    typeof payload === "object" && payload !== null ? payload : {}
  ) as Record<string, unknown>;

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  let categoryId = "";
  let projectId: string | null = null;
  if (typeof data.categoryId === "string" && data.categoryId.trim()) {
    categoryId = data.categoryId.trim();
  } else {
    const categories = await readContactCategories();
    categoryId =
      categories.find((category) => category.name === "Other")?.id ?? "";
  }
  if (typeof data.projectId === "string" && data.projectId.trim()) {
    projectId = data.projectId.trim();
  }

  const errors = await validateContactInput({
    name,
    email,
    message,
    categoryId,
    projectId,
  });

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ status: "error", errors }, { status: 400 });
  }

  await saveContactSubmission({ name, email, message, categoryId, projectId });

  return NextResponse.json({ status: "success" }, { status: 201 });
}
