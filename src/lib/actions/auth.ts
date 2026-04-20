"use server";

import { compare } from "bcryptjs";
import { db } from "../db";
import { createSession, deleteSession } from "../auth";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    redirect("/login?error=Missing+credentials");
  }

  const user = await db.user.findUnique({
    where: { email },
  });

  if (!user) {
    redirect("/login?error=Invalid+credentials");
  }

  const isPasswordValid = await compare(password, user.password);

  if (!isPasswordValid) {
    redirect("/login?error=Invalid+credentials");
  }

  await createSession(user.id, user.role);

  redirect("/dashboard");
}

export async function logout() {
  deleteSession();
  redirect("/login");
}
