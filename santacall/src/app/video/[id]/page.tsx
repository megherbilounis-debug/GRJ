import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import db from "@/lib/db";
import Link from "next/link";

type VideoPageProps = {
  params: Promise<{ id: string }>;
};

export default async function VideoPage({ params }: VideoPageProps) {
  const session = await getAuthSession();
  if (!session?.user) {
    redirect("/login");
  }

  const { id } = await params;

  const order = await db.order.findUnique({
    where: { id },
    include: { video: true, child: true },
  });

  if (!order || !order.video) {
    redirect("/dashboard");
  }

  if (order.userId !== session.user.id && session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 px-4 py-10">
      <Link
        href="/dashboard"
        className="text-sm font-semibold text-slate-500 hover:text-slate-700"
      >
        ← Retour
      </Link>
      <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-xl">
        <h1 className="text-3xl font-semibold text-slate-900">
          Vidéo de {order.child.firstName}
        </h1>
        <p className="text-sm text-slate-500">
          Partagez ce lien ou téléchargez la vidéo pour la lire hors ligne.
        </p>
        <div className="mt-6 overflow-hidden rounded-2xl bg-black">
          <video
            className="h-full w-full"
            src={order.video.videoUrl}
            controls
            poster={order.video.thumbnailUrl ?? undefined}
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={order.video.videoUrl}
            className="inline-flex items-center rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-500"
            download
          >
            Télécharger la vidéo
          </a>
          <Link
            href={`/call/${order.id}`}
            className="inline-flex items-center rounded-full border border-gray-200 px-5 py-2 text-sm font-semibold text-slate-900 hover:bg-gray-50"
          >
            Lancer l&apos;appel simulé
          </Link>
        </div>
      </div>
    </div>
  );
}
