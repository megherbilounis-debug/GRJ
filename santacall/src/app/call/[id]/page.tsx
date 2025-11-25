import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import db from "@/lib/db";
import Link from "next/link";
import { CallScreen } from "@/components/call/call-screen";

type CallPageProps = {
  params: Promise<{ id: string }>;
};

export default async function CallPage({ params }: CallPageProps) {
  const session = await getAuthSession();
  if (!session?.user) {
    redirect("/login");
  }

  const { id } = await params;

  const order = await db.order.findUnique({
    where: { id },
    include: { video: true, child: true },
  });

  if (!order || order.type !== "CALL" || !order.video) {
    redirect("/dashboard");
  }

  if (order.userId !== session.user.id && session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col items-center gap-6 px-4 py-10">
      <Link
        href="/dashboard"
        className="self-start text-sm font-semibold text-slate-500 hover:text-slate-700"
      >
        ← Retour
      </Link>
      <h1 className="text-center text-3xl font-semibold text-slate-900">
        Appel simulé du Père Noël pour {order.child.firstName}
      </h1>
      <p className="text-center text-sm text-slate-500">
        Astuce : ouvrez cette page sur votre téléphone et tournez l&apos;écran
        pour maximiser l&apos;immersion.
      </p>
      <CallScreen
        videoUrl={order.video.videoUrl}
        childName={order.child.firstName}
        thumbnailUrl={order.video.thumbnailUrl}
      />
    </div>
  );
}
