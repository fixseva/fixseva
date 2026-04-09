"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateBookingStatus(bookingId: string, status: string, paymentStatus: string) {
  try {
    await prisma.booking.update({
      where: { id: bookingId },
      data: { status, paymentStatus }
    });
    revalidatePath("/admin/bookings");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to update booking status" };
  }
}

export async function assignTechnician(bookingId: string, technicianId: string) {
  try {
    await prisma.booking.update({
      where: { id: bookingId },
      data: { 
        technicianId,
        status: "Assigned" // Automatically update status to assigned
      }
    });
    revalidatePath("/admin/bookings");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to assign technician" };
  }
}
