"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function upsertSiteContent(key: string, value: string) {
  try {
    await prisma.siteContent.upsert({
      where: { key },
      update: { value },
      create: { key, value }
    });
    revalidatePath("/admin/cms");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to update content" };
  }
}
