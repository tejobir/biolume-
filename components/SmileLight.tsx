"use client";

/*
 * Smile Light: the screen is dark and your finger is the light. Find the
 * five things a mirror won't show you; each asks one question about your
 * own teeth, and the answers become the WhatsApp message.
 *
 * Wording lives in lib/smileLight.ts, the drawing in DarkMouth.tsx.
 */

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin, MessageCircle, Phone, RotateCcw } from "lucide-react";
import { doctor } from "@/lib/doctor";
import {
  lightWhatsappLink,
  secrets,
  yesSecrets,
  type LightAnswers,
  type SecretId,
} from "@/lib/smileLight";
import { cn } from "@/lib/utils";
import { DarkMouth, LIGHT_RADIUS, SPOTS, VIEW } from "./DarkMouth";
import { Sparkle } from "./Sparkle";

/** How close the light has to get, in viewBox units. */
const FIND_DISTANCE = 21;
/** On touch the light sits above the finger, so the finger doesn't cover it. */
const FINGER_OFFSET = 62;

const ringDark =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-[#061f1b]";
const ringLight =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-offwhite";

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function SmileLight() {
  const [answers, setAnswers] = useState<LightAnswers>({});
  const [active, setActive] = useState<SecretId | null>(null);
  const [phase, setPhase] = useState<"play" | "lighting" | "done">("play");
  const [touched, setTouched] = useState(false);
  const [from, setFrom] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const svg = useRef<SVGSVGElement>(null);
  const light = useRef<SVGCircleElement>(null);
  const halo = useRef<SVGCircleElement>(null);
  const pos = useRef({ x: 200, y: 180 });
  const frame = useRef(0);
  const timer = useRef(0);
  const secretTitle = useRef<HTMLHeadingElement>(null);
  const showButton = useRef<HTMLButtonElement>(null);

  const answered = secrets.filter((s) => s.id in answers);
  const found = [...answered.map((s) => s.id), ...(active ? [active] : [])];
  const left = secrets.length - answered.length;

  useEffect(() => {
    setFrom(new URLSearchParams(window.location.search).get("from"));
    return () => {
      cancelAnimationFrame(frame.current);
      window.clearTimeout(timer.current);
    };
  }, []);

  const moveLight = useCallback((x: number, y: number) => {
    pos.current = { x, y };
    for (const c of [light.current, halo.current]) {
      c?.setAttribute("cx", x.toFixed(1));
      c?.setAttribute("cy", y.toFixed(1));
    }
  }, []);

  /** Before the first touch, the light drifts on its own as an invitation. */
  useEffect(() => {
    if (touched || reduce || phase !== "play") return;
    const start = performance.now();
    // Its own handle: stopping the drift must not stop a glide that replaced it.
    let id = 0;
    const drift = (now: number) => {
      const t = (now - start) / 1000;
      moveLight(200 + Math.sin(t * 0.8) * 118, 194 - Math.cos(t * 1.15) * 48);
      id = requestAnimationFrame(drift);
    };
    id = requestAnimationFrame(drift);
    return () => cancelAnimationFrame(id);
  }, [touched, reduce, phase, moveLight]);

  const glideTo = useCallback(
    (x: number, y: number, ms: number, done?: () => void) => {
      cancelAnimationFrame(frame.current);
      if (reduce) {
        moveLight(x, y);
        done?.();
        return;
      }
      const a = { ...pos.current };
      const start = performance.now();
      const tick = (now: number) => {
        const p = clamp((now - start) / ms, 0, 1);
        const e = 1 - Math.pow(1 - p, 3);
        moveLight(a.x + (x - a.x) * e, a.y + (y - a.y) * e);
        if (p < 1) frame.current = requestAnimationFrame(tick);
        else done?.();
      };
      frame.current = requestAnimationFrame(tick);
    },
    [moveLight, reduce],
  );

  const find = (id: SecretId) => {
    setActive(id);
    navigator.vibrate?.(18);
    glideTo(SPOTS[id].x, SPOTS[id].y, 220);
  };

  /** Moves the light by hand, and checks whether it has landed on something. */
  const explore = (x: number, y: number) => {
    if (phase !== "play") return;
    setTouched(true);
    // While a question is open the light stays on what was found.
    if (active) return;
    cancelAnimationFrame(frame.current);
    moveLight(
      clamp(x, VIEW.x, VIEW.x + VIEW.w),
      clamp(y, VIEW.y, VIEW.y + VIEW.h),
    );
    const hit = secrets.find(
      (s) =>
        !(s.id in answers) &&
        Math.hypot(SPOTS[s.id].x - pos.current.x, SPOTS[s.id].y - pos.current.y) <
          FIND_DISTANCE,
    );
    if (hit) find(hit.id);
  };

  const onPointer = (e: PointerEvent<HTMLDivElement>) => {
    const m = svg.current?.getScreenCTM();
    if (!m) return;
    const lift = e.pointerType === "touch" ? FINGER_OFFSET : 0;
    const p = new DOMPoint(e.clientX, e.clientY - lift).matrixTransform(m.inverse());
    explore(p.x, p.y);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = 14;
    const d = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    }[e.key];
    if (!d) return;
    e.preventDefault();
    explore(pos.current.x + d[0], pos.current.y + d[1]);
  };

  const showOne = () => {
    const next = secrets.find((s) => !(s.id in answers));
    if (!next) return;
    setTouched(true);
    glideTo(SPOTS[next.id].x, SPOTS[next.id].y, 900, () => find(next.id));
  };

  /** Lights on: the beam grows until the whole mouth is lit. */
  const finish = () => {
    setPhase("lighting");
    cancelAnimationFrame(frame.current);
    const end = () => {
      setPhase("done");
      window.scrollTo(0, 0);
    };
    if (reduce) return end();
    const start = performance.now();
    const a = { ...pos.current };
    const grow = (now: number) => {
      const p = clamp((now - start) / 1300, 0, 1);
      const e = p * p * (3 - 2 * p);
      moveLight(a.x + (200 - a.x) * e, a.y + (186 - a.y) * e);
      light.current?.setAttribute("r", String(LIGHT_RADIUS + e * 420));
      if (p < 1) frame.current = requestAnimationFrame(grow);
      else timer.current = window.setTimeout(end, 500);
    };
    frame.current = requestAnimationFrame(grow);
  };

  const reply = (yes: boolean) => {
    if (!active) return;
    const next = { ...answers, [active]: yes };
    setAnswers(next);
    setActive(null);
    if (Object.keys(next).length === secrets.length) finish();
    else requestAnimationFrame(() => showButton.current?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    if (active) secretTitle.current?.focus({ preventScroll: true });
  }, [active]);

  const restart = () => {
    setAnswers({});
    setActive(null);
    setTouched(false);
    setPhase("play");
  };

  if (phase === "done") {
    return <Summary answers={answers} from={from} onRestart={restart} />;
  }

  const secret = secrets.find((s) => s.id === active);

  return (
    <main className="flex h-dvh min-h-[500px] flex-col overflow-hidden bg-[#061f1b] text-offwhite">
      <div className="mx-auto flex min-h-0 w-full max-w-[34rem] flex-1 flex-col px-5 pb-5 pt-4">
        <header className="flex items-center justify-between">
          <Link href="/" className={cn("-ml-1 block w-[116px]", ringDark)}>
            <Image
              src="/biolume-logo-white.png"
              alt="Biolume Dental Care, home"
              width={1400}
              height={367}
              priority
              className="h-auto w-full"
            />
          </Link>
          <div className="flex gap-1.5">
            <span className="sr-only" role="status">
              {answered.length} of {secrets.length} found
            </span>
            {secrets.map((s, i) => (
              <Sparkle
                key={s.id}
                size={18}
                strokeWidth={1.6}
                className={cn(
                  "transition-colors duration-500",
                  i < found.length ? "text-offwhite" : "text-mint/35",
                )}
              />
            ))}
          </div>
        </header>

        <h1 className="mt-4 text-balance text-[clamp(1.55rem,7vw,2.1rem)] font-semibold leading-[1.15] [@media(max-height:620px)]:mt-3 [@media(max-height:620px)]:text-[1.2rem]">
          Your mirror doesn&rsquo;t show you everything
        </h1>

        <div
          role="application"
          aria-label="A dark mouth with five hidden problems. Use the arrow keys to move the light, or the Show me one button."
          tabIndex={0}
          onPointerDown={onPointer}
          onPointerMove={onPointer}
          onKeyDown={onKeyDown}
          className={cn(
            "-mx-5 mt-2 min-h-0 flex-1 cursor-none touch-none select-none",
            ringDark,
          )}
        >
          <DarkMouth
            ref={svg}
            lightRef={light}
            haloRef={halo}
            found={found}
            className="h-full w-full overflow-visible"
          />
        </div>

        <div className="relative z-10 flex h-[216px] shrink-0 flex-col justify-end">
          {secret ? (
            <motion.div
              key={secret.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-offwhite p-4 text-plum"
            >
              <div aria-live="polite">
                <h2
                  ref={secretTitle}
                  tabIndex={-1}
                  className="text-[18px] font-bold leading-tight text-teal outline-none"
                >{secret.name}</h2>
                <p className="mt-1 text-[14.5px] leading-snug">{secret.fact}</p>
                <p className="mt-2.5 text-[16px] font-bold leading-snug">{secret.question}</p>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => reply(true)}
                  className={cn(
                    "min-h-12 cursor-pointer bg-teal text-[16px] font-semibold text-offwhite active:opacity-90",
                    ringLight,
                  )}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => reply(false)}
                  className={cn(
                    "min-h-12 cursor-pointer border border-teal text-[16px] font-semibold text-teal active:bg-teal/10",
                    ringLight,
                  )}
                >
                  No
                </button>
              </div>
            </motion.div>
          ) : phase === "play" ? (
            <div>
              <p className="text-[17px] leading-snug">
                {answered.length === 0
                  ? "Five problems are hiding in here. Drag the light to find them."
                  : left === 1
                    ? "One more, somewhere in the dark."
                    : `${left} more to find. Keep looking.`}
              </p>
              <div className="mt-4 grid auto-cols-fr grid-flow-col gap-2.5">
                <button
                  ref={showButton}
                  type="button"
                  onClick={showOne}
                  className={cn(
                    "min-h-12 cursor-pointer border border-mint/70 px-3 text-[15px] font-semibold text-offwhite active:bg-mint/15",
                    ringDark,
                  )}
                >
                  Show me one
                </button>
                {answered.length >= 2 && (
                  <button
                    type="button"
                    onClick={finish}
                    className={cn(
                      "min-h-12 cursor-pointer bg-offwhite px-3 text-[15px] font-semibold text-teal active:opacity-90",
                      ringDark,
                    )}
                  >
                    Turn on the lights
                  </button>
                )}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}

function Summary({
  answers,
  from,
  onRestart,
}: {
  answers: LightAnswers;
  from: string | null;
  onRestart: () => void;
}) {
  const reduce = useReducedMotion();
  const heading = useRef<HTMLHeadingElement>(null);
  const yes = yesSecrets(answers);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.main
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-dvh bg-offwhite text-plum"
    >
      <div className="mx-auto w-full max-w-[34rem] px-5 pb-10 pt-5">
        <Link href="/" className={cn("-ml-1.5 block w-[132px]", ringLight)}>
          <Image
            src="/biolume-logo.png"
            alt="Biolume Dental Care, home"
            width={1400}
            height={368}
            className="h-auto w-full"
          />
        </Link>

        <h1
          ref={heading}
          tabIndex={-1}
          className="mt-7 text-balance text-[29px] font-semibold leading-[1.15] text-teal outline-none"
        >
          {yes.length === 0
            ? "None of those sounded like you. Good."
            : yes.length === 1
              ? "One of those sounded like you"
              : `${["Two", "Three", "Four", "All five"][yes.length - 2]} of those sounded like you`}
        </h1>
        <p className="mt-3 text-[16.5px] leading-relaxed">
          {yes.length === 0
            ? "Many dental problems are quiet at first, so a check-up still makes sense. You’ll see your own teeth on a screen, the way we see them."
            : "That doesn’t mean something is wrong. It means it’s worth a proper look, and you’ll see it on a screen with us."}
        </p>

        {yes.length > 0 && (
          <ul className="mt-6 border-t border-plum/20">
            {yes.map((s) => (
              <li key={s.id} className="flex gap-3.5 border-b border-plum/20 py-4">
                <Sparkle size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-teal" />
                <div>
                  <h2 className="text-[17px] font-bold leading-snug text-teal">{s.yes}</h2>
                  <p className="mt-1 text-[15.5px] leading-relaxed">{s.visit}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 grid gap-3">
          <a
            href={lightWhatsappLink(answers, from)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex min-h-14 items-center justify-center gap-2.5 border border-teal bg-teal px-5 text-[17px] font-semibold text-offwhite active:opacity-90",
              ringLight,
            )}
          >
            <MessageCircle size={19} strokeWidth={1.7} aria-hidden />
            Book a check-up on WhatsApp
          </a>
          <a
            href={doctor.phoneHref}
            className={cn(
              "flex min-h-14 items-center justify-center gap-2.5 border border-teal px-5 text-[17px] font-semibold text-teal active:bg-teal/5",
              ringLight,
            )}
          >
            <Phone size={18} strokeWidth={1.7} aria-hidden />
            Call instead
          </a>
        </div>
        <p className="mt-3 text-[13.5px] leading-relaxed text-plum/85">
          WhatsApp opens with your answers filled in. Nothing is sent until you press send.
        </p>

        <section className="mt-7 flex items-center gap-4 border-y border-plum/20 py-5">
          {/* Full-length portrait, cropped to head and shoulders */}
          <div className="h-[90px] w-[76px] shrink-0 overflow-hidden">
            <Image
              src={doctor.photo}
              alt={doctor.photoAlt}
              width={853}
              height={1280}
              sizes="220px"
              className="h-auto w-full origin-[50%_10%] scale-[2.3]"
            />
          </div>
          <div className="text-[15px] leading-snug">
            <p className="text-[17px] font-semibold text-teal">
              {doctor.fullName}, {doctor.suffix}
            </p>
            <p className="mt-1">{doctor.specialization}</p>
            <a
              href={doctor.directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "-mb-2 inline-flex min-h-11 items-center gap-1.5 font-semibold text-teal underline underline-offset-4",
                ringLight,
              )}
            >
              <MapPin size={15} strokeWidth={1.8} aria-hidden />
              Above Zudio, Sector 19D, Vashi
            </a>
          </div>
        </section>

        <Link
          href="/smile-check/"
          className={cn(
            "flex min-h-14 items-center justify-between gap-4 border-b border-plum/20 py-4 text-[16px] font-semibold leading-snug text-teal",
            ringLight,
          )}
        >
          Something hurts right now? Take the Smile Check
          <ArrowRight size={18} strokeWidth={1.7} aria-hidden className="shrink-0" />
        </Link>

        <button
          type="button"
          onClick={onRestart}
          className={cn(
            "mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 text-[15px] font-semibold text-teal underline underline-offset-4",
            ringLight,
          )}
        >
          <RotateCcw size={15} strokeWidth={1.8} aria-hidden />
          Look again
        </button>
        <p className="mt-3 text-[13.5px] leading-relaxed text-plum/85">
          This is general information, not a diagnosis. Only an examination can tell you
          what&rsquo;s going on.
        </p>
      </div>
    </motion.main>
  );
}
