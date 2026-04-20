"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createAppointment(formData: FormData) {
  const patientId = formData.get("patientId") as string;
  const doctorId = formData.get("doctorId") as string;
  const date = formData.get("date") as string;
  const time = formData.get("time") as string;

  await db.appointment.create({
    data: {
      patientId,
      doctorId,
      date: new Date(date),
      time,
      status: "SCHEDULED",
    },
  });

  revalidatePath("/appointments");
}

export async function updateAppointmentStatus(id: string, status: "SCHEDULED" | "COMPLETED" | "CANCELLED") {
  await db.appointment.update({
    where: { id },
    data: { status },
  });

  revalidatePath("/appointments");
}
