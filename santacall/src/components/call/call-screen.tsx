"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

type Props = {
  videoUrl: string;
  childName: string;
  thumbnailUrl?: string | null;
};

export function CallScreen({ videoUrl, childName, thumbnailUrl }: Props) {
  const [status, setStatus] = useState<"incoming" | "playing">("incoming");

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-6">
      {status === "incoming" ? (
        <div className="w-full rounded-3xl bg-gradient-to-b from-red-600 to-red-800 p-8 text-center text-white shadow-2xl">
          <div className="relative mx-auto mb-6 h-28 w-28 overflow-hidden rounded-full border-4 border-white/20">
            <Image
              src={
                thumbnailUrl ??
                "https://placehold.co/300x300/ffeedf/aa1b1b?text=Santa"
              }
              alt="Père Noël"
              fill
              className="object-cover"
            />
          </div>
          <p className="text-sm uppercase tracking-[0.3em]">Appel entrant</p>
          <p className="mt-2 text-2xl font-semibold">Père Noël</p>
          <p className="text-sm text-white/80">Ho ho ho pour {childName}</p>
          <div className="mt-8 flex justify-center gap-6">
            <button
              className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg"
              onClick={() => setStatus("playing")}
            >
              ✅
            </button>
            <button
              className="flex h-14 w-14 items-center justify-center rounded-full bg-red-500 text-white shadow-lg"
              onClick={() => setStatus("playing")}
            >
              📞
            </button>
          </div>
        </div>
      ) : (
        <div className="w-full overflow-hidden rounded-3xl shadow-2xl">
          <video className="h-full w-full" src={videoUrl} autoPlay controls />
        </div>
      )}
      {status === "playing" && (
        <Button variant="secondary" onClick={() => setStatus("incoming")}>
          Relancer l&apos;appel
        </Button>
      )}
    </div>
  );
}
