import { z } from "zod";
import { OrderType, ScriptLanguage } from "@prisma/client";

export const registerSchema = z.object({
  name: z.string().min(2, "Nom trop court"),
  email: z.string().email("Email invalide"),
  password: z.string().min(6, "6 caractères minimum"),
});

export const loginSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(1, "Mot de passe requis"),
});

export const childSchema = z.object({
  firstName: z.string().min(2),
  age: z.coerce.number().min(1).max(12),
  favouriteGift: z.string().min(2),
  behaviourNote: z.string().min(5),
  extraNote: z.string().optional(),
});

export const orderSchema = z.object({
  childId: z.string().cuid(),
  type: z.nativeEnum(OrderType),
  language: z.nativeEnum(ScriptLanguage).default(ScriptLanguage.fr),
});
