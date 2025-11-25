import Link from "next/link";
import type { Child, GeneratedVideo, Order, SantaScript } from "@prisma/client";
import { Badge } from "@/components/ui/badge";
import {
  formatCentsToCurrency,
  formatOrderStatus,
  formatOrderType,
} from "@/lib/utils";

type OrderWithRelations = Order & {
  child: Child;
  script?: SantaScript | null;
  video?: GeneratedVideo | null;
};

type Props = {
  orders: OrderWithRelations[];
};

export function OrderList({ orders }: Props) {
  if (orders.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-gray-200 p-6 text-sm text-slate-500">
        Aucune commande pour l&apos;instant. Lancez votre première magie !
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <article
          key={order.id}
          className="rounded-3xl border border-gray-100 bg-white p-6 shadow-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-lg font-semibold text-slate-900">
                {order.child.firstName} · {formatOrderType(order.type)}
              </p>
              <p className="text-sm text-slate-500">
                {formatCentsToCurrency(order.priceCents, order.currency)}
              </p>
            </div>
            <Badge variant={getBadgeVariant(order.status)}>
              {formatOrderStatus(order.status)}
            </Badge>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={`/dashboard/orders/${order.id}`}
              className="text-sm font-semibold text-red-600 hover:underline"
            >
              Voir le détail →
            </Link>
            {order.video && (
              <>
                <Link
                  href={`/video/${order.id}`}
                  className="text-sm font-semibold text-slate-600 hover:underline"
                >
                  Regarder / télécharger
                </Link>
                {order.type === "CALL" && (
                  <Link
                    href={`/call/${order.id}`}
                    className="text-sm font-semibold text-slate-600 hover:underline"
                  >
                    Lancer l&apos;appel simulé
                  </Link>
                )}
              </>
            )}
          </div>
        </article>
      ))}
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
