"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function toggleServiceStatus(serviceId: string, currentStatus: boolean) {
  try {
    await prisma.service.update({
      where: { id: serviceId },
      data: { isActive: !currentStatus }
    });
    revalidatePath("/admin/services");
    revalidatePath("/"); // Update customer portal
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to toggle status" };
  }
}

export async function upsertService(formData: FormData) {
  const id = formData.get("id") as string | null;
  const name = formData.get("name") as string;
  const category = formData.get("category") as string;
  const price = parseFloat(formData.get("price") as string);
  const description = formData.get("description") as string;
  const imageUrl = formData.get("imageUrl") as string | null;

  try {
    if (id) {
      await prisma.service.update({
        where: { id },
        data: { name, category, price, description, imageUrl }
      });
    } else {
      await prisma.service.create({
        data: { name, category, price, description, imageUrl, isActive: true }
      });
    }
    revalidatePath("/admin/services");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to save service" };
  }
}
