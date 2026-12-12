import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set.");
}
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

const categories = [
  { id: "a1b2c3d4-0000-4000-8000-000000000001", name: "Job opportunity" },
  { id: "a1b2c3d4-0000-4000-8000-000000000002", name: "Collaboration" },
  { id: "a1b2c3d4-0000-4000-8000-000000000003", name: "Question" },
  { id: "a1b2c3d4-0000-4000-8000-000000000004", name: "Other" },
];

const projects = [
  {
    id: "c1457259-d00a-4420-9dae-76722728d839",
    slug: "aide-commerce",
    title: "Aide-commerce",
    context: "Built with a team of 4 at AWS x A10 Hack 2026",
    summary:
      "Gives an AI shopping agent its own identity, checks every action it takes, and lets the user stop it mid-task; its next request is refused in about 0.7 seconds.",
    overview:
      "Aide-commerce was built with a team of 4 at AWS x A10 Hack 2026. It is a safety layer for AI shopping agents: the agent gets its own identity, every action it takes is checked, and the user stays in control at all times — so shopping automation stays accountable instead of running unchecked.",
    features: [
      {
        title: "Agent identity",
        detail:
          "The AI shopping agent gets its own identity, so its actions can be attributed to it and managed separately from the user's.",
      },
      {
        title: "Every action checked",
        detail:
          "Each action the agent takes is checked before it goes through, keeping the agent's behavior under review.",
      },
      {
        title: "Stop mid-task",
        detail:
          "The user can stop the agent mid-task; its next request is refused in about 0.7 seconds.",
      },
    ],
    tech: ["Python", "React", "AWS (Cognito, KMS, DynamoDB, Bedrock)"],
    createdAt: new Date("2026-11-15T08:00:00.000Z"),
  },
  {
    id: "cd993e3c-ba15-4773-8c48-3630fca18ee7",
    slug: "products-cli",
    title: "Product Inventory CLI",
    context: "",
    summary:
      "A Python command-line tool (products.py) with add, list, get, update and delete commands, saving product records to a JSON file.",
    overview:
      "Product Inventory CLI is a Python command-line tool (products.py) for managing product records from the terminal. It covers the full lifecycle of a record — add, list, get, update and delete — and saves everything to a JSON file, so data persists between runs without any database setup.",
    features: [
      { title: "add", detail: "Add a new product record to the inventory." },
      { title: "list", detail: "List all product records currently saved." },
      { title: "get", detail: "Look up a single product record." },
      { title: "update", detail: "Update an existing product record." },
      { title: "delete", detail: "Remove a product record from the inventory." },
      {
        title: "JSON storage",
        detail:
          "Product records are saved to a JSON file, so data persists between runs with no database to set up.",
      },
    ],
    tech: ["Python"],
    createdAt: new Date("2026-11-15T08:00:00.000Z"),
  },
];

const blogPosts = [
  {
    id: "ebab7e48-a394-427a-9e35-5a396d896954",
    title: "From Crypto Markets to Edge AI Wearables",
    content:
      'My path into tech ran through crypto. Seven years across MEXC Global, OKX Ventures, Mindfulness Capital and FutureMoney taught me how new platforms find product-market fit, how incentives shape user behavior, and how fast "emerging" becomes "everyday".\n\nNow, as a STEM MBA candidate at the Leavey School of Business, Santa Clara University, I\'m applying that lens to edge AI wearables. The crypto thesis was simple: remove the middleman. The edge AI thesis rhymes: move intelligence off the cloud and onto the device.\n\nOn-device inference means lower latency, better privacy, and no connectivity tax — exactly what wearables need to become genuinely useful instead of notification relays. Walking around Silicon Valley, it feels like the early days of crypto: infrastructure quietly getting good while everyone waits for the interface that makes it mainstream.\n\nI believe the teams that win will pair hardware discipline with business-model creativity — the same pairing that separated durable crypto companies from the ones that faded.',
    createdAt: new Date("2026-11-15T07:14:39.913Z"),
  },
  {
    id: "64b8b595-4f82-4128-9889-c0944d954a14",
    title: "Multimodal Memory: What Companion Devices Should Remember",
    content:
      "Everyone is building AI companions. Very few are building AI companions that remember. Memory — across voice, vision, and text — is what turns a chatbot into a companion.\n\nAt the AWS x A10 Hack 2026, my team of four built Aide-commerce: an AI shopping agent with its own identity, every action checked, and a kill switch that refuses the agent's next request in about 0.7 seconds. Building it convinced me that trust and control matter more than raw model quality — especially for devices that share your daily life.\n\nMultimodal memory and companion devices raise the stakes, because they see and hear everything. The questions I keep coming back to: What should be remembered? Who is allowed to replay a memory? How does a user stop the device mid-task, and how fast does it comply?\n\nMy answer, borrowed from years in crypto investment and business development: design for accountability first. Identity, auditability, and an instant off switch aren't compliance checkboxes — they are the product.",
    createdAt: new Date("2026-11-15T06:54:39.913Z"),
  },
  {
    id: "6b92598d-95ce-495e-b366-4fe66e056356",
    title: "How to do edge AI",
    content: "I'll teach you how to build edge AI.",
    createdAt: new Date("2026-11-15T07:49:29.504Z"),
  },
  {
    id: "27d2455d-8a8c-4fb5-927b-8e39eb130fb9",
    title: "How to build edge AI",
    content: "Model, Battery and system.",
    createdAt: new Date("2026-11-15T07:53:33.757Z"),
  },
];

const events = [
  {
    id: "b2c3d4e5-0000-4000-8000-000000000001",
    name: "Silicon Valley AI Infrastructure Meetup",
    eventLink: "https://example.com/events/sv-ai-infrastructure-meetup",
    myLink: "",
    takeaway:
      "Sample event: great panel on serving small models at the edge, and a demo of on-device vector search.",
    createdAt: new Date("2026-11-20T18:30:00.000Z"),
  },
  {
    id: "b2c3d4e5-0000-4000-8000-000000000002",
    name: "Edge AI Workshop 2026",
    eventLink: "https://example.com/events/edge-ai-workshop-2026",
    myLink: "https://example.com/recaps/edge-ai-workshop-2026",
    takeaway:
      "Sample event: hands-on session quantizing models for wearables; traded accuracy for latency and battery life.",
    createdAt: new Date("2026-12-01T18:30:00.000Z"),
  },
];

const messages = [
  {
    id: "c3d4e5f6-0000-4000-8000-000000000001",
    name: "Dana Reyes",
    email: "dana.reyes@example.com",
    message:
      "Hi Jack, our team is hiring an AI product analyst. Are you open to chatting about roles after graduation?",
    categoryName: "Job opportunity",
    projectSlug: null,
    submittedAt: new Date("2026-12-05T15:12:00.000Z"),
  },
  {
    id: "c3d4e5f6-0000-4000-8000-000000000002",
    name: "Priya Natarajan",
    email: "priya.natarajan@example.com",
    message:
      "Loved the Aide-commerce safety layer. Interested in collaborating on an edge AI hackathon entry next quarter?",
    categoryName: "Collaboration",
    projectSlug: "aide-commerce",
    submittedAt: new Date("2026-12-07T09:45:00.000Z"),
  },
  {
    id: "c3d4e5f6-0000-4000-8000-000000000003",
    name: "Sam Whitfield",
    email: "sam.whitfield@example.com",
    message:
      "What did you use to give the shopping agent its own identity — Cognito or something custom?",
    categoryName: "Question",
    projectSlug: null,
    submittedAt: new Date("2026-12-09T21:03:00.000Z"),
  },
  {
    id: "c3d4e5f6-0000-4000-8000-000000000004",
    name: "Alex Chen",
    email: "alex.chen@example.com",
    message: "Hello from a fellow SCU Bronco! Your portfolio came up in class.",
    categoryName: "Other",
    projectSlug: null,
    submittedAt: new Date("2026-12-10T17:30:00.000Z"),
  },
];

async function main() {
  for (const { id, name } of categories) {
    await prisma.category.upsert({
      where: { name },
      create: { id, name },
      update: { id },
    });
  }

  const categoriesByName = new Map(
    (await prisma.category.findMany()).map((c) => [c.name, c.id]),
  );
  if (categoriesByName.size !== categories.length) {
    throw new Error("Categories did not seed correctly.");
  }

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      create: project,
      update: project,
    });
  }

  for (const post of blogPosts) {
    await prisma.blogPost.upsert({
      where: { id: post.id },
      create: post,
      update: post,
    });
  }

  for (const event of events) {
    await prisma.event.upsert({
      where: { id: event.id },
      create: event,
      update: event,
    });
  }

  for (const message of messages) {
    const categoryId = categoriesByName.get(message.categoryName);
    if (!categoryId) {
      throw new Error(`Unknown category: ${message.categoryName}`);
    }
    const project = message.projectSlug
      ? await prisma.project.findUnique({ where: { slug: message.projectSlug } })
      : null;
    const { categoryName: _c, projectSlug: _p, ...data } = message;
    await prisma.contactMessage.upsert({
      where: { id: message.id },
      create: { ...data, categoryId, projectId: project?.id ?? null },
      update: { ...data, categoryId, projectId: project?.id ?? null },
    });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
