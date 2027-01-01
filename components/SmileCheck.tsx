"use client";

/*
 * Smile Check: the destination of the QR code on the clinic banner.
 *
 * Phone-first, no typing, nothing stored and nothing sent until the
 * person presses a contact button. Questions, results and the WhatsApp
 * message live in lib/smileCheck.ts.
 */

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from "lucide-react";
import { doctor } from "@/lib/doctor";
import {
  dates,
  details,
  durations,
  flagOptions,
  getResult,
  goals,
  holdings,
  otherAreas,
  stepsFor,
  summarise,
  symptoms,
  toothLabel,
  whatsappLink,
  type Answers,
  type AreaId,
  type Option,
  type Path,
} from "@/lib/smileCheck";
import { cn } from "@/lib/utils";
import { MouthMap } from "./MouthMap";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-offwhite";

const HOSPITAL_SEARCH =
  "https://www.google.com/maps/search/?api=1&query=hospital+emergency+near+me";

export function SmileCheck() {
  const [answers, setAnswers] = useState<Answers>({});
  const [index, setIndex] = useState(0);
  const [from, setFrom] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const reduce = useReducedMotion();

  const steps = stepsFor(answers);
  const step = steps[Math.min(index, steps.length - 1)];

  useEffect(() => {
    setFrom(new URLSearchParams(window.location.search).get("from"));
  }, []);

  /*
   * Each question is a history entry, so the phone's own back button goes
   * back one question instead of leaving the page.
   */
  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      moved.current = true;
      setIndex(Number(e.state?.smileStep) || 0);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, [index, answers.path]);

  const goTo = useCallback((next: number) => {
    moved.current = true;
    window.history.pushState({ smileStep: next }, "");
    setIndex(next);
  }, []);

  const answer = (patch: Partial<Answers>) => {
    setAnswers((a) => ({ ...a, ...patch }));
    goTo(index + 1);
  };

  const restart = () => {
    setAnswers({});
    goTo(0);
  };

  const questionCount = steps.length - 2;

  return (
    <main className="min-h-dvh bg-offwhite text-plum">
      <div className="mx-auto flex min-h-dvh w-full max-w-[30rem] flex-col px-5 pb-10 pt-5 sm:px-7 sm:pt-8">
        <header className="flex h-11 items-center justify-between">
          <Link href="/" className={cn("-ml-1.5 block w-[132px]", focusRing)}>
            <Image
              src="/biolume-logo.png"
              alt="Biolume Dental Care, home"
              width={1400}
              height={368}
              priority
              className="h-auto w-full"
            />
          </Link>
          {step !== "start" && (
            <button
              type="button"
              onClick={() => window.history.back()}
              className={cn(
                "-mr-2 flex min-h-11 cursor-pointer items-center gap-1.5 px-2 text-[14px] font-semibold text-teal",
                focusRing,
              )}
            >
              <ArrowLeft size={16} strokeWidth={1.8} aria-hidden />
              Back
            </button>
          )}
        </header>

        {step !== "start" && step !== "result" && (
          <div className="mt-4 flex items-center gap-1.5">
            <span className="sr-only">
              Question {index} of {questionCount}
            </span>
            {Array.from({ length: questionCount }, (_, i) => (
              <span
                key={i}
                aria-hidden
                className={cn("h-[3px] flex-1", i < index ? "bg-teal" : "bg-ash")}
              />
            ))}
          </div>
        )}

        <motion.div
          key={step}
          initial={reduce || !moved.current ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-1 flex-col"
        >
          {step === "start" && (
            <Start
              headingRef={headingRef}
              onPick={(path) => {
                setAnswers({ path });
                goTo(1);
              }}
            />
          )}

          {step === "area" && (
            <AreaQuestion
              headingRef={headingRef}
              answers={answers}
              onTooth={(toothIndex) =>
                setAnswers((a) => ({
                  ...a,
                  area: "tooth",
                  toothIndex,
                  // Keep the symptom only if it was already about a tooth.
                  symptom: a.area === "tooth" ? a.symptom : undefined,
                }))
              }
              onNext={() => goTo(index + 1)}
              onArea={(area) =>
                answer({ area, toothIndex: undefined, symptom: undefined, flags: undefined })
              }
            />
          )}

          {step === "symptom" && answers.area && (
            <Question
              headingRef={headingRef}
              title={answers.area === "gums" ? "What are your gums doing?" : "What's it like?"}
              options={symptoms[answers.area]}
              value={answers.symptom}
              onPick={(symptom) =>
                answer(
                  symptom === "overdue"
                    ? { symptom, duration: undefined, flags: undefined }
                    : { symptom },
                )
              }
            />
          )}

          {step === "duration" && (
            <Question
              headingRef={headingRef}
              title="How long has it been going on?"
              options={durations}
              value={answers.duration}
              onPick={(duration) => answer({ duration })}
            />
          )}

          {step === "flags" && (
            <FlagsQuestion
              headingRef={headingRef}
              options={flagOptions(answers.area)}
              value={answers.flags ?? []}
              onDone={(flags) => answer({ flags })}
            />
          )}

          {step === "goal" && (
            <Question
              headingRef={headingRef}
              title="What would you change?"
              options={goals}
              value={answers.goal}
              onPick={(goal) => answer({ goal, detail: undefined })}
            />
          )}

          {step === "detail" && answers.goal && (
            <Question
              headingRef={headingRef}
              title={details[answers.goal].question}
              options={details[answers.goal].options}
              value={answers.detail}
              onPick={(detail) => answer({ detail })}
            />
          )}

          {step === "date" && (
            <Question
              headingRef={headingRef}
              title="Is there a date you have in mind?"
              note="A wedding, a trip, an interview."
              options={dates}
              value={answers.date}
              onPick={(date) => answer({ date })}
            />
          )}

          {step === "holding" && (
            <Question
              headingRef={headingRef}
              title="What's held you back so far?"
              options={holdings}
              value={answers.holding}
              onPick={(holding) => answer({ holding })}
            />
          )}

          {step === "result" && (
            <ResultView
              headingRef={headingRef}
              answers={answers}
              from={from}
              onRestart={restart}
            />
          )}
        </motion.div>
      </div>
    </main>
  );
}

type HeadingRef = React.RefObject<HTMLHeadingElement>;

/* ------------------------------------------------------------------ */
/* Screens                                                            */
/* ------------------------------------------------------------------ */

function Start({
  headingRef,
  onPick,
}: {
  headingRef: HeadingRef;
  onPick: (path: Path) => void;
}) {
  return (
    <>
      <div className="-mx-5 mt-3 bg-teal px-5 py-4 sm:mx-0 sm:py-6">
        <MouthMap className="max-w-[260px] sm:max-w-[300px]">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="text-balance text-[23px] font-semibold leading-[1.2] text-offwhite sm:text-[25px] outline-none"
          >
            What&rsquo;s on your mind about your teeth?
          </h1>
        </MouthMap>
      </div>

      <p className="mt-4 text-[16px] leading-relaxed text-plum">
        Answer a few quick questions. See what it could be, and how soon to get it
        looked at.
      </p>

      <div className="mt-4 grid gap-3">
        <button
          type="button"
          onClick={() => onPick("hurts")}
          className={cn(
            "flex min-h-16 cursor-pointer items-center justify-between gap-4 border border-teal bg-teal px-5 py-4 text-left text-[17px] font-semibold text-offwhite transition-opacity active:opacity-90",
            focusRing,
          )}
        >
          Something hurts or feels wrong
          <ArrowRight size={20} strokeWidth={1.8} aria-hidden className="shrink-0" />
        </button>
        <button
          type="button"
          onClick={() => onPick("smile")}
          className={cn(
            "flex min-h-16 cursor-pointer items-center justify-between gap-4 border border-teal px-5 py-4 text-left text-[17px] font-semibold text-teal transition-colors active:bg-teal/5",
            focusRing,
          )}
        >
          I&rsquo;d like to change my smile
          <ArrowRight size={20} strokeWidth={1.8} aria-hidden className="shrink-0" />
        </button>
      </div>

      <p className="mt-5 text-[13.5px] leading-relaxed text-plum/85">
        No typing and no sign-up. We don&rsquo;t see your answers unless you send them
        to us. This is a guide, not a diagnosis.
      </p>
    </>
  );
}

function StepHeading({
  headingRef,
  id,
  children,
  note,
}: {
  headingRef: HeadingRef;
  id?: string;
  children: ReactNode;
  note?: string;
}) {
  return (
    <div className="mt-7">
      <h1
        ref={headingRef}
        id={id}
        tabIndex={-1}
        className="text-balance text-[26px] font-semibold leading-[1.2] text-teal outline-none"
      >
        {children}
      </h1>
      {note && <p className="mt-2 text-[15px] leading-relaxed text-plum/90">{note}</p>}
    </div>
  );
}

function Question({
  headingRef,
  title,
  note,
  options,
  value,
  onPick,
}: {
  headingRef: HeadingRef;
  title: string;
  note?: string;
  options: Option[];
  value?: string;
  onPick: (id: string) => void;
}) {
  return (
    <>
      <StepHeading headingRef={headingRef} note={note}>
        {title}
      </StepHeading>
      <ul className="mt-6 border-t border-plum/20">
        {options.map((o) => (
          <li key={o.id} className="border-b border-plum/20">
            <button
              type="button"
              onClick={() => onPick(o.id)}
              className={cn(
                "flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 px-1 py-3.5 text-left text-[17px] leading-snug transition-colors active:bg-teal/10 [@media(hover:hover)]:hover:text-teal",
                value === o.id ? "font-semibold text-teal" : "text-plum",
                focusRing,
              )}
            >
              <span>
                {o.label}
                {o.hint && (
                  <span className="mt-0.5 block text-[14px] font-normal text-plum/85">
                    {o.hint}
                  </span>
                )}
              </span>
              {value === o.id ? (
                <>
                  <span className="sr-only">(your last answer)</span>
                  <Check size={18} strokeWidth={2} aria-hidden className="shrink-0" />
                </>
              ) : (
                <ArrowRight
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden
                  className="shrink-0 text-teal/60"
                />
              )}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function AreaQuestion({
  headingRef,
  answers,
  onTooth,
  onNext,
  onArea,
}: {
  headingRef: HeadingRef;
  answers: Answers;
  onTooth: (index: number) => void;
  onNext: () => void;
  onArea: (area: AreaId) => void;
}) {
  const { toothIndex } = answers;
  const picked = toothIndex !== undefined;
  return (
    <>
      <StepHeading headingRef={headingRef} id="area-title">
        Tap where it bothers you
      </StepHeading>

      <div className="-mx-5 mt-5 bg-teal px-5 py-5 sm:mx-0">
        <MouthMap
          selected={toothIndex}
          onSelect={onTooth}
          labelledBy="area-title"
          className="max-w-[320px]"
        >
          <p
            aria-live="polite"
            className="text-balance text-[18px] font-semibold leading-snug text-offwhite"
          >
            {picked ? toothLabel(toothIndex) : "Like looking in a mirror"}
          </p>
          <button
            type="button"
            onClick={onNext}
            disabled={!picked}
            className={cn(
              "pointer-events-auto mt-3 inline-flex min-h-12 cursor-pointer items-center gap-2 bg-offwhite px-6 text-[16px] font-semibold text-teal active:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-teal",
              !picked && "invisible",
            )}
          >
            Next
            <ArrowRight size={17} strokeWidth={1.8} aria-hidden />
          </button>
        </MouthMap>
      </div>

      <h2 className="mt-6 text-[16px] font-semibold text-plum">Not a tooth?</h2>
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        {otherAreas.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => onArea(o.id as AreaId)}
            className={cn(
              "min-h-[52px] cursor-pointer border px-3 py-2.5 text-[15px] font-semibold leading-snug text-teal transition-colors active:bg-teal/10",
              answers.area === o.id ? "border-teal bg-teal/10" : "border-teal/50",
              focusRing,
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </>
  );
}

function FlagsQuestion({
  headingRef,
  options,
  value,
  onDone,
}: {
  headingRef: HeadingRef;
  options: Option[];
  value: string[];
  onDone: (flags: string[]) => void;
}) {
  const [flags, setFlags] = useState(value);
  const toggle = (id: string) =>
    setFlags((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  return (
    <>
      <StepHeading headingRef={headingRef} id="flags-title" note="Tick any that apply.">
        Is any of this happening right now?
      </StepHeading>
      <div
        role="group"
        aria-labelledby="flags-title"
        className="mt-6 border-t border-plum/20"
      >
        {options.map((o) => {
          const on = flags.includes(o.id);
          return (
            <label
              key={o.id}
              className="flex min-h-[56px] cursor-pointer items-center gap-4 border-b border-plum/20 px-1 py-3 text-[17px] leading-snug focus-within:ring-2 focus-within:ring-teal"
            >
              <input
                type="checkbox"
                checked={on}
                onChange={() => toggle(o.id)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center border-2 border-teal transition-colors",
                  on && "bg-teal text-offwhite",
                )}
              >
                {on && <Check size={16} strokeWidth={2.6} />}
              </span>
              <span className={cn(on && "font-semibold text-teal")}>{o.label}</span>
            </label>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => onDone(flags)}
        className={cn(
          "mt-6 flex min-h-14 w-full cursor-pointer items-center justify-center gap-2.5 bg-teal px-6 text-[17px] font-semibold text-offwhite active:opacity-90",
          focusRing,
        )}
      >
        {flags.length ? "See my result" : "None of these, see my result"}
        <ArrowRight size={18} strokeWidth={1.8} aria-hidden />
      </button>
    </>
  );
}

function ResultView({
  headingRef,
  answers,
  from,
  onRestart,
}: {
  headingRef: HeadingRef;
  answers: Answers;
  from: string | null;
  onRestart: () => void;
}) {
  const result = getResult(answers);
  const hospital = result.urgency === "hospital";
  const callFirst = result.urgency === "today";

  const whatsapp = (
    <ContactButton
      key="whatsapp"
      href={whatsappLink(answers, from)}
      external
      solid={!callFirst}
      icon={<MessageCircle size={19} strokeWidth={1.7} aria-hidden />}
    >
      {callFirst ? "WhatsApp instead" : "Book on WhatsApp"}
    </ContactButton>
  );
  const call = (
    <ContactButton
      key="call"
      href={doctor.phoneHref}
      solid={callFirst}
      icon={<Phone size={18} strokeWidth={1.7} aria-hidden />}
    >
      {callFirst ? "Call the clinic" : "Call instead"}
    </ContactButton>
  );

  return (
    <>
      <section className="-mx-5 mt-4 bg-teal px-5 pb-7 pt-6 text-offwhite sm:mx-0 sm:px-7">
        <p className="inline-block bg-offwhite px-3 py-1.5 text-[14px] font-bold text-teal">
          {result.urgencyLabel}
        </p>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="mt-4 text-balance text-[27px] font-semibold leading-[1.2] outline-none"
        >
          {result.title}
        </h1>
        <p className="mt-3 text-[16.5px] leading-relaxed">{result.could}</p>
      </section>

      {result.notes.length > 0 && (
        <div className="mt-5 space-y-3 text-[16px] leading-relaxed">
          {result.notes.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>
      )}

      {hospital ? (
        <div className="mt-6 grid gap-3">
          <ContactButton
            href="tel:112"
            solid
            icon={<Phone size={18} strokeWidth={1.7} aria-hidden />}
          >
            Call 112
          </ContactButton>
          <ContactButton
            href={HOSPITAL_SEARCH}
            external
            icon={<MapPin size={18} strokeWidth={1.7} aria-hidden />}
          >
            Find a hospital near me
          </ContactButton>
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-3">{callFirst ? [call, whatsapp] : [whatsapp, call]}</div>
          <p className="mt-3 text-[13.5px] leading-relaxed text-plum/85">
            WhatsApp opens with your answers filled in. Nothing is sent until you press
            send.
          </p>

          <Section title="At your visit">
            <ul className="space-y-2.5">
              {result.visit.map((v) => (
                <li key={v} className="flex gap-3">
                  <Check
                    size={18}
                    strokeWidth={2}
                    aria-hidden
                    className="mt-1 shrink-0 text-teal"
                  />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </Section>

          {result.meanwhile && (
            <Section title="Until then">
              <p>{result.meanwhile}</p>
            </Section>
          )}

          <section className="mt-8 flex items-center gap-4 border-y border-plum/20 py-5">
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
                  focusRing,
                )}
              >
                <MapPin size={15} strokeWidth={1.8} aria-hidden />
                Above Zudio, Sector 19D, Vashi
              </a>
            </div>
          </section>

          {result.link && (
            <Link
              href={result.link.href}
              className={cn(
                "flex min-h-14 items-center justify-between gap-4 border-b border-plum/20 py-4 text-[16px] font-semibold leading-snug text-teal",
                focusRing,
              )}
            >
              {result.link.label}
              <ArrowUpRight size={18} strokeWidth={1.7} aria-hidden className="shrink-0" />
            </Link>
          )}

          <Section title="Your answers">
            <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2">
              {summarise(answers).map((r) => (
                <div key={r.label} className="contents">
                  <dt className="text-plum/85">{r.label}</dt>
                  <dd className="font-semibold">{r.value}</dd>
                </div>
              ))}
            </dl>
          </Section>
        </>
      )}

      <button
        type="button"
        onClick={onRestart}
        className={cn(
          "mt-7 inline-flex min-h-11 w-fit cursor-pointer items-center gap-2 text-[15px] font-semibold text-teal underline underline-offset-4",
          focusRing,
        )}
      >
        <RotateCcw size={15} strokeWidth={1.8} aria-hidden />
        Start again
      </button>
      <p className="mt-4 text-[13.5px] leading-relaxed text-plum/85">
        This is general guidance based on what you tapped. It isn&rsquo;t a diagnosis, and
        it can&rsquo;t replace an examination. If you&rsquo;re worried, get seen sooner.
      </p>
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8 text-[16px] leading-relaxed">
      <h2 className="mb-3 text-[19px] font-semibold text-teal">{title}</h2>
      {children}
    </section>
  );
}

function ContactButton({
  href,
  icon,
  solid,
  external,
  children,
}: {
  href: string;
  icon: ReactNode;
  solid?: boolean;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "flex min-h-14 items-center justify-center gap-2.5 border border-teal px-5 text-[17px] font-semibold active:opacity-90",
        solid ? "bg-teal text-offwhite" : "text-teal",
        focusRing,
      )}
    >
      {icon}
      {children}
    </a>
  );
}
