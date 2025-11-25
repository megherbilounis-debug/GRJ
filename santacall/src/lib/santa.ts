import { type Child, type Order, type User, ScriptLanguage } from "@prisma/client";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

type ScriptInput = {
  order: Order;
  child: Child;
  parent?: User | null;
  language?: ScriptLanguage;
};

export async function generateSantaScript({
  order,
  child,
  parent,
  language = ScriptLanguage.fr,
}: ScriptInput) {
  const parentName = parent?.name ?? "Papa ou Maman";
  const dateLabel = format(new Date(order.createdAt), "d MMMM yyyy", {
    locale: fr,
  });

  const content =
    language === ScriptLanguage.fr
      ? `Ho ho ho ${child.firstName} ! Ici le Père Noël ✨

Je prépare déjà ma grande tournée du ${dateLabel}. Tes parents ${parentName} m'ont soufflé que tu as ${child.age} ans et que tu rêves de ${child.favouriteGift}. 

Je suis très fier de toi, surtout parce que ${child.behaviourNote}. Continue comme ça et n'oublie pas de laisser un petit biscuit sur la table.

${child.extraNote ?? "On se retrouve très bientôt !"}

Avec toute la magie de Noël,
Père Noël 🎅`
      : `Ho ho ho ${child.firstName}! Santa here ✨

I'm getting ready for the big night on ${dateLabel}. Your parents told me that you are ${child.age} years old and really hoping for ${child.favouriteGift}.

I'm proud of you, especially because ${child.behaviourNote}. Keep it up and don't forget to leave a cookie for me!

${child.extraNote ?? "See you very soon!"}

With all the Christmas magic,
Santa 🎅`;

  return content;
}

export async function generateSantaVideoFromScript(orderId: string) {
  const baseId = orderId.slice(0, 8);
  return {
    videoUrl: `https://storage.googleapis.com/demo-santa-videos/${baseId}.mp4`,
    thumbnailUrl: `https://placehold.co/600x400/ffeedf/aa1b1b?text=Santa+Call`,
  };
}
