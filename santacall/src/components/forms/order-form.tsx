"use client";

import { createCheckoutSessionAction } from "@/app/(dashboard)/dashboard/actions";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useFormState, useFormStatus } from "react-dom";
import { PRODUCT_PRICES } from "@/lib/stripe";
import { formatCentsToCurrency } from "@/lib/utils";
import type { Child } from "@prisma/client";

type Props = {
  childrenList: Child[];
};

const initialState = { error: undefined as string | undefined };

export function OrderForm({ childrenList }: Props) {
  const [state, action] = useFormState(createCheckoutSessionAction, initialState);

  if (childrenList.length === 0) {
    return (
      <Card className="bg-red-50 text-sm text-red-700">
        Ajoutez d&apos;abord un enfant pour lancer une commande magique.
      </Card>
    );
  }

  return (
    <form className="space-y-6" action={action}>
      <div className="space-y-2">
        <Label htmlFor="childId">Choisissez l&apos;enfant</Label>
        <select
          id="childId"
          name="childId"
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-3 text-sm text-slate-900"
          required
        >
          {childrenList.map((child) => (
            <option key={child.id} value={child.id}>
              {child.firstName} ({child.age} ans)
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-4">
        <Label>Produit</Label>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="flex cursor-pointer flex-col rounded-2xl border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-slate-900">Vidéo</p>
                <p className="text-sm text-slate-500">
                  Script + vidéo personnalisée
                </p>
              </div>
              <input type="radio" name="type" value="VIDEO" defaultChecked />
            </div>
            <p className="mt-4 text-2xl font-bold text-slate-900">
              {formatCentsToCurrency(PRODUCT_PRICES.VIDEO)}
            </p>
          </label>
          <label className="flex cursor-pointer flex-col rounded-2xl border border-red-200 bg-red-50 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-red-700">Appel vidéo</p>
                <p className="text-sm text-red-500">
                  Faux appel + vidéo téléchargeable
                </p>
              </div>
              <input type="radio" name="type" value="CALL" />
            </div>
            <p className="mt-4 text-2xl font-bold text-red-600">
              {formatCentsToCurrency(PRODUCT_PRICES.CALL)}
            </p>
          </label>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="language">Langue du script</Label>
        <select
          id="language"
          name="language"
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-3 text-sm text-slate-900"
          defaultValue="fr"
        >
          <option value="fr">Français</option>
          <option value="en">Anglais</option>
        </select>
      </div>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full md:w-auto" isLoading={pending}>
      Passer au paiement Stripe
    </Button>
  );
}
