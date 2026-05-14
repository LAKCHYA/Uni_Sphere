"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function registerClub(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const name = formData.get("name") as string;
  const description = formData.get("description") as string;

  if (!name || !description) {
    throw new Error("Name and description are required");
  }

  const newClub = await prisma.club.create({
    data: {
      name,
      description,
      ownerId: session.user.id,
      members: {
        create: {
          userId: session.user.id,
          role: "OWNER"
        }
      }
    },
  });

  revalidatePath("/clubs");
  redirect(`/clubs/${newClub.id}`);
}

export async function toggleClubMembership(clubId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const existingMember = await prisma.clubMember.findUnique({
    where: {
      clubId_userId: {
        clubId,
        userId: session.user.id,
      },
    },
  });

  if (existingMember) {
    if (existingMember.role === "OWNER") {
      throw new Error("Owner cannot leave the club");
    }
    await prisma.clubMember.delete({
      where: { id: existingMember.id },
    });
  } else {
    await prisma.clubMember.create({
      data: {
        clubId,
        userId: session.user.id,
      },
    });
  }

  revalidatePath(`/clubs/${clubId}`);
  revalidatePath("/clubs");
}

export async function createBroadcast(formData: FormData, clubId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  // Verify user is OWNER
  const membership = await prisma.clubMember.findUnique({
    where: {
      clubId_userId: {
        clubId,
        userId: session.user.id,
      },
    },
  });

  if (!membership || membership.role !== "OWNER") {
    throw new Error("Only club owners can broadcast");
  }

  const content = formData.get("content") as string;
  if (!content || content.trim().length === 0) {
    throw new Error("Content is required");
  }

  await prisma.clubBroadcast.create({
    data: {
      content: content.trim(),
      clubId,
      authorId: session.user.id,
    },
  });

  revalidatePath(`/clubs/${clubId}`);
}
