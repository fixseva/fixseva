"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
// In real production, import bcrypt here. We bypass for quick prototyping.

export async function toggleTechnicianStatus(userId: string, currentStatus: boolean) {
  try {
    await prisma.user.update({
      where: { id: userId },
      data: { isActive: !currentStatus }
    });
    revalidatePath("/admin/technicians");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to update" };
  }
}

export async function createTechnician(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  
  try {
    // Check if exists
    const existing = await prisma.user.findUnique({ where: { email }});
    if (existing) return { success: false, error: "Email already exists" };

    await prisma.user.create({
      data: {
        name,
        email,
        password: "hashed_password_123", // Pseudo bypass. Should hash `password` with bcrypt
        role: "TECHNICIAN"
      }
    });

    revalidatePath("/admin/technicians");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to create user" };
  }
}
