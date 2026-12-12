import type { BlogPost as BlogPostRow } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export type BlogErrors = {
  title?: string;
  content?: string;
};

export type BlogInput = {
  title: string;
  content: string;
};

export type BlogPost = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
};

function toBlogPost(row: BlogPostRow): BlogPost {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function readBlogPosts(): Promise<BlogPost[]> {
  const rows = await prisma.blogPost.findMany({
    orderBy: { createdAt: "asc" },
  });
  return rows.map(toBlogPost);
}

export function validateBlogInput(input: BlogInput): BlogErrors {
  const errors: BlogErrors = {};
  if (!input.title) errors.title = "Title can't be empty.";
  if (!input.content) errors.content = "Content can't be empty.";
  return errors;
}

export async function saveBlogPost(input: BlogInput): Promise<BlogPost> {
  const row = await prisma.blogPost.create({
    data: {
      title: input.title,
      content: input.content,
    },
  });
  return toBlogPost(row);
}

export async function updateBlogPost(
  id: string,
  input: BlogInput
): Promise<BlogPost | null> {
  try {
    const row = await prisma.blogPost.update({
      where: { id },
      data: {
        title: input.title,
        content: input.content,
      },
    });
    return toBlogPost(row);
  } catch {
    return null;
  }
}

export async function deleteBlogPost(id: string): Promise<boolean> {
  try {
    await prisma.blogPost.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}
