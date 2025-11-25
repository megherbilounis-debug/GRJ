import { LoginForm } from "@/components/forms/login-form";
import Link from "next/link";
import { getAuthSession } from "@/lib/auth";
import { redirect } from "next/navigation";

type LoginPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const session = await getAuthSession();
  if (session?.user) {
    redirect("/dashboard");
  }

  const search = await searchParams;
  const registered = search?.registered === "1";

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-10 px-6 py-12 lg:px-0">
      <div className="rounded-3xl border border-gray-100 bg-white/90 p-10 shadow-xl">
        <div className="mb-8 space-y-2">
          <p className="text-sm font-semibold uppercase tracking-wide text-red-500">
            SantaCall
          </p>
          <h1 className="text-3xl font-semibold text-slate-900">
            Connectez-vous à votre atelier magique
          </h1>
          <p className="text-slate-600">
            Retrouvez vos enfants, commandes et appels simulés en un clin
            d&apos;œil.
          </p>
          {registered && (
            <p className="rounded-xl border border-green-200 bg-green-50 px-4 py-2 text-sm text-green-700">
              Compte créé avec succès ! Vous pouvez désormais vous connecter.
            </p>
          )}
        </div>
        <LoginForm />
        <p className="mt-6 text-sm text-slate-500">
          Pas encore de compte ?{" "}
          <Link className="font-semibold text-red-600" href="/register">
            Créez-le gratuitement
          </Link>
        </p>
      </div>
    </div>
  );
}
