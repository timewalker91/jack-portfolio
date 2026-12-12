import { NextResponse } from "next/server";
import { readContactCategories } from "@/lib/contact";
import { readProjects } from "@/lib/projects";

export async function GET() {
  const [categories, projects] = await Promise.all([
    readContactCategories(),
    readProjects(),
  ]);
  return NextResponse.json({
    categories,
    projects: projects.map((project) => ({
      id: project.id,
      title: project.title,
    })),
  });
}
