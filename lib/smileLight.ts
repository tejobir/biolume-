/*
 * Smile Light: the five things hidden in the dark at /smile-light/.
 *
 * All patient-facing wording is here so the doctor can review it in one
 * place. Same rules as lib/smileCheck.ts: no diagnosis, no prices, no
 * guarantees.
 */

import { doctor } from "./doctor";
import { sourceLine } from "./smileCheck";

export type SecretId = "crack" | "between" | "gum" | "tartar" | "wear";

export type Secret = {
  id: SecretId;
  name: string;
  /** Why a mirror misses it. */
  fact: string;
  question: string;
  /** How a "yes" reads on the summary and in the WhatsApp message. */
  yes: string;
  /** What we'd do about it at a visit. */
  visit: string;
};

export const secrets: Secret[] = [
  {
    id: "crack",
    name: "A hairline crack",
    fact: "Too fine to see in a mirror. It may only hurt when you bite, then stop.",
    question: "Does a tooth ever hurt when you bite?",
    yes: "A tooth sometimes hurts when I bite",
    visit: "We check your bite and look at the tooth under magnification.",
  },
  {
    id: "between",
    name: "A cavity between two teeth",
    fact: "It hides where the teeth touch, and may not hurt until it’s deep.",
    question: "Does food keep catching in one spot?",
    yes: "Food keeps catching in one spot",
    visit: "An X-ray can show what’s happening between the teeth.",
  },
  {
    id: "gum",
    name: "A gum that’s pulling back",
    fact: "It moves slowly and often doesn’t hurt, so it’s easy to miss.",
    question: "Do any of your teeth look longer than before?",
    yes: "Some of my teeth look longer than before",
    visit: "We measure your gums and look for the reason.",
  },
  {
    id: "tartar",
    name: "Hardened plaque",
    fact: "It builds up around the lower front teeth. Once it’s hard, brushing can’t remove it.",
    question: "Has it been over a year since your last cleaning?",
    yes: "It’s been over a year since my last cleaning",
    visit: "A cleaning removes it, and we show you the spots to watch.",
  },
  {
    id: "wear",
    name: "A tooth worn flat",
    fact: "Often from grinding. You can do it in your sleep and not know.",
    question: "Do you ever wake up with a tight jaw?",
    yes: "I sometimes wake up with a tight jaw",
    visit: "We check your teeth and jaw for signs of grinding.",
  },
];

export type LightAnswers = Partial<Record<SecretId, boolean>>;

export const yesSecrets = (answers: LightAnswers) =>
  secrets.filter((s) => answers[s.id]);

export function lightWhatsappLink(answers: LightAnswers, from?: string | null): string {
  const yes = yesSecrets(answers);
  const text = [
    `Hi Biolume, I tried the Smile Light.${sourceLine(from)}`,
    "",
    ...(yes.length ? ["This sounds like me:", ...yes.map((s) => `- ${s.yes}`), ""] : []),
    "I’d like to book a check-up.",
  ].join("\n");
  return `${doctor.whatsappHref}?text=${encodeURIComponent(text)}`;
}
