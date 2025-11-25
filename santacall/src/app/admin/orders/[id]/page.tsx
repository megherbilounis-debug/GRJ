import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import db from "@/lib/db";
import Link from "next/link";
import {
  formatCentsToCurrency,
  formatOrderStatus,
  formatOrderType,
} from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { AdminOrderActions } from "@/components/admin/order-actions";

type AdminOrderPageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminOrderDetailsPage({
  params,
}: AdminOrderPageProps) {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const { id } = await params;

  const order = await db.order.findUnique({
    where: { id },
    include: { child: true, user: true, script: true, video: true },
  });

  if (!order) {
    redirect("/admin");
  }

  return (
    <div className="space-y-8 px-4 py-10 sm:px-8">
      <Link
        href="/admin"
        className="text-sm font-semibold text-slate-500 hover:text-slate-700"
      >
        ← Retour
      </Link>
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-slate-900">
          Commande #{order.id.slice(0, 6)}
        </h1>
        <p className="text-slate-600">
          {order.child.firstName} · {formatOrderType(order.type)}
        </p>
        <Badge variant="info">{formatOrderStatus(order.status)}</Badge>
      </header>

      <div className="space-y-4 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Informations</h2>
        <dl className="grid gap-4 text-sm text-slate-600 md:grid-cols-2">
          <div>
            <dt className="font-semibold text-slate-900">Parent</dt>
            <dd>{order.user.email}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-900">Montant</dt>
            <dd>{formatCentsToCurrency(order.priceCents, order.currency)}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-900">Langue</dt>
            <dd>{order.scriptLanguage === "fr" ? "Français" : "Anglais"}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-900">Enfant</dt>
            <dd>
              {order.child.firstName}, {order.child.age} ans
            </dd>
          </div>
        </dl>
        <AdminOrderActions orderId={order.id} status={order.status} />
      </div>

      <div className="space-y-4 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Script</h2>
        {order.script ? (
          <pre className="whitespace-pre-wrap rounded-2xl bg-gray-50 p-4 text-sm text-slate-700">
            {order.script.content}
          </pre>
        ) : (
          <p className="text-sm text-slate-500">
            Aucun script encore généré.
          </p>
        )}
      </div>

      <div className="space-y-4 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Vidéo</h2>
        {order.video ? (
          <div className="space-y-3 text-sm text-slate-600">
            <video
              className="w-full rounded-2xl"
              src={order.video.videoUrl}
              controls
              poster={order.video.thumbnailUrl ?? undefined}
            />
            <a
              className="text-red-600 underline"
              href={order.video.videoUrl}
              target="_blank"
            >
              Ouvrir le lien externe
            </a>
          </div>
        ) : (
          <p className="text-sm text-slate-500">
            Générer une vidéo pour débloquer le lien.
          </p>
        )}
      </div>
    </div>
  );
}
