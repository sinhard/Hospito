"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { hash } from "bcryptjs";

export async function createDoctor(formData: FormData) {
  const fullName = formData.get("fullName") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const specialization = formData.get("specialization") as string;
  const phone = formData.get("phone") as string;

  const hashedPassword = await hash(password, 10);

  // We create both User and DoctorProfile since they are 1-to-1
  await db.user.create({
    data: {
      email,
      password: hashedPassword,
      role: "DOCTOR",
      doctor: {
        create: {
          fullName,
          specialization,
          phone,
        },
      },
    },
  });

  revalidatePath("/doctors");
}
