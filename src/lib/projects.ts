import type { Project as ProjectRow } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export type ProjectFeature = {
  title: string;
  detail: string;
};

export type ProjectErrors = {
  slug?: string;
  title?: string;
  summary?: string;
  overview?: string;
};

export type ProjectInput = {
  slug: string;
  title: string;
  context: string;
  summary: string;
  overview: string;
  tech: string[];
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  context: string;
  summary: string;
  overview: string;
  features: ProjectFeature[];
  tech: string[];
  createdAt: string;
};

function toProject(row: ProjectRow): Project {
  const features = Array.isArray(row.features) ? row.features : [];
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    context: row.context,
    summary: row.summary,
    overview: row.overview,
    features: features as ProjectFeature[],
    tech: row.tech,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function readProjects(): Promise<Project[]> {
  const rows = await prisma.project.findMany({
    orderBy: { createdAt: "asc" },
  });
  return rows.map(toProject);
}

function isValidSlug(value: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function uniqueSlug(title: string): Promise<string> {
  const base = slugify(title) || "project";
  let slug = base;
  let counter = 2;
  while (await slugTaken(slug)) {
    slug = `${base}-${counter}`;
    counter += 1;
  }
  return slug;
}

export function validateProjectInput(input: ProjectInput): ProjectErrors {
  const errors: ProjectErrors = {};
  if (!input.slug) {
    errors.slug = "Slug can't be empty.";
  } else if (!isValidSlug(input.slug)) {
    errors.slug = "Slug must be lowercase letters, numbers, and dashes.";
  }
  if (!input.title) errors.title = "Title can't be empty.";
  if (!input.summary) errors.summary = "Summary can't be empty.";
  if (!input.overview) errors.overview = "Overview can't be empty.";
  return errors;
}

export async function slugTaken(
  slug: string,
  exceptId?: string
): Promise<boolean> {
  const count = await prisma.project.count({
    where: { slug, ...(exceptId ? { id: { not: exceptId } } : {}) },
  });
  return count > 0;
}

export async function saveProject(input: ProjectInput): Promise<Project> {
  const row = await prisma.project.create({
    data: {
      slug: input.slug,
      title: input.title,
      context: input.context,
      summary: input.summary,
      overview: input.overview,
      features: [],
      tech: input.tech,
    },
  });
  return toProject(row);
}

export async function updateProject(
  id: string,
  input: ProjectInput
): Promise<Project | null> {
  try {
    const row = await prisma.project.update({
      where: { id },
      data: {
        title: input.title,
        context: input.context,
        summary: input.summary,
        overview: input.overview,
        tech: input.tech,
      },
    });
    return toProject(row);
  } catch {
    return null;
  }
}

export async function deleteProject(id: string): Promise<boolean> {
  try {
    await prisma.project.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}
