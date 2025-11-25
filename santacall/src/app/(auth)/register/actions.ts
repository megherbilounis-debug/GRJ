"use server";

import { hash } from "bcryptjs";
import db from "@/lib/db";
import { registerSchema } from "@/lib/validators";
import { redirect } from "next/navigation";

export type RegisterState = {
  success?: boolean;
  error?: string;
};

export async function registerAction(
  _prevState: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const data = {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const parsed = registerSchema.safeParse(data);

  if (!parsed.success) {
    return {
      error: parsed.error.errors[0]?.message ?? "Formulaire invalide",
    };
  }

  const existing = await db.user.findUnique({
    where: { email: parsed.data.email.toLowerCase() },
  });

  if (existing) {
    return {
      error: "Un compte existe déjà avec cet email.",
    };
  }

  const passwordHash = await hash(parsed.data.password, 10);

  await db.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      passwordHash,
      role: "PARENT",
    },
  });

  redirect("/login?registered=1");
}
