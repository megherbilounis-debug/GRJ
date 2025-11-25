import { notFound, redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import db from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  formatCentsToCurrency,
  formatOrderStatus,
  formatOrderType,
} from "@/lib/utils";

type OrderPageProps = {
  params: Promise<{ id: string }>;
};

export default async function OrderDetailsPage({ params }: OrderPageProps) {
  const session = await getAuthSession();
  if (!session?.user) {
    redirect("/login");
  }

  const { id } = await params;

  const order = await db.order.findUnique({
    where: { id },
    include: {
      child: true,
      script: true,
      video: true,
    },
  });

  if (!order) {
    notFound();
  }

  if (order.userId !== session.user.id && session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  return (
    <div className="space-y-8 px-4 py-10 sm:px-8">
      <header className="space-y-2">
        <Link
          href="/dashboard"
          className="text-sm font-semibold text-slate-500 hover:text-slate-700"
        >
          ← Retour au dashboard
        </Link>
        <h1 className="text-3xl font-semibold text-slate-900">
          Commande #{order.id.slice(0, 6)}
        </h1>
        <p className="text-slate-600">
          {order.child.firstName} · {formatOrderType(order.type)}
        </p>
        <Badge variant="info">{formatOrderStatus(order.status)}</Badge>
      </header>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Résumé</h2>
          <dl className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="flex justify-between">
              <dt>Produit</dt>
              <dd>{formatOrderType(order.type)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Montant</dt>
              <dd>{formatCentsToCurrency(order.priceCents, order.currency)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Langue du script</dt>
              <dd>{order.scriptLanguage === "fr" ? "Français" : "Anglais"}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Script généré
          </h2>
          {order.script ? (
            <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-gray-50 p-4 text-sm text-slate-700">
              {order.script.content}
            </pre>
          ) : (
            <p className="mt-4 text-sm text-slate-500">
              Le script sera généré automatiquement après le paiement Stripe.
            </p>
          )}
        </div>
      </section>

      <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">
          Vidéo & appel simulé
        </h2>
        {order.video ? (
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <p>
              Vidéo hébergée :{" "}
              <Link
                href={`/video/${order.id}`}
                className="font-semibold text-red-600"
              >
                ouvrir la page vidéo
              </Link>
            </p>
            {order.type === "CALL" && (
              <p>
                Faux appel disponible :{" "}
                <Link
                  href={`/call/${order.id}`}
                  className="font-semibold text-red-600"
                >
                  lancer l&apos;écran d&apos;appel
                </Link>
              </p>
            )}
          </div>
        ) : (
          <p className="mt-4 text-sm text-slate-500">
            Dès que la vidéo est prête, vous pourrez la consulter ici.
          </p>
        )}
      </section>
    </div>
  );
}
