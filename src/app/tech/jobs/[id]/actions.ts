"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { writeFile } from "fs/promises";
import path from "path";

export async function advanceJobStatus(bookingId: string, newStatus: string) {
  try {
    await prisma.booking.update({
      where: { id: bookingId },
      data: { status: newStatus }
    });
    revalidatePath(`/tech/jobs/${bookingId}`);
    revalidatePath("/tech/jobs");
    revalidatePath("/admin/bookings");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to update status" };
  }
}

export async function markJobPaid(bookingId: string) {
  try {
    await prisma.booking.update({
      where: { id: bookingId },
      data: { paymentStatus: "Paid" }
    });
    revalidatePath(`/tech/jobs/${bookingId}`);
    revalidatePath("/admin/bookings");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to mark as paid" };
  }
}

export async function getUpiId() {
  const upi = await prisma.siteContent.findUnique({ where: { key: "upi_id" }});
  return upi?.value || "8227834030@ybl";
}

export async function completeJobWithImages(bookingId: string, formData: FormData) {
  try {
    const beforeFiles = formData.getAll("beforeService") as File[];
    const afterFiles = formData.getAll("afterService") as File[];
    
    if (beforeFiles.length === 0 || afterFiles.length === 0) {
      return { success: false, error: "At least 1 before and 1 after image is required." };
    }

    const saveFiles = async (files: File[]) => {
      const urls = [];
      for (const file of files) {
        if (!file.name) continue;
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const filename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '')}`;
        const filepath = path.join(process.cwd(), "public", "uploads", filename);
        await writeFile(filepath, buffer);
        urls.push(`/uploads/${filename}`);
      }
      return urls;
    };

    const beforeUrls = await saveFiles(beforeFiles);
    const afterUrls = await saveFiles(afterFiles);

    await prisma.booking.update({
      where: { id: bookingId },
      data: { 
        status: "Completed",
        beforeImage: JSON.stringify(beforeUrls),
        afterImage: JSON.stringify(afterUrls)
      }
    });

    revalidatePath(`/tech/jobs/${bookingId}`);
    revalidatePath("/admin/bookings");
    return { success: true };
  } catch (error: any) {
    console.error("Upload error:", error);
    return { success: false, error: "Failed to upload images and complete job." };
  }
}
