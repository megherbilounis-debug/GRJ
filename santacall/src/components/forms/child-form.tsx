"use client";

import {
  ChildFormState,
  createChildAction,
} from "@/app/(dashboard)/dashboard/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useFormState, useFormStatus } from "react-dom";

const initialState: ChildFormState = {};

export function ChildForm() {
  const [state, action] = useFormState(createChildAction, initialState);

  return (
    <form className="space-y-4" action={action}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="firstName">Prénom de l&apos;enfant</Label>
          <Input id="firstName" name="firstName" placeholder="Emma" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="age">Âge</Label>
          <Input
            id="age"
            name="age"
            type="number"
            min={1}
            max={12}
            placeholder="7"
            required
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="favouriteGift">Cadeau souhaité</Label>
        <Input
          id="favouriteGift"
          name="favouriteGift"
          placeholder="La maison de lutin LEGO"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="behaviourNote">Comportement</Label>
        <Textarea
          id="behaviourNote"
          name="behaviourNote"
          placeholder="A bien travaillé à l'école et aide à mettre la table."
          rows={3}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="extraNote">Message supplémentaire (optionnel)</Label>
        <Textarea
          id="extraNote"
          name="extraNote"
          placeholder="N'oublie pas d'arroser le sapin avant de dormir."
          rows={2}
        />
      </div>
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      {state?.success && (
        <p className="text-sm text-green-600">
          Enfant ajouté ! Vous pouvez créer une commande.
        </p>
      )}
      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full md:w-auto" isLoading={pending}>
      Ajouter l&apos;enfant
    </Button>
  );
}
