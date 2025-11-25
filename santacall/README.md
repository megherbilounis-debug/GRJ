## SantaCall 🎅

MVP complet d’un SaaS permettant aux parents d’acheter des vidéos personnalisées du Père Noël ou un faux appel vidéo entrant.  
Tech stack : Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Prisma · PostgreSQL · Next-Auth · Stripe Checkout.

### Fonctionnalités clés

- Authentification email/mot de passe (Next-Auth + Prisma adapter)
- Gestion multi-enfants pour les parents
- Création de commandes “Vidéo” (19,90 €) ou “Appel vidéo” (24,90 €)
- Paiement Stripe Checkout + webhook qui génère automatiquement script & vidéo (placeholders IA)
- Tableau de bord parent (création enfant, lancement commande, lecture vidéo, faux écran d’appel)
- Espace admin (suivi commandes, scripts générés, forcer statut READY)
- Notifications email (Nodemailer prêt à être configuré)

### Prérequis

- Node.js 18+
- PostgreSQL (ou base compatible)
- Clé API Stripe + 2 produits (price ids)
- Variables SMTP si vous souhaitez envoyer les emails “vidéo prête”

### Installation

```bash
npm install
cp .env.example .env.local
# éditer .env.local avec vos secrets
npx prisma migrate dev --name init
npm run dev
```

### Variables d’environnement

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | Connexion PostgreSQL |
| `NEXTAUTH_URL` / `NEXTAUTH_SECRET` | Config Next-Auth |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` | Clés Stripe |
| `STRIPE_PRICE_VIDEO` / `STRIPE_PRICE_CALL` | IDs des produits Checkout |
| `EMAIL_FROM`, `SMTP_*` | (Optionnel) SMTP pour l’email “commande prête” |

### Stripe

1. Créez deux produits (19,90 € et 24,90 €) et renseignez leurs `price_xxx`.
2. Déployez le webhook Stripe sur `/api/stripe/webhook`.
3. Après chaque paiement, le webhook :
   - passe la commande en `PROCESSING`
   - génère un script + vidéo factice (`generateSantaScript`, `generateSantaVideoFromScript`)
   - marque la commande `READY` et envoie un email au parent

### Scripts npm

- `npm run dev` – serveur Next.js + API
- `npm run build` – build production
- `npm run start` – lancement production
- `npm run lint` – ESLint

### Remplacements IA

Les fonctions à brancher sur vos propres API IA se trouvent dans `src/lib/santa.ts`. Elles renvoient aujourd’hui du faux contenu (script texte + URL vidéo).
