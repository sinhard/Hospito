"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function addMedicalRecord(formData: FormData) {
  const appointmentId = formData.get("appointmentId") as string;
  const diagnosis = formData.get("diagnosis") as string;
  const prescription = formData.get("prescription") as string;
  const notes = formData.get("notes") as string;

  await db.medicalRecord.create({
    data: {
      appointmentId,
      diagnosis,
      prescription,
      notes,
    },
  });

  await db.appointment.update({
    where: { id: appointmentId },
    data: { status: "COMPLETED" },
  });

  revalidatePath("/appointments");
  revalidatePath(`/patients`); // If navigated from there
}
