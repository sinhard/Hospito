"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createPatient(formData: FormData) {
  const fullName = formData.get("fullName") as string;
  const dateOfBirth = formData.get("dateOfBirth") as string;
  const gender = formData.get("gender") as string;
  const phone = formData.get("phone") as string;
  const address = formData.get("address") as string;
  const emergencyContact = formData.get("emergencyContact") as string;

  await db.patient.create({
    data: {
      fullName,
      dateOfBirth: new Date(dateOfBirth),
      gender,
      phone,
      address,
      emergencyContact,
    },
  });

  revalidatePath("/patients");
}

export async function updatePatient(id: string, formData: FormData) {
  const fullName = formData.get("fullName") as string;
  const dateOfBirth = formData.get("dateOfBirth") as string;
  const gender = formData.get("gender") as string;
  const phone = formData.get("phone") as string;
  const address = formData.get("address") as string;
  const emergencyContact = formData.get("emergencyContact") as string;

  await db.patient.update({
    where: { id },
    data: {
      fullName,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
      gender,
      phone,
      address,
      emergencyContact,
    },
  });

  revalidatePath("/patients");
  revalidatePath(`/patients/${id}`);
}

export async function deletePatient(id: string) {
  await db.patient.delete({ where: { id } });
  revalidatePath("/patients");
}
