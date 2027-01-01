import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

/** Homepage invitation to the Smile Check, for visitors who didn't scan the banner. */
export function SmileCheckBand() {
  return (
    <section className="surface-warm-mint border-t border-plum/10 py-14 md:py-20">
      <Reveal className="container-x flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-balance text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-[1.2] text-teal">
            Not sure if it needs a dentist?
          </h2>
          <p className="mt-3 text-pretty text-[16px] leading-relaxed">
            Tap where it bothers you and answer a few questions. In about a minute
            you&rsquo;ll see what it could be and how soon to have it looked at.
          </p>
        </div>
        <Link
          href="/smile-check/"
          className="inline-flex min-h-14 w-fit shrink-0 items-center gap-3 border border-teal bg-teal px-7 text-[16px] font-semibold text-offwhite transition-colors duration-300 hover:bg-transparent hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-offwhite"
        >
          Take the Smile Check
          <ArrowRight size={18} strokeWidth={1.8} aria-hidden />
        </Link>
      </Reveal>
    </section>
  );
}
