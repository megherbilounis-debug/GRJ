"use client";

import { registerAction } from "@/app/(auth)/register/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFormState, useFormStatus } from "react-dom";

const initialState = {
  error: undefined as string | undefined,
};

export function RegisterForm() {
  const [state, action] = useFormState(registerAction, initialState);

  return (
    <form className="space-y-6" action={action}>
      <div className="space-y-2">
        <Label htmlFor="name">Nom & prénom</Label>
        <Input id="name" name="name" placeholder="Marie Dupont" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="parent@santacall.com"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Mot de passe</Label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="********"
          minLength={6}
          required
        />
      </div>
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" isLoading={pending}>
      Créer mon compte
    </Button>
  );
}
