import type {
  ContactMessage as ContactMessageRow,
} from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export type ContactErrors = {
  name?: string;
  email?: string;
  message?: string;
  categoryId?: string;
  projectId?: string;
};

export type ContactInput = {
  name: string;
  email: string;
  message: string;
  categoryId: string;
  projectId?: string | null;
};

export type ContactCategoryInfo = {
  id: string;
  name: string;
};

export type ContactProjectInfo = {
  id: string;
  slug: string;
  title: string;
};

export type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  message: string;
  submittedAt: string;
  category: ContactCategoryInfo;
  project: ContactProjectInfo | null;
};

const messageInclude = {
  category: true,
  project: true,
} as const;

type ContactMessageRowWithRelations = ContactMessageRow & {
  category: ContactCategoryInfo;
  project: ContactProjectInfo | null;
};

function toContactSubmission(
  row: ContactMessageRowWithRelations
): ContactSubmission {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    message: row.message,
    submittedAt: row.submittedAt.toISOString(),
    category: { id: row.category.id, name: row.category.name },
    project: row.project
      ? {
          id: row.project.id,
          slug: row.project.slug,
          title: row.project.title,
        }
      : null,
  };
}

function validateEmail(email: string): string | undefined {
  if (!email) return "Email can't be empty.";
  if (email.split("@").length !== 2) {
    return "Email must contain exactly one @.";
  }
  if (/\s/.test(email)) return "Email can't contain spaces.";
  const [local, domain] = email.split("@");
  if (!local) return "Email must have text before the @.";
  if (!domain.includes(".")) return "Email domain must contain a dot.";
  if (domain.split(".").some((part) => part === "")) {
    return "Email domain can't have empty parts between dots.";
  }
  return undefined;
}

export async function validateContactInput(
  input: ContactInput
): Promise<ContactErrors> {
  const errors: ContactErrors = {};
  if (!input.name) errors.name = "Name can't be empty.";
  const emailError = validateEmail(input.email);
  if (emailError) errors.email = emailError;
  if (!input.message) errors.message = "Message can't be empty.";

  const category = input.categoryId
    ? await prisma.category.findUnique({ where: { id: input.categoryId } })
    : null;
  if (!category) errors.categoryId = "Please pick a valid category.";

  if (input.projectId) {
    const project = await prisma.project.findUnique({
      where: { id: input.projectId },
    });
    if (!project) errors.projectId = "Selected project doesn't exist.";
  }

  return errors;
}

export async function readContactCategories(): Promise<
  ContactCategoryInfo[]
> {
  const rows = await prisma.category.findMany({ orderBy: { name: "asc" } });
  return rows.map((row) => ({ id: row.id, name: row.name }));
}

export async function readContactSubmissions(): Promise<ContactSubmission[]> {
  const rows = await prisma.contactMessage.findMany({
    include: messageInclude,
    orderBy: { submittedAt: "asc" },
  });
  return rows.map(toContactSubmission);
}

export async function getContactSubmission(
  id: string
): Promise<ContactSubmission | null> {
  const row = await prisma.contactMessage.findUnique({
    where: { id },
    include: messageInclude,
  });
  return row ? toContactSubmission(row) : null;
}

export async function saveContactSubmission(
  input: ContactInput
): Promise<ContactSubmission> {
  const row = await prisma.contactMessage.create({
    data: {
      name: input.name,
      email: input.email,
      message: input.message,
      categoryId: input.categoryId,
      projectId: input.projectId || null,
    },
    include: messageInclude,
  });
  return toContactSubmission(row);
}

export async function updateContactSubmission(
  id: string,
  input: ContactInput
): Promise<ContactSubmission | null> {
  try {
    const row = await prisma.contactMessage.update({
      where: { id },
      data: {
        name: input.name,
        email: input.email,
        message: input.message,
        categoryId: input.categoryId,
        projectId: input.projectId || null,
      },
      include: messageInclude,
    });
    return toContactSubmission(row);
  } catch {
    return null;
  }
}

export async function deleteContactSubmission(id: string): Promise<boolean> {
  try {
    await prisma.contactMessage.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}
