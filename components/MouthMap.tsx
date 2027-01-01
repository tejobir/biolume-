"use client";

import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { toothLabel } from "@/lib/smileCheck";
import { cn } from "@/lib/utils";

/*
 * Mouth map: 32 teeth drawn around an open mouth, seen as in a mirror.
 * Decorative by default. Pass onSelect and it becomes a radio group:
 * tap a tooth, or use the arrow keys.
 */

const W = 340;
const H = 372;
const RX = 138;
const RY = 154;

/** Tooth widths from the middle of the mouth to the back. */
const WIDTHS = [26, 23, 24, 23, 23, 29, 28, 25];
const GAP = 2.5;

type Tooth = { x: number; y: number; angle: number; w: number; d: number; molar: boolean };

// Rounded so the server and the browser print identical numbers.
const r2 = (n: number) => Math.round(n * 100) / 100;

/** Places teeth by distance along the ellipse, outwards from the middle. */
function buildTeeth(): Tooth[] {
  const quarter: { t: number; w: number; d: number; molar: boolean }[] = [];
  let t = 0;
  const advance = (distance: number) => {
    let left = distance;
    while (left > 0) {
      const step = Math.min(0.5, left);
      t += step / Math.hypot(RX * Math.cos(t), RY * Math.sin(t));
      left -= step;
    }
  };
  advance(GAP / 2);
  WIDTHS.forEach((w, i) => {
    advance(w / 2);
    quarter.push({ t, w, d: i < 3 ? 29 : 32, molar: i > 4 });
    advance(w / 2 + GAP);
  });

  const place = (side: 1 | -1, row: 1 | -1) =>
    quarter.map(({ t: a, w, d, molar }) => {
      const x = side * RX * Math.sin(a);
      const y = row * RY * Math.cos(a);
      // Outward normal of the ellipse, so each tooth faces the centre.
      const nx = x / (RX * RX);
      const ny = y / (RY * RY);
      return {
        x: r2(W / 2 + x),
        y: r2(H / 2 + y),
        angle: r2((Math.atan2(ny, nx) * 180) / Math.PI + 90),
        w,
        d,
        molar,
      };
    });

  return [
    ...place(-1, -1).reverse(),
    ...place(1, -1),
    ...place(-1, 1).reverse(),
    ...place(1, 1),
  ];
}

const teeth = buildTeeth();

export function MouthMap({
  selected,
  onSelect,
  labelledBy,
  children,
  className,
}: {
  selected?: number;
  onSelect?: (index: number) => void;
  labelledBy?: string;
  children?: ReactNode;
  className?: string;
}) {
  const refs = useRef<(SVGGElement | null)[]>([]);
  const interactive = !!onSelect;
  // Only one tooth sits in the tab order; arrows move between the rest.
  const tabStop = selected ?? 7;

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const col = i % 16;
    const row = i - col;
    let next: number | undefined;
    if (e.key === "ArrowRight") next = row + ((col + 1) % 16);
    if (e.key === "ArrowLeft") next = row + ((col + 15) % 16);
    if (e.key === "ArrowUp" || e.key === "ArrowDown") next = (i + 16) % 32;
    if (e.key === " " || e.key === "Enter") next = i;
    if (next === undefined) return;
    e.preventDefault();
    onSelect?.(next);
    refs.current[next]?.focus();
  };

  return (
    <div className={cn("relative mx-auto w-full max-w-[340px]", className)}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full touch-manipulation"
        {...(interactive
          ? { role: "radiogroup", "aria-labelledby": labelledBy }
          : { "aria-hidden": true })}
      >
        {teeth.map((t, i) => {
          const isSelected = selected === i;
          return (
            <g
              key={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              transform={`translate(${t.x} ${t.y}) rotate(${t.angle})`}
              className={cn(interactive && "group cursor-pointer outline-none")}
              {...(interactive
                ? {
                    role: "radio",
                    "aria-checked": isSelected,
                    "aria-label": `${toothLabel(i)}, tooth ${
                      i % 16 < 8 ? 8 - (i % 16) : (i % 16) - 7
                    } from the middle`,
                    tabIndex: i === tabStop ? 0 : -1,
                    onClick: () => onSelect(i),
                    onKeyDown: (e: KeyboardEvent) => onKeyDown(e, i),
                  }
                : {})}
            >
              {/* Larger invisible target, so thumbs don't have to be exact */}
              {interactive && (
                <rect
                  x={-t.w / 2 - GAP / 2}
                  y={-t.d / 2 - 4}
                  width={t.w + GAP}
                  height={t.d + 16}
                  fill="transparent"
                />
              )}
              <rect
                x={-t.w / 2}
                y={-t.d / 2}
                width={t.w}
                height={t.d}
                rx={t.molar ? 8 : 9}
                className={cn(
                  "transition-[fill,stroke] duration-200",
                  "stroke-transparent [stroke-width:3]",
                  // Once a tooth is picked, the others step back.
                  selected === undefined || isSelected
                    ? "fill-offwhite"
                    : "fill-offwhite/40",
                  isSelected && "stroke-offwhite [stroke-width:5]",
                  interactive &&
                    "group-focus-visible:stroke-mint [@media(hover:hover)]:group-hover:stroke-mint",
                )}
              />
              {t.molar && (
                <path
                  d="M-5 0H5M0 -5V5"
                  className={cn(
                    "pointer-events-none [stroke-width:1.4]",
                    isSelected ? "stroke-teal" : "stroke-teal/30",
                  )}
                  strokeLinecap="round"
                />
              )}
            </g>
          );
        })}
      </svg>
      <div className="pointer-events-none absolute inset-[15%] flex flex-col items-center justify-center text-center">
        {children}
      </div>
    </div>
  );
}
