import type { Event as EventRow } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export type EventErrors = {
  name?: string;
  eventLink?: string;
  myLink?: string;
  takeaway?: string;
};

export type EventInput = {
  name: string;
  eventLink: string;
  myLink: string;
  takeaway: string;
};

export type EventItem = {
  id: string;
  name: string;
  eventLink: string;
  myLink: string;
  takeaway: string;
  createdAt: string;
};

function toEventItem(row: EventRow): EventItem {
  return {
    id: row.id,
    name: row.name,
    eventLink: row.eventLink,
    myLink: row.myLink,
    takeaway: row.takeaway,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function readEvents(): Promise<EventItem[]> {
  const rows = await prisma.event.findMany({
    orderBy: { createdAt: "asc" },
  });
  return rows.map(toEventItem);
}

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateEventInput(input: EventInput): EventErrors {
  const errors: EventErrors = {};
  if (!input.name) errors.name = "Name can't be empty.";
  if (input.eventLink && !isValidUrl(input.eventLink)) {
    errors.eventLink = "Event link must be a valid URL (http:// or https://).";
  }
  if (input.myLink && !isValidUrl(input.myLink)) {
    errors.myLink = "My link must be a valid URL (http:// or https://).";
  }
  if (!input.takeaway) errors.takeaway = "My takeaway can't be empty.";
  return errors;
}

export async function saveEvent(input: EventInput): Promise<EventItem> {
  const row = await prisma.event.create({
    data: {
      name: input.name,
      eventLink: input.eventLink,
      myLink: input.myLink,
      takeaway: input.takeaway,
    },
  });
  return toEventItem(row);
}

export async function updateEvent(
  id: string,
  input: EventInput
): Promise<EventItem | null> {
  try {
    const row = await prisma.event.update({
      where: { id },
      data: {
        name: input.name,
        eventLink: input.eventLink,
        myLink: input.myLink,
        takeaway: input.takeaway,
      },
    });
    return toEventItem(row);
  } catch {
    return null;
  }
}

export async function deleteEvent(id: string): Promise<boolean> {
  try {
    await prisma.event.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}
