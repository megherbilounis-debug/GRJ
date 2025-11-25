import Link from "next/link";

const steps = [
  {
    title: "1. Remplissez le profil de votre enfant",
    description:
      "Nom, âge, cadeau rêvé et un petit message sur son comportement. Quelques clics suffisent.",
  },
  {
    title: "2. Choisissez votre expérience magique",
    description:
      "Vidéo personnalisée ou faux appel vidéo interactif. Paiement sécurisé via Stripe.",
  },
  {
    title: "3. Recevez un lien prêt à l'emploi",
    description:
      "Script, vidéo HD et écran d'appel factice sont générés automatiquement en quelques minutes.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 py-12 sm:px-10 lg:px-16">
      <header className="flex flex-col gap-10 rounded-3xl bg-white/80 p-10 shadow-2xl shadow-red-50 backdrop-blur">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-1 text-sm font-semibold text-red-600">
          🎅 Nouveau : SantaCall 2024
        </span>
        <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold text-slate-900 sm:text-5xl">
              Offrez un faux appel vidéo du Père Noël qui fera briller les yeux
              de vos enfants.
            </h1>
            <p className="text-lg text-slate-600">
              SantaCall génère automatiquement un script personnalisé, une vidéo
              HD et un écran d&apos;appel factice prêt à jouer sur votre
              téléphone ou votre tablette.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-red-200 transition hover:bg-red-500"
              >
                Créer mon compte
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-6 py-3 text-base font-semibold text-slate-900 hover:bg-gray-50"
              >
                Me connecter
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-dashed border-red-200 bg-gradient-to-br from-white to-red-50 p-6 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">Ce que vous recevez :</p>
            <ul className="mt-4 space-y-3">
              <li>• Script personnalisé multilingue</li>
              <li>• Vidéo HD prête à télécharger</li>
              <li>• Ecran d&apos;appel simulé type FaceTime</li>
              <li>• Accès parent + interface admin</li>
            </ul>
          </div>
        </div>
      </header>

      <section className="grid gap-6 rounded-3xl bg-white/80 p-10 shadow-xl shadow-rose-50 backdrop-blur lg:grid-cols-3">
        {steps.map((step) => (
          <article key={step.title} className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-red-500">
              {step.title}
            </p>
            <p className="text-base text-slate-600">{step.description}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg">
          <h2 className="text-2xl font-semibold text-slate-900">
            Tarifs transparents
          </h2>
          <p className="mt-2 text-slate-600">
            Deux expériences clef-en-main. Paiement sécurisé via Stripe.
          </p>
          <div className="mt-8 space-y-6">
            <div className="rounded-2xl border border-slate-200 p-6">
              <p className="text-4xl font-bold text-slate-900">19,90 €</p>
              <p className="font-medium text-slate-700">
                Vidéo personnalisée du Père Noël
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Parfait pour un message magique à visionner le soir de Noël.
              </p>
            </div>
            <div className="rounded-2xl border border-red-100 bg-red-50 p-6">
              <p className="text-4xl font-bold text-red-600">24,90 €</p>
              <p className="font-medium text-red-600">
                Appel vidéo simulé + vidéo
              </p>
              <p className="mt-2 text-sm text-red-500">
                Créez un faux appel entrant que vous pouvez relancer à
                l&apos;infini.
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg">
          <h2 className="text-2xl font-semibold text-slate-900">
            Pensé pour les parents pressés
          </h2>
          <ul className="mt-6 space-y-4 text-slate-600">
            <li>✔️ Authentification sécurisée, gestion multi-enfants</li>
            <li>✔️ Dashboard parent + dashboard admin</li>
            <li>✔️ Génération IA facilement remplaçable (placeholders prévus)</li>
            <li>✔️ Notifications email et suivi de statut</li>
          </ul>
          <p className="mt-6 text-sm text-slate-500">
            SantaCall est un MVP complet prêt à être branché à Stripe, Postgres
            et à vos outils IA.
          </p>
        </div>
      </section>
    </main>
  );
}
