"use client";

import {
  adminMarkReadyAction,
  adminUpdateOrderStatusAction,
} from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import type { OrderStatus } from "@prisma/client";
import { useTransition } from "react";

type Props = {
  orderId: string;
  status: OrderStatus;
};

export function AdminOrderActions({ orderId, status }: Props) {
  const [pending, startTransition] = useTransition();

  const setProcessing = () =>
    startTransition(() =>
      adminUpdateOrderStatusAction(orderId, "PROCESSING"),
    );

  const markReady = () =>
    startTransition(() => adminMarkReadyAction(orderId));

  return (
    <div className="flex flex-wrap gap-2">
      {status !== "PROCESSING" && status !== "READY" && (
        <Button
          type="button"
          variant="outline"
          onClick={setProcessing}
          isLoading={pending}
        >
          Passer en production
        </Button>
      )}
      {status !== "READY" && (
        <Button type="button" onClick={markReady} isLoading={pending}>
          Forcer READY
        </Button>
      )}
    </div>
  );
}
