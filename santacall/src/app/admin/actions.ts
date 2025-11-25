"use server";

import { revalidatePath } from "next/cache";
import { getAuthSession } from "@/lib/auth";
import db from "@/lib/db";
import { OrderStatus } from "@prisma/client";
import {
  generateSantaScript,
  generateSantaVideoFromScript,
} from "@/lib/santa";
import { sendOrderReadyEmail } from "@/lib/email";

async function assertAdmin() {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("Accès administrateur requis.");
  }
  return session;
}

export async function adminUpdateOrderStatusAction(
  orderId: string,
  status: OrderStatus,
) {
  await assertAdmin();
  await db.order.update({
    where: { id: orderId },
    data: { status },
  });
  revalidatePath("/admin");
}

export async function adminMarkReadyAction(orderId: string) {
  await assertAdmin();
  const order = await db.order.findUnique({
    where: { id: orderId },
    include: { child: true, user: true, script: true, video: true },
  });

  if (!order) {
    throw new Error("Commande introuvable.");
  }

  const scriptContent = await generateSantaScript({
    order,
    child: order.child,
    parent: order.user,
    language: order.scriptLanguage,
  });

  await db.santaScript.upsert({
    where: { orderId: order.id },
    update: {
      content: scriptContent,
      language: order.scriptLanguage,
    },
    create: {
      orderId: order.id,
      content: scriptContent,
      language: order.scriptLanguage,
    },
  });

  const videoData = await generateSantaVideoFromScript(order.id);

  await db.generatedVideo.upsert({
    where: { orderId: order.id },
    update: {
      videoUrl: videoData.videoUrl,
      thumbnailUrl: videoData.thumbnailUrl,
    },
    create: {
      orderId: order.id,
      videoUrl: videoData.videoUrl,
      thumbnailUrl: videoData.thumbnailUrl,
    },
  });

  await db.order.update({
    where: { id: order.id },
    data: { status: "READY" },
  });

  if (order.user.email) {
    await sendOrderReadyEmail(order.user.email, order.child.firstName);
  }

  revalidatePath("/admin");
  revalidatePath("/dashboard");
}
