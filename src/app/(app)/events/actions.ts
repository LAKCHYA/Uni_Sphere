"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function createEvent(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const date = formData.get("date") as string;
  const location = formData.get("location") as string;

  if (!title || !description || !date || !location) {
    throw new Error("All fields are required");
  }

  await prisma.event.create({
    data: {
      title,
      description,
      date: new Date(date),
      location,
      creatorId: session.user.id,
    },
  });

  revalidatePath("/events");
}

export async function toggleRsvp(eventId: string, status: "GOING" | "INTERESTED") {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const existingRsvp = await prisma.eventRSVP.findUnique({
    where: {
      eventId_userId: {
        eventId,
        userId: session.user.id,
      },
    },
  });

  if (existingRsvp) {
    if (existingRsvp.status === status) {
      await prisma.eventRSVP.delete({
        where: { id: existingRsvp.id },
      });
    } else {
      await prisma.eventRSVP.update({
        where: { id: existingRsvp.id },
        data: { status },
      });
    }
  } else {
    await prisma.eventRSVP.create({
      data: {
        eventId,
        userId: session.user.id,
        status,
      },
    });
  }

  revalidatePath("/events");
}
