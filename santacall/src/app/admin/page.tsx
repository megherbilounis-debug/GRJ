import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import db from "@/lib/db";
import { formatCentsToCurrency, formatOrderStatus } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { AdminOrderActions } from "@/components/admin/order-actions";
import type { Order } from "@prisma/client";

export default async function AdminPage() {
  const session = await getAuthSession();
  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const orders = await db.order.findMany({
    include: { child: true, user: true, script: true, video: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-10 px-4 py-10 sm:px-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-widest text-red-500">
          Console administrateur
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Suivi des commandes
        </h1>
        <p className="text-slate-600">
          Visualisez les scripts générés et forcez le statut READY si besoin.
        </p>
      </header>

      <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-6 py-4">Commande</th>
              <th className="px-6 py-4">Parent</th>
              <th className="px-6 py-4">Montant</th>
              <th className="px-6 py-4">Statut</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-gray-100">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="font-semibold text-slate-900 hover:underline"
                    >
                      {order.child.firstName} · {order.type}
                    </Link>
                    <span className="text-xs text-slate-500">
                      {order.id.slice(0, 8)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="font-medium text-slate-900">
                    {order.user.name ?? "Sans nom"}
                  </p>
                  <p className="text-xs text-slate-500">{order.user.email}</p>
                </td>
                <td className="px-6 py-4">
                  {formatCentsToCurrency(order.priceCents, order.currency)}
                </td>
                <td className="px-6 py-4">
                  <Badge variant={getBadgeVariant(order.status)}>
                    {formatOrderStatus(order.status)}
                  </Badge>
                </td>
                <td className="px-6 py-4">
                  <AdminOrderActions orderId={order.id} status={order.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function getBadgeVariant(
  status: Order["status"],
): "info" | "success" | "warning" | "danger" | "default" {
  switch (status) {
    case "READY":
      return "success";
    case "PROCESSING":
      return "info";
    case "FAILED":
      return "danger";
    case "PAID":
      return "warning";
    default:
      return "default";
  }
}
