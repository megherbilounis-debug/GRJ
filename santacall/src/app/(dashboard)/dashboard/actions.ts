"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import db from "@/lib/db";
import { childSchema, orderSchema } from "@/lib/validators";
import { getAuthSession } from "@/lib/auth";
import { getPriceIdForType, PRODUCT_PRICES, stripe } from "@/lib/stripe";
import { ScriptLanguage } from "@prisma/client";

export type ChildFormState = {
  error?: string;
  success?: boolean;
};

export async function createChildAction(
  _prevState: ChildFormState,
  formData: FormData,
): Promise<ChildFormState> {
  const session = await getAuthSession();
  if (!session?.user) {
    return { error: "Non autorisé." };
  }

  const data = {
    firstName: formData.get("firstName"),
    age: formData.get("age"),
    favouriteGift: formData.get("favouriteGift"),
    behaviourNote: formData.get("behaviourNote"),
    extraNote: formData.get("extraNote") ?? undefined,
  };

  const parsed = childSchema.safeParse(data);

  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? "Formulaire invalide." };
  }

  await db.child.create({
    data: {
      ...parsed.data,
      userId: session.user.id,
    },
  });

  revalidatePath("/dashboard");

  return { success: true };
}

export async function deleteChildAction(childId: string) {
  const session = await getAuthSession();
  if (!session?.user) {
    throw new Error("Non autorisé");
  }

  const child = await db.child.findUnique({
    where: { id: childId },
    include: { orders: true },
  });

  if (!child || child.userId !== session.user.id) {
    throw new Error("Enfant introuvable");
  }

  if (child.orders.length > 0) {
    throw new Error(
      "Impossible de supprimer un enfant avec des commandes actives.",
    );
  }

  await db.child.delete({ where: { id: childId } });
  revalidatePath("/dashboard");
}

export async function createCheckoutSessionAction(
  _prevState: { error?: string },
  formData: FormData,
) {
  const session = await getAuthSession();
  if (!session?.user) {
    return { error: "Non autorisé." };
  }

  if (!stripe) {
    return { error: "Stripe n'est pas configuré." };
  }

  const parsed = orderSchema.safeParse({
    childId: formData.get("childId"),
    type: formData.get("type"),
    language: formData.get("language") ?? ScriptLanguage.fr,
  });

  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? "Données invalides" };
  }

  const child = await db.child.findFirst({
    where: { id: parsed.data.childId, userId: session.user.id },
  });

  if (!child) {
    return { error: "Enfant introuvable." };
  }

  const priceId = getPriceIdForType(parsed.data.type);
  const priceCents = PRODUCT_PRICES[parsed.data.type];

  const order = await db.order.create({
    data: {
      userId: session.user.id,
      childId: child.id,
      type: parsed.data.type,
      status: "PENDING_PAYMENT",
      scriptLanguage: parsed.data.language,
      priceCents,
      currency: "EUR",
    },
  });

  const successUrl = `${process.env.NEXTAUTH_URL ?? "http://localhost:3000"}/dashboard?payment=success`;
  const cancelUrl = `${process.env.NEXTAUTH_URL ?? "http://localhost:3000"}/dashboard?payment=cancel`;

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    success_url: successUrl,
    cancel_url: cancelUrl,
    customer_email: session.user.email ?? undefined,
    metadata: {
      orderId: order.id,
      childId: child.id,
      language: parsed.data.language,
    },
    line_items: priceId
      ? [
          {
            price: priceId,
            quantity: 1,
          },
        ]
      : [
          {
            price_data: {
              currency: "eur",
              product_data: {
                name:
                  parsed.data.type === "VIDEO"
                    ? "Vidéo personnalisée du Père Noël"
                    : "Appel vidéo simulé + vidéo",
              },
              unit_amount: priceCents,
            },
            quantity: 1,
          },
        ],
  });

  await db.order.update({
    where: { id: order.id },
    data: { stripeSessionId: checkoutSession.id },
  });

  redirect(checkoutSession.url ?? "/dashboard");
}
