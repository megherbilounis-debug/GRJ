import { RegisterForm } from "@/components/forms/register-form";
import Link from "next/link";
import { getAuthSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function RegisterPage() {
  const session = await getAuthSession();
  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-10 px-6 py-12 lg:px-0">
      <div className="rounded-3xl border border-gray-100 bg-white/90 p-10 shadow-xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-red-500">
          SantaCall
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">
          Créez un compte parent en 2 minutes
        </h1>
        <p className="mt-2 text-slate-600">
          Ajoutez vos enfants, payez via Stripe et lancez votre première vidéo
          personnalisée.
        </p>
        <div className="mt-8">
          <RegisterForm />
        </div>
        <p className="mt-6 text-sm text-slate-500">
          Vous avez déjà un accès ?{" "}
          <Link className="font-semibold text-red-600" href="/login">
            Connectez-vous
          </Link>
        </p>
      </div>
    </div>
  );
}
