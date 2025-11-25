import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import db from "@/lib/db";
import { Card } from "@/components/ui/card";
import { ChildForm } from "@/components/forms/child-form";
import { OrderForm } from "@/components/forms/order-form";
import { ChildList } from "@/components/children/child-list";
import { OrderList } from "@/components/orders/order-list";
import { formatCentsToCurrency } from "@/lib/utils";
import { SignOutButton } from "@/components/auth/sign-out-button";

export default async function DashboardPage() {
  const session = await getAuthSession();
  if (!session?.user) {
    redirect("/login");
  }

  const [children, orders] = await Promise.all([
    db.child.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    }),
    db.order.findMany({
      where: { userId: session.user.id },
      include: { child: true, video: true, script: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const totalSpent = orders.reduce((acc, order) => acc + order.priceCents, 0);
  const readyCount = orders.filter((o) => o.status === "READY").length;

  return (
    <div className="space-y-10 px-4 py-10 sm:px-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-500">
            Bonjour {session.user.name ?? "Parent"} 👋
          </p>
          <h1 className="text-3xl font-semibold text-slate-900">
            Votre atelier SantaCall
          </h1>
          <p className="text-slate-600">
            Gérez vos enfants, payez vos commandes et lancez les appels simulés en
            un clin d&apos;œil.
          </p>
        </div>
        <SignOutButton />
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Enfants enregistrés"
          value={children.length.toString()}
          sub="Ajoutez leurs infos pour personnaliser les scripts."
        />
        <StatCard
          label="Commandes"
          value={orders.length.toString()}
          sub="Inclut les vidéos et appels."
        />
        <StatCard
          label="Prêtes à jouer"
          value={`${readyCount}`}
          sub="Nombre de vidéos disponibles."
        />
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <Card className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Ajouter un enfant
            </h2>
            <p className="text-sm text-slate-500">
              Ces informations seront injectées dans le script IA.
            </p>
          </div>
          <ChildForm />
        </Card>
        <Card className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Créer une commande
            </h2>
            <p className="text-sm text-slate-500">
              Paiement unique via Stripe. Génération automatisée après validation.
            </p>
          </div>
          <OrderForm childrenList={children} />
        </Card>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Vos enfants
            </h2>
            <p className="text-sm text-slate-500">
              Modifiez ou supprimez un profil si besoin.
            </p>
          </div>
          <ChildList items={children} />
        </div>
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Commandes récentes
            </h2>
            <p className="text-sm text-slate-500">
              Total dépensé : {formatCentsToCurrency(totalSpent)}
            </p>
          </div>
          <OrderList orders={orders} />
        </div>
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-slate-900">{value}</p>
      <p className="mt-2 text-xs text-slate-400">{sub}</p>
    </div>
  );
}
