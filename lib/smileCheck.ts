/*
 * Smile Check: questions, answers and results for /smile-check/.
 *
 * Every word a patient sees in a result comes from this file, so the
 * doctor can review it in one place. Rules for editing:
 *   - Never state a diagnosis. Say what something "can" or "may" be.
 *   - No prices, no guarantees, no "painless".
 *   - Anything that could be dangerous goes to a hospital, not to us.
 */

import { doctor } from "./doctor";

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

export type Path = "hurts" | "smile";

export type Option = { id: string; label: string; hint?: string };

export type AreaId = "tooth" | "gums" | "soft" | "jaw" | "all";

export type Answers = {
  path?: Path;
  /** "Something hurts" path */
  area?: AreaId;
  toothIndex?: number;
  symptom?: string;
  duration?: string;
  flags?: string[];
  /** "Change my smile" path */
  goal?: string;
  detail?: string;
  date?: string;
  holding?: string;
};

export type StepId =
  | "start"
  | "area"
  | "symptom"
  | "duration"
  | "flags"
  | "goal"
  | "detail"
  | "date"
  | "holding"
  | "result";

export type Urgency = "hospital" | "today" | "week" | "soon" | "wait";

export type Result = {
  urgency: Urgency;
  urgencyLabel: string;
  title: string;
  /** What it could be. Never a diagnosis. */
  could: string;
  /** Extra paragraphs built from the person’s other answers. */
  notes: string[];
  visit: string[];
  meanwhile?: string;
  link?: { label: string; href: string };
};

/* ------------------------------------------------------------------ */
/* Mouth map                                                          */
/* ------------------------------------------------------------------ */

/*
 * 32 teeth, indexed 0-15 along the top and 16-31 along the bottom, both
 * from the left of the screen. The map works like a mirror, so the left
 * of the screen is the person’s own left.
 */
export function toothLabel(index: number): string {
  const row = index < 16 ? "Upper" : "Lower";
  const pos = index % 16;
  const side = pos < 8 ? "left" : "right";
  const fromMiddle = pos < 8 ? 7 - pos : pos - 8;
  if (fromMiddle <= 2) return `${row} front, ${side} side`;
  if (fromMiddle <= 4) return `${row} ${side}, towards the side`;
  if (fromMiddle === 7) return `${row} ${side}, very back`;
  return `${row} ${side}, back`;
}

const isVeryBack = (index?: number) =>
  index !== undefined && (index % 16 === 0 || index % 16 === 15);

/* ------------------------------------------------------------------ */
/* Questions                                                          */
/* ------------------------------------------------------------------ */

export const otherAreas: Option[] = [
  { id: "gums", label: "Gums" },
  { id: "soft", label: "Tongue, cheek or lip" },
  { id: "jaw", label: "Jaw joint" },
  { id: "all", label: "All over, or not sure" },
];

export const symptoms: Record<AreaId, Option[]> = {
  tooth: [
    { id: "cold", label: "Sharp with cold or sweet, then it stops" },
    { id: "throb", label: "Aches, throbs or lingers" },
    { id: "bite", label: "Hurts when I bite" },
    { id: "chip", label: "Chipped, cracked or broken" },
    { id: "loose", label: "Loose or knocked out" },
    { id: "stuck", label: "Food keeps getting stuck" },
  ],
  gums: [
    { id: "bleed", label: "Bleed when I brush" },
    { id: "swollen", label: "Swollen or sore in one spot" },
    { id: "recede", label: "Pulling back, teeth look longer" },
    { id: "dark", label: "Look dark, but don’t hurt" },
  ],
  soft: [
    { id: "ulcer", label: "An ulcer or sore spot" },
    { id: "lump", label: "A lump, or a red or white patch" },
    { id: "rub", label: "Something sharp keeps rubbing" },
  ],
  jaw: [
    { id: "click", label: "Clicks, but doesn’t hurt" },
    { id: "ache", label: "Aches, or hurts to chew" },
    { id: "lock", label: "Gets stuck or won’t open fully" },
  ],
  all: [
    { id: "sensitive", label: "Most of my teeth are sensitive" },
    { id: "breath", label: "Bad breath or a bad taste" },
    { id: "denture", label: "My denture is loose or sore" },
    { id: "overdue", label: "Nothing hurts, I'm just overdue" },
  ],
};

export const durations: Option[] = [
  { id: "today", label: "It started today" },
  { id: "days", label: "A few days" },
  { id: "weeks", label: "One to three weeks" },
  { id: "long", label: "More than three weeks" },
];

const baseFlags: Option[] = [
  { id: "breathing", label: "Trouble breathing or swallowing" },
  { id: "spreading", label: "Swelling near my eye or neck" },
  { id: "bleeding", label: "Bleeding that won’t stop" },
  { id: "face", label: "Swelling in my face or jaw" },
  { id: "fever", label: "Fever, or I feel unwell" },
  { id: "sleep", label: "Pain keeps me awake, or painkillers don’t help" },
];

const chestFlag: Option = {
  id: "chest",
  label: "Chest pain or tightness, or pain in my arm",
};

/** Jaw pain can come from the heart, so that path asks about it too. */
export const flagOptions = (area?: AreaId): Option[] =>
  area === "jaw" ? [chestFlag, ...baseFlags] : baseFlags;

export const goals: Option[] = [
  { id: "colour", label: "The colour" },
  { id: "shape", label: "Chips, edges or shape" },
  { id: "crooked", label: "Crooked teeth or gaps" },
  { id: "missing", label: "A missing tooth" },
  { id: "gums", label: "My gums", hint: "They show a lot, or look dark" },
  { id: "gem", label: "I'd like a tooth gem" },
  { id: "unsure", label: "I'm not sure, just something" },
];

/** Goals without an entry skip this question. */
export const details: Record<string, { question: string; options: Option[] }> = {
  colour: {
    question: "Which is closest?",
    options: [
      { id: "all", label: "All my teeth look yellow or dull" },
      { id: "one", label: "One tooth is darker than the rest" },
      { id: "work", label: "An old filling or crown doesn’t match" },
    ],
  },
  shape: {
    question: "How much would you change?",
    options: [
      { id: "small", label: "One small chip or edge" },
      { id: "several", label: "Several teeth" },
    ],
  },
  crooked: {
    question: "Who is it for?",
    options: [
      { id: "new", label: "Me, and I've never had braces" },
      { id: "moved", label: "Me, and my teeth moved after braces" },
      { id: "child", label: "My child" },
    ],
  },
  missing: {
    question: "What’s missing?",
    options: [
      { id: "one", label: "One tooth" },
      { id: "several", label: "Several teeth" },
      { id: "denture", label: "I wear a denture and want something steadier" },
    ],
  },
  gums: {
    question: "What bothers you about them?",
    options: [
      { id: "gummy", label: "Too much gum shows when I smile" },
      { id: "dark", label: "They look dark" },
    ],
  },
};

export const dates: Option[] = [
  { id: "month", label: "Yes, within a month" },
  { id: "later", label: "Yes, in one to six months" },
  { id: "none", label: "No date, just thinking about it" },
];

export const holdings: Option[] = [
  { id: "nervous", label: "Dentists make me nervous" },
  { id: "cost", label: "I don’t know what it will cost" },
  { id: "options", label: "I don’t know what I need" },
  { id: "ready", label: "Nothing, I'm ready to talk" },
];

/* ------------------------------------------------------------------ */
/* Step order                                                         */
/* ------------------------------------------------------------------ */

export function stepsFor(a: Answers): StepId[] {
  if (a.path === "hurts") {
    // Nothing hurts, so there is nothing to time and no warning signs to ask about.
    if (a.symptom === "overdue") return ["start", "area", "symptom", "result"];
    return ["start", "area", "symptom", "duration", "flags", "result"];
  }
  if (a.path === "smile") {
    const hasDetail = !a.goal || a.goal in details;
    return [
      "start",
      "goal",
      ...(hasDetail ? (["detail"] as const) : []),
      "date",
      "holding",
      "result",
    ];
  }
  return ["start"];
}

/* ------------------------------------------------------------------ */
/* Results: something hurts                                           */
/* ------------------------------------------------------------------ */

type Finding = Omit<Result, "urgency" | "urgencyLabel" | "notes"> & {
  urgency: Urgency;
};

const page = {
  rootCanal: {
    label: "How root canal treatment works, and when you don’t need one",
    href: "/services/root-canal-treatment-vashi-navi-mumbai/",
  },
  preventive: {
    label: "What happens at a check-up and cleaning",
    href: "/services/preventive-dentistry-vashi-navi-mumbai/",
  },
  smile: {
    label: "Whitening, bonding and veneers explained",
    href: "/services/smile-makeover-vashi-navi-mumbai/",
  },
  implants: {
    label: "How a dental implant works, step by step",
    href: "/services/dental-implants-vashi-navi-mumbai/",
  },
  braces: {
    label: "Braces and aligners compared",
    href: "/services/orthodontics-braces-aligners-vashi-navi-mumbai/",
  },
  gem: {
    label: "How a tooth gem is fitted and removed",
    href: "/services/tooth-jewellery-vashi-navi-mumbai/",
  },
  services: { label: "See everything we treat", href: "/services/" },
  darkGums: {
    label: "What causes dark gums, and whether laser is worth it",
    href: "/blog/dark-gums-treatment-vashi/",
  },
  gummy: {
    label: "What causes a gummy smile, and what can help",
    href: "/blog/gummy-smile-treatment-vashi/",
  },
  ulcer: {
    label: "Mouth ulcers: when to wait and when to get one checked",
    href: "/blog/mouth-ulcer-treatment-vashi/",
  },
  jaw: {
    label: "Jaw pain: when it needs a dentist and when it doesn’t",
    href: "/blog/tmj-jaw-pain-treatment-vashi/",
  },
  denture: {
    label: "Loose dentures: reline, replace or implants",
    href: "/blog/loose-dentures-vashi/",
  },
  moved: {
    label: "What to do when teeth move after braces",
    href: "/blog/teeth-moved-after-braces-vashi/",
  },
} as const;

const findings: Record<string, Finding> = {
  /* Tooth */
  "tooth.cold": {
    urgency: "soon",
    title: "This is often an early, fixable problem",
    could:
      "A quick, sharp feeling that goes away can come from worn enamel, a gum that has pulled back, or a small cavity. When it stops within seconds, the nerve is often still healthy.",
    visit: [
      "We find the exact tooth and show it to you on screen.",
      "You may need an X-ray to check between the teeth.",
      "If it’s early, the fix is often small.",
    ],
    meanwhile:
      "Use a soft brush and a toothpaste made for sensitive teeth. If the pain starts to linger, come in sooner.",
    link: page.preventive,
  },
  "tooth.throb": {
    urgency: "week",
    title: "Don’t leave this one",
    could:
      "An ache that lingers, or starts by itself, can mean the nerve inside the tooth is irritated or infected. A deep cavity or a crack are common reasons. It can go quiet for a while without being better.",
    visit: [
      "We test the tooth and take an X-ray to see how deep it goes.",
      "You see the X-ray and hear your options before we do anything.",
      "Sometimes a filling is enough. Sometimes the tooth needs a root canal to save it.",
    ],
    meanwhile:
      "Chew on the other side and avoid very hot or cold drinks. A pharmacist can suggest a painkiller that’s safe for you.",
    link: page.rootCanal,
  },
  "tooth.bite": {
    urgency: "week",
    title: "Worth checking before it gets worse",
    could:
      "Pain on biting can come from a small crack, a filling that sits too high, or soreness around the root. Cracks are hard to see in a mirror, and they can grow.",
    visit: [
      "We check how your teeth meet and find which one is taking the force.",
      "An X-ray helps us look at the root.",
      "A high filling can often be adjusted in the same visit.",
    ],
    meanwhile: "Chew on the other side, and skip hard foods like nuts and ice.",
    link: page.rootCanal,
  },
  "tooth.chip": {
    urgency: "week",
    title: "Most broken teeth can be repaired",
    could:
      "A small chip may only need smoothing or bonding. A deeper break can reach the nerve, and that’s hard to judge from outside, even when it doesn’t hurt.",
    visit: [
      "We check how deep the break goes, with an X-ray if it’s needed.",
      "You hear which repair fits: smoothing, bonding, or a crown.",
      "Nothing starts until you agree.",
    ],
    meanwhile:
      "If you have the broken piece, keep it in milk and bring it. Avoid biting on that side.",
    link: page.services,
  },
  "tooth.loose": {
    urgency: "week",
    title: "An adult tooth shouldn’t be loose",
    could:
      "When an adult tooth loosens without a knock, gum disease is a common reason. It’s often quiet and painless, so the looseness can be the first thing you notice.",
    visit: [
      "We measure the gum around the tooth and check the bone on an X-ray.",
      "You hear honestly whether the tooth can be kept.",
      "If gum disease is the cause, we look after the other teeth too.",
    ],
    meanwhile:
      "Don’t wiggle it, and eat soft food. If this is a child’s milk tooth, being loose is usually normal.",
    link: page.preventive,
  },
  "tooth.knocked": {
    urgency: "today",
    title: "Call us now, time matters",
    could:
      "A tooth that has just been knocked loose or knocked out has the best chance if it’s seen quickly.",
    visit: [
      "We check the tooth, the gum and the teeth beside it.",
      "An X-ray shows whether the root or bone is hurt.",
      "We tell you what can be saved and what happens next.",
    ],
    meanwhile:
      "If an adult tooth came out, hold it by the white part, not the root. Rinse it briefly in milk if it’s dirty and try to put it back in the socket. If you can’t, keep it in milk and bring it. Never put a milk tooth back in.",
  },
  "tooth.stuck": {
    urgency: "soon",
    title: "A small problem that’s easy to ignore",
    could:
      "Food that always catches in one place can mean a gap, a worn filling, or a cavity between two teeth. That spot is also hard to clean, so it tends to get worse slowly.",
    visit: [
      "We look at the contact between the two teeth.",
      "An X-ray can show a cavity hiding in between.",
      "Closing the gap or replacing the filling often solves it.",
    ],
    meanwhile: "Clean that spot every night with floss or a small interdental brush.",
    link: page.preventive,
  },

  /* Gums */
  "gums.bleed": {
    urgency: "soon",
    title: "Healthy gums don’t usually bleed",
    could:
      "Bleeding when you brush is often an early sign of gum disease, caused by plaque along the gum line. Caught early, it usually settles with a proper cleaning and better brushing.",
    visit: [
      "We check your gums and measure around each tooth.",
      "A cleaning removes the hardened layer a brush can’t.",
      "We show you how to clean the spots you’re missing.",
    ],
    meanwhile: "Keep brushing, gently, even where it bleeds. Stopping makes it worse.",
    link: page.preventive,
  },
  "gums.swollen": {
    urgency: "week",
    title: "One sore spot needs a look",
    could:
      "Swelling in one place can be trapped food, a gum infection, or an infection coming from the tooth beside it. An infection doesn’t usually clear up without treatment.",
    visit: [
      "We find out whether it starts in the gum or the tooth.",
      "An X-ray may be needed.",
      "We treat the cause, so it’s less likely to return.",
    ],
    meanwhile:
      "Rinse with warm salt water and clean gently around it. Don’t press or pop it. If your face swells or you get a fever, call us the same day.",
    link: page.preventive,
  },
  "gums.recede": {
    urgency: "soon",
    title: "It’s slow, so it’s easy to miss",
    could:
      "Gums can pull back from brushing too hard, from gum disease, or because of how your teeth sit. They don’t grow back by themselves, but it can often be stopped from going further.",
    visit: [
      "We measure how far the gum has moved.",
      "We look for the reason, and deal with that first.",
      "If the roots are sensitive, we can help with that too.",
    ],
    meanwhile: "Switch to a soft brush and use less pressure.",
    link: page.preventive,
  },
  "gums.dark": {
    urgency: "wait",
    title: "Usually just your natural colour",
    could:
      "Dark gums are often natural pigment and nothing to worry about. Smoking and some medicines can darken them too. If you don’t mind how they look, you can leave them alone.",
    visit: [
      "We check that the colour is only pigment.",
      "If you’d like them lighter, we explain what laser can and can’t do.",
    ],
    meanwhile: "Get them checked sooner if one patch is new, growing or changing.",
    link: page.darkGums,
  },

  /* Tongue, cheek, lip */
  "soft.ulcer": {
    urgency: "wait",
    title: "Most ulcers heal by themselves",
    could:
      "A bite, a sharp tooth edge, hot food or stress can all cause an ulcer. Most clear up within a week or two, and you don’t need to come in for those.",
    visit: [
      "We look for a cause, such as a sharp edge nearby.",
      "You hear whether to wait, treat it, or have it looked at more closely.",
    ],
    meanwhile:
      "Avoid spicy and acidic food, and rinse with warm salt water. Come in if it’s still there after three weeks, or if it’s growing.",
    link: page.ulcer,
  },
  "soft.ulcerLong": {
    urgency: "week",
    title: "Three weeks is the point to get it checked",
    could:
      "Most long-lasting ulcers turn out to be harmless, often from something rubbing. A few are a sign of something more serious, and only an examination can tell them apart.",
    visit: [
      "We look at the ulcer closely and check for anything rubbing on it.",
      "If it needs a small tissue test or a specialist, we say so clearly.",
    ],
    meanwhile: "Avoid spicy and acidic food. Don’t wait for it to start hurting.",
    link: page.ulcer,
  },
  "soft.lump": {
    urgency: "week",
    title: "Please have this looked at",
    could:
      "Most lumps and patches in the mouth are harmless. Some need treatment, and the sooner those are found the better. You can’t tell which it is from a mirror, and neither can this check.",
    visit: [
      "We examine the spot and the rest of your mouth.",
      "If it needs a small tissue test or a specialist, we say so clearly.",
    ],
    meanwhile: "Leave it alone, and avoid tobacco in any form.",
    link: page.ulcer,
  },
  "soft.rub": {
    urgency: "soon",
    title: "Often a quick fix",
    could:
      "A rough filling, a chipped edge, or a brace or denture that catches can keep hurting the same spot. It will carry on until the edge is smoothed.",
    visit: [
      "We find the edge that’s rubbing.",
      "Smoothing it can often be done in the same visit.",
    ],
    meanwhile:
      "If it’s a brace, orthodontic wax over the sharp part helps. Don’t file anything yourself.",
    link: page.ulcer,
  },

  /* Jaw */
  "jaw.click": {
    urgency: "wait",
    title: "A click without pain is usually just a noise",
    could:
      "If it doesn’t hurt and your mouth opens fully, you can usually leave it alone.",
    visit: [
      "If it bothers you, we can feel the joint and check your bite.",
      "We start with the gentlest option.",
    ],
    meanwhile:
      "Get it checked if it starts to hurt, or if your jaw catches when you open wide.",
    link: page.jaw,
  },
  "jaw.ache": {
    urgency: "soon",
    title: "Often settles, but worth a check if it stays",
    could:
      "Jaw ache can come from clenching, grinding, or a strained joint. A back tooth can also feel like jaw pain, so it helps to know which one it is.",
    visit: [
      "We feel the joint and the muscles around it.",
      "We check your teeth and bite for signs of grinding.",
      "We start with the gentlest option.",
    ],
    meanwhile: "Eat soft food, and keep your teeth apart when you aren’t eating.",
    link: page.jaw,
  },
  "jaw.lock": {
    urgency: "today",
    title: "Get help with this today",
    could:
      "A jaw that’s stuck, or won’t open properly, needs someone to look at it the same day. It can be the joint, the muscles, or swelling around a back tooth.",
    visit: [
      "We check the joint, the muscles and your back teeth.",
      "If a hospital is the better place for it, we tell you straight away.",
    ],
    meanwhile: "Don’t force it open. Soft food or liquids only.",
    link: page.jaw,
  },

  /* All over */
  "all.sensitive": {
    urgency: "soon",
    title: "There’s usually a reason, and it can be found",
    could:
      "When many teeth are sensitive, worn enamel, gums that have pulled back, or grinding at night are common reasons.",
    visit: [
      "We look for wear, gum changes and signs of grinding.",
      "You get a plan for the cause as well as the sensitivity.",
    ],
    meanwhile:
      "Use a soft brush and a toothpaste made for sensitive teeth. Go easy on cola, lemon and vinegar.",
    link: page.preventive,
  },
  "all.breath": {
    urgency: "soon",
    title: "Common, and usually treatable",
    could:
      "Bad breath often starts with plaque, gum disease, a cavity, or a coated tongue. Less often, it has nothing to do with your teeth, and we’ll tell you if that seems likely.",
    visit: [
      "We check your gums, teeth and tongue.",
      "A cleaning is often the first step.",
    ],
    meanwhile: "Clean between your teeth and brush your tongue every night.",
    link: page.preventive,
  },
  "all.denture": {
    urgency: "soon",
    title: "Dentures loosen, and something can be done",
    could:
      "The gum under a denture slowly changes shape and the denture doesn’t. Some need a small adjustment, some need replacing, and some people prefer implants to hold them steady.",
    visit: [
      "We check the denture, the fit and your gums.",
      "You hear which option suits you, and why.",
    ],
    meanwhile:
      "Take it out at night, and don’t file or glue it yourself. Bring it with you.",
    link: page.denture,
  },
  "all.overdue": {
    urgency: "soon",
    title: "Good time to come, while nothing hurts",
    could:
      "Cavities and gum disease are often painless early on, and that’s when they’re simplest to treat. Nobody here will tell you off for the gap.",
    visit: [
      "A check of your teeth and gums, shown to you on screen.",
      "A cleaning, if you need one.",
      "A clear answer on what can wait and what shouldn’t.",
    ],
    link: page.preventive,
  },
};

/* ------------------------------------------------------------------ */
/* Results: change my smile                                           */
/* ------------------------------------------------------------------ */

type SmileFinding = Omit<Finding, "urgency"> & {
  /** What’s realistic by their date. */
  month: string;
  later: string;
};

const smileFindings: Record<string, SmileFinding> = {
  "colour.all": {
    title: "Whitening is probably the place to start",
    could:
      "If all your teeth look yellow or dull, a cleaning and whitening may be enough. Whitening only works on natural teeth, so any bonding or veneers should come after it.",
    visit: [
      "We check for cavities or sore gums first, because those come before whitening.",
      "We look at your shade together and talk about what’s realistic.",
    ],
    link: page.smile,
    month:
      "Whitening can often be done in one appointment, so a month is workable. Come early, in case a tooth needs attention first.",
    later: "You have time for a cleaning, whitening, and any bonding after that.",
  },
  "colour.one": {
    title: "One dark tooth needs a check before whitening",
    could:
      "A single darker tooth can mean the nerve inside was hurt, sometimes by a knock years ago. It may not hurt at all. Ordinary whitening may not match it to the rest.",
    visit: [
      "We test the tooth and take an X-ray to see if the root is healthy.",
      "Then we talk about colour, because the right option depends on what we find.",
    ],
    link: page.smile,
    month:
      "Come this week if you can. What’s possible in a month depends on what the X-ray shows.",
    later: "That’s usually enough time to find the cause and then work on the colour.",
  },
  "colour.work": {
    title: "The order matters here",
    could:
      "Fillings and crowns don’t change colour with whitening. If you’d like lighter teeth too, whiten first and then replace the old work to match.",
    visit: [
      "We check whether the old filling or crown is still sound.",
      "We plan the shade and the order with you.",
    ],
    link: page.smile,
    month:
      "A single filling may be possible. A new crown with whitening first can be tight, so come this week.",
    later: "That’s comfortable for whitening first and matching the new work after.",
  },
  "shape.small": {
    title: "This may be simpler than you think",
    could:
      "One small chip can often be smoothed, or rebuilt with tooth-coloured bonding. You may not need veneers.",
    visit: [
      "We check that the chip is only on the surface.",
      "We explain what bonding would look like, and how long it tends to last.",
    ],
    link: page.smile,
    month: "A small repair usually fits well within a month.",
    later: "Plenty of time. If you want whitening as well, do that first.",
  },
  "shape.several": {
    title: "Bonding or veneers may suit you",
    could:
      "For several teeth, the usual options are bonding, veneers, or crowns for teeth that are badly worn. If grinding caused the wear, that needs attention first or the new work can chip too.",
    visit: [
      "We look at your teeth, bite and smile together.",
      "You see what’s planned before any tooth is touched.",
    ],
    link: page.smile,
    month:
      "Veneers typically take two to three visits over two to four weeks. That’s tight, so come this week.",
    later: "That’s a comfortable amount of time to plan it properly.",
  },
  "crooked.new": {
    title: "Adults can straighten their teeth too",
    could:
      "Aligners suit many mild to moderate cases. Braces tend to be more reliable for complex ones. Which you need depends on your bite as well as how your teeth look.",
    visit: [
      "We check your teeth, gums and bite.",
      "You hear which option fits, and a realistic length of treatment.",
    ],
    link: page.braces,
    month:
      "Moving teeth takes months, so it won’t be finished by then. We can tell you what else could help for the day.",
    later:
      "Full treatment may take longer than that. Starting soon gives you the best chance of seeing some change.",
  },
  "crooked.moved": {
    title: "Teeth often shift when a retainer is skipped",
    could:
      "A small shift that doesn’t bother you may only need holding in place. A bigger one may need a short round of aligners or braces.",
    visit: [
      "We check how far the teeth have moved, and your bite.",
      "Bring your old retainer, even if it doesn’t fit. Don’t force it in.",
    ],
    link: page.moved,
    month:
      "Moving teeth back usually takes longer than a month, but we can stop them shifting further.",
    later: "A small correction may be possible in that time. It depends on how far they’ve moved.",
  },
  "crooked.child": {
    title: "Around 7 or 8 is a good age for a first look",
    could:
      "Most children don’t need braces that early. A first check shows how the jaw and adult teeth are coming in. Active treatment usually starts between 11 and 14.",
    visit: [
      "A gentle look at your child’s teeth and bite, at their pace.",
      "You hear whether to start, or simply wait and check again.",
    ],
    link: page.braces,
    month: "Treatment won’t be finished by then, but the first check can be done.",
    later: "There’s time for a first check and a plan. Treatment itself takes longer.",
  },
  "missing.one": {
    title: "You have more than one option",
    could:
      "A single gap can be filled with an implant or a bridge. Sometimes leaving it is reasonable too. Over time, nearby teeth can lean into the space, so it’s worth deciding on purpose.",
    visit: [
      "We check the gap, the teeth beside it and the bone.",
      "You hear the choices side by side, including doing nothing.",
    ],
    link: page.implants,
    month:
      "An implant takes longer than a month because the bone needs to heal. Ask us about a temporary tooth for the day.",
    later:
      "An implant usually takes three to six months from placement to final crown, so start with a visit soon.",
  },
  "missing.several": {
    title: "You may not need one implant per tooth",
    could:
      "Several missing teeth can be replaced with a bridge, a denture, or a few implants that hold more than one tooth. The right mix depends on your bone and the teeth you have left.",
    visit: [
      "We check your remaining teeth, gums and bone.",
      "You get a plan in stages, so you can decide at your own pace.",
    ],
    link: page.implants,
    month:
      "Implants take longer than a month. Ask us about a temporary option for the day.",
    later:
      "Implants usually take three to six months, sometimes more, so start with a visit soon.",
  },
  "missing.denture": {
    title: "Implants can hold a denture steady",
    could:
      "Some people use a few implants to keep a denture from moving. For others, an adjustment or a new denture is enough.",
    visit: [
      "We check the denture, your gums and the bone.",
      "You hear whether implants make sense, or a simpler fix would do.",
    ],
    link: page.denture,
    month:
      "Implants take longer than that, but we can check whether the fit can be improved before the day.",
    later:
      "Implants usually take three to six months, so start with a visit soon.",
  },
  "gums.gummy": {
    title: "It depends on why the gum shows",
    could:
      "It can be extra gum over the teeth, the way the lip lifts, or the shape of the jaw. Laser gum contouring helps with the first one, and not with every case.",
    visit: [
      "We look at your smile, teeth and gum line to find the cause.",
      "You hear honestly whether contouring would be enough.",
    ],
    link: page.gummy,
    month:
      "Gums need time to settle after contouring, so come this week and ask whether it’s sensible before your date.",
    later: "That’s usually enough time to plan it and let the gums settle.",
  },
  "gums.dark": {
    title: "Usually natural, and your choice",
    could:
      "Dark gums are often just pigment and don’t need treatment. If you’d like them lighter, laser can help in suitable cases. Some colour can come back over time.",
    visit: [
      "We check that the colour is only pigment.",
      "You hear what laser can and can’t do for you.",
    ],
    link: page.darkGums,
    month: "Come this week, so your gums have time to heal before the day.",
    later: "That leaves comfortable time for healing.",
  },
  gem: {
    title: "A small detail, and it can come off later",
    could:
      "A gem is bonded to the surface of the tooth, with no drilling. The tooth should be healthy first. If you want whitening as well, do that before the gem.",
    visit: [
      "We check the tooth, then you choose the gem and where it sits.",
      "A dentist can take it off whenever you like.",
    ],
    link: page.gem,
    month:
      "It’s a short visit, so a month is fine. Leave a couple of weeks in hand in case the tooth needs attention first.",
    later: "Plenty of time. Do any whitening first.",
  },
  unsure: {
    title: "You don’t need to know the name of it",
    could:
      "Many people can only say that something about their smile bothers them. That’s enough to start with. Sometimes the answer is a small change, and sometimes it’s nothing at all.",
    visit: [
      "You tell us what you notice in photos or the mirror.",
      "We show you your teeth on screen and explain what could help.",
    ],
    link: page.smile,
    month: "Come this week, and we’ll tell you what’s realistic by your date.",
    later: "That’s enough time to look at the options without rushing.",
  },
};

const holdingNotes: Record<string, string> = {
  nervous:
    "You said dentists make you nervous. Tell us when you book. The first visit can be just a look and a talk, and you can ask us to stop at any time.",
  cost: "You asked about cost. It varies from person to person, so Dr. Chordia confirms it after the consultation. You’ll know the cost before you decide on any treatment.",
  options:
    "You don’t need to choose a treatment first. Tell us what bothers you, and we’ll explain what fits and what you can skip.",
};

/* ------------------------------------------------------------------ */
/* Putting a result together                                          */
/* ------------------------------------------------------------------ */

const urgencyLabels: Record<Urgency, string> = {
  hospital: "Hospital, right now",
  today: "Today",
  week: "Come in this week",
  soon: "Book when it suits you",
  wait: "This can probably wait",
};

const HOSPITAL_FLAGS = ["breathing", "spreading", "bleeding", "chest"];
const SAME_DAY_FLAGS = ["face", "fever", "sleep"];

const hospitalResult: Result = {
  urgency: "hospital",
  urgencyLabel: urgencyLabels.hospital,
  title: "Please go to a hospital emergency department now",
  could:
    "What you’ve ticked can be serious, and a dental clinic isn’t the right place for it. Don’t wait for a reply from us.",
  notes: [
    "Call 112 if you can’t get there safely. If you can, ask someone to go with you.",
  ],
  visit: [],
};

export function getResult(a: Answers): Result {
  return a.path === "smile" ? smileResult(a) : hurtsResult(a);
}

function hurtsResult(a: Answers): Result {
  const flags = a.flags ?? [];
  if (flags.some((f) => HOSPITAL_FLAGS.includes(f))) return hospitalResult;

  let key = `${a.area}.${a.symptom}`;
  if (key === "tooth.loose" && a.duration === "today") key = "tooth.knocked";
  if (key === "soft.ulcer" && a.duration === "long") key = "soft.ulcerLong";

  const finding = findings[key] ?? findings["all.overdue"];
  let { urgency, title } = finding;
  const notes: string[] = [];

  // A jaw ache that hasn’t settled after weeks shouldn’t keep waiting.
  if (key === "jaw.ache" && a.duration === "long") urgency = "week";

  if (flags.some((f) => SAME_DAY_FLAGS.includes(f))) {
    if (urgency !== "today") title = "This is worth a call right now";
    urgency = "today";
    notes.push(
      flags.includes("face") || flags.includes("fever")
        ? "Swelling or fever can mean an infection is spreading. If it reaches your eye or neck, or you find it hard to breathe or swallow, go to a hospital emergency department."
        : "Pain that stops you sleeping, or that painkillers don’t touch, shouldn’t wait for a convenient day.",
    );
  }

  if (
    a.area === "tooth" &&
    isVeryBack(a.toothIndex) &&
    ["throb", "bite", "stuck"].includes(a.symptom ?? "")
  ) {
    notes.push("You tapped the very back, so a wisdom tooth could also be the reason.");
  }

  if (urgency === "today") {
    notes.push(
      "We’re open Monday to Saturday, 10\u00a0AM to 8\u00a0PM. If we’re closed, see any dentist who is open, or go to a hospital.",
    );
  }

  return { ...finding, urgency, title, notes, urgencyLabel: urgencyLabels[urgency] };
}

function smileResult(a: Answers): Result {
  const key = a.goal && a.goal in details ? `${a.goal}.${a.detail}` : (a.goal ?? "");
  const { month, later, ...finding } = smileFindings[key] ?? smileFindings.unsure;

  const notes: string[] = [];
  if (a.date === "month") notes.push(month);
  if (a.date === "later") notes.push(later);
  const holding = a.holding && holdingNotes[a.holding];
  if (holding) notes.push(holding);

  const urgency: Urgency = a.date === "month" || key === "colour.one" ? "week" : "soon";
  return { ...finding, notes, urgency, urgencyLabel: urgencyLabels[urgency] };
}

/* ------------------------------------------------------------------ */
/* Summary + WhatsApp message                                         */
/* ------------------------------------------------------------------ */

const labelOf = (options: Option[], id?: string) =>
  options.find((o) => o.id === id)?.label;

/** The answers in plain words. Shown on screen, and sent on WhatsApp. */
export function summarise(a: Answers): { label: string; value: string }[] {
  const rows: { label: string; value?: string }[] = [];
  if (a.path === "hurts" && a.area) {
    const where =
      a.area === "tooth"
        ? a.toothIndex !== undefined
          ? toothLabel(a.toothIndex)
          : "A tooth"
        : labelOf(otherAreas, a.area);
    const flags = flagOptions(a.area)
      .filter((f) => a.flags?.includes(f.id))
      .map((f) => f.label);
    rows.push(
      { label: "Where", value: where },
      { label: "What", value: labelOf(symptoms[a.area], a.symptom) },
      { label: "Since", value: labelOf(durations, a.duration) },
      { label: "Also", value: flags.join("; ") },
    );
  }
  if (a.path === "smile") {
    rows.push(
      { label: "Change", value: labelOf(goals, a.goal) },
      {
        label: "Detail",
        value: a.goal ? labelOf(details[a.goal]?.options ?? [], a.detail) : undefined,
      },
      { label: "Date in mind", value: labelOf(dates, a.date) },
      { label: "On my mind", value: labelOf(holdings, a.holding) },
    );
  }
  return rows.filter((r): r is { label: string; value: string } => !!r.value);
}

/*
 * Where the visitor came from. The printed QR codes carry ?from=banner,
 * and the front desk sees it in the WhatsApp message. Unknown values are
 * ignored so nobody can put their own text into the message.
 */
const sources: Record<string, string> = {
  banner: "I scanned the clinic banner.",
  standee: "I scanned the standee at the clinic.",
  instagram: "I came from Instagram.",
};

/** A leading space plus the sentence, or nothing for an unknown source. */
export const sourceLine = (from?: string | null): string =>
  from && Object.hasOwn(sources, from) ? ` ${sources[from]}` : "";

export function whatsappLink(a: Answers, from?: string | null): string {
  const text = [
    `Hi Biolume, I did the Smile Check.${sourceLine(from)}`,
    "",
    ...summarise(a).map((r) => `${r.label}: ${r.value}`),
    "",
    getResult(a).urgency === "today"
      ? "Can I be seen today?"
      : "I'd like to book a consultation.",
  ].join("\n");
  return `${doctor.whatsappHref}?text=${encodeURIComponent(text)}`;
}
