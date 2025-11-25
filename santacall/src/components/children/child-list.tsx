"use client";

import type { Child } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { deleteChildAction } from "@/app/(dashboard)/dashboard/actions";
import { useTransition, useState } from "react";

type Props = {
  items: Child[];
};

export function ChildList({ items }: Props) {
  if (items.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-gray-200 p-6 text-sm text-slate-500">
        Aucun enfant enregistré pour le moment.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {items.map((child) => (
        <li
          key={child.id}
          className="flex flex-col gap-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="text-base font-semibold text-slate-900">
              {child.firstName} · {child.age} ans
            </p>
            <p className="text-sm text-slate-500">
              Souhaite : {child.favouriteGift}
            </p>
          </div>
          <DeleteChildButton childId={child.id} />
        </li>
      ))}
    </ul>
  );
}

function DeleteChildButton({ childId }: { childId: string }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const onDelete = () => {
    setError(null);
    startTransition(async () => {
      try {
        await deleteChildAction(childId);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Suppression impossible.",
        );
      }
    });
  };

  return (
    <div className="flex flex-col items-start gap-1 sm:items-end">
      <Button
        type="button"
        variant="ghost"
        className="text-sm text-red-600 hover:text-red-700"
        onClick={onDelete}
        isLoading={pending}
      >
        Supprimer
      </Button>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
