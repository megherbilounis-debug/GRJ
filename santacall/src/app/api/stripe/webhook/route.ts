import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import db from "@/lib/db";
import {
  generateSantaScript,
  generateSantaVideoFromScript,
} from "@/lib/santa";
import { sendOrderReadyEmail } from "@/lib/email";

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function POST(req: NextRequest) {
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json(
      { error: "Stripe non configuré" },
      { status: 400 },
    );
  }

  const signature = req.headers.get("stripe-signature");
  const body = await req.text();

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature ?? "",
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch {
    return NextResponse.json(
      { error: "Signature Stripe invalide" },
      { status: 400 },
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const orderId = session.metadata?.orderId;

    if (orderId) {
      await handleOrderReady(orderId);
    }
  }

  return NextResponse.json({ received: true });
}

async function handleOrderReady(orderId: string) {
  const order = await db.order.findUnique({
    where: { id: orderId },
    include: { child: true, user: true },
  });

  if (!order) {
    return;
  }

  await db.order.update({
    where: { id: order.id },
    data: { status: "PROCESSING" },
  });

  const scriptContent = await generateSantaScript({
    order,
    child: order.child,
    parent: order.user,
    language: order.scriptLanguage,
  });

  await db.santaScript.upsert({
    where: { orderId: order.id },
    create: {
      orderId: order.id,
      content: scriptContent,
      language: order.scriptLanguage,
    },
    update: {
      content: scriptContent,
      language: order.scriptLanguage,
    },
  });

  const videoData = await generateSantaVideoFromScript(order.id);

  await db.generatedVideo.upsert({
    where: { orderId: order.id },
    create: {
      orderId: order.id,
      videoUrl: videoData.videoUrl,
      thumbnailUrl: videoData.thumbnailUrl,
    },
    update: {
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
}
