import { forwardRef, type SVGProps } from "react";
import type { SecretId } from "@/lib/smileLight";

/*
 * The mouth drawn for the Smile Light, seen from the front.
 *
 * It is drawn twice: once as faint outlines in the dark, and once fully
 * lit behind a soft round mask. Moving the mask moves the light. The
 * parent moves it directly through the circle refs, so dragging never
 * waits for a React render.
 */

export const VIEW = { x: 0, y: 42, w: 400, h: 296 };
export const LIGHT_RADIUS = 78;

const CX = 200;
const r1 = (n: number) => Math.round(n * 10) / 10;

type Tooth = { x: number; y: number; w: number; h: number; tilt: number; canine: boolean };

const upperEdge = (x: number) => 187 - 0.0011 * x * x;
const lowerEdge = (x: number) => 222 - 0.0016 * x * x;

/** Lays teeth outwards from the middle. Returns left side, then right. */
function row(widths: number[], heights: number[], edge: (x: number) => number) {
  const build = (side: 1 | -1): Tooth[] => {
    let from = 0.8;
    return widths.map((w, i) => {
      const x = side * (from + w / 2);
      from += w + 1.6;
      return { x: r1(CX + x), y: r1(edge(x)), w, h: heights[i], tilt: r1(-x * 0.07), canine: i === 2 };
    });
  };
  return { left: build(-1), right: build(1) };
}

const upper = row([46, 37, 35, 29, 24, 18], [71, 62, 67, 56, 50, 44], upperEdge);
const lower = row([29, 30, 33, 30, 27, 22], [41, 42, 44, 40, 36, 32], lowerEdge);

function toothPath({ w, h, canine }: Tooth, flat = false) {
  const hw = w / 2;
  const n = hw * 0.87;
  const r = flat ? 2 : Math.min(8, hw * 0.55);
  const shoulder = r1(-h * 0.28);
  const edge =
    canine && !flat
      ? `Q${r1(hw)} -3 ${r1(hw * 0.45)} 3Q0 9 ${r1(-hw * 0.45)} 3Q${r1(-hw)} -3 ${r1(-hw)} ${shoulder}Z`
      : `Q${r1(hw)} 0 ${r1(hw - r)} 0L${r1(-hw + r)} 0Q${r1(-hw)} 0 ${r1(-hw)} ${shoulder}Z`;
  return [
    `M${r1(-n)} ${r1(-h + n * 0.9)}`,
    `Q${r1(-n)} ${-h} 0 ${-h}`,
    `Q${r1(n)} ${-h} ${r1(n)} ${r1(-h + n * 0.9)}`,
    `L${r1(hw)} ${shoulder}`,
    edge,
  ].join("");
}

const place = (t: Tooth, isLower: boolean) =>
  `translate(${t.x} ${t.y}) rotate(${isLower ? -t.tilt : t.tilt})${isLower ? " scale(1 -1)" : ""}`;

/* Teeth that carry a secret */
const crackTooth = upper.left[1];
const betweenA = upper.right[3];
const betweenB = upper.right[2];
const gumTooth = lower.left[2];
const wearTooth = lower.right[2];

/** Where each secret sits, in viewBox units. */
export const SPOTS: Record<SecretId, { x: number; y: number }> = {
  crack: { x: crackTooth.x, y: r1(crackTooth.y - 31) },
  between: { x: r1((betweenA.x + betweenB.x) / 2), y: r1((betweenA.y + betweenB.y) / 2 - 17) },
  gum: { x: gumTooth.x, y: r1(gumTooth.y + 44) },
  tartar: { x: CX, y: 250 },
  wear: { x: wearTooth.x, y: r1(wearTooth.y + 8) },
};

const OPENING = "M30 130C90 98 150 93 200 97C250 93 310 98 370 130C348 226 288 296 200 296C112 296 52 226 30 130Z";
const LIPS =
  "M5 126C62 72 150 46 200 64C250 46 338 72 395 126C374 252 302 330 200 330C98 330 26 252 5 126Z";

const gumBand = (edge: (x: number) => number, offset: number, close: string) => {
  const pts = Array.from({ length: 21 }, (_, i) => {
    const x = -200 + i * 20;
    return `${CX + x} ${r1(edge(x) + offset)}`;
  });
  return `M${pts.join("L")}${close}`;
};
const UPPER_GUM = gumBand(upperEdge, -42, "L400 40L0 40Z");
const LOWER_GUM = gumBand(lowerEdge, 25, "L400 430L0 430Z");

function Outlines() {
  return (
    <g fill="none" stroke="#86ac8e" strokeOpacity={0.2} strokeWidth={1.2}>
      <path d={LIPS} />
      <g clipPath="url(#sl-opening)">
        {[...upper.left, ...upper.right].map((t) => (
          <path key={`u${t.x}`} d={toothPath(t)} transform={place(t, false)} />
        ))}
        {[...lower.left, ...lower.right].map((t) => (
          <path key={`l${t.x}`} d={toothPath(t)} transform={place(t, true)} />
        ))}
      </g>
      <path d={OPENING} />
    </g>
  );
}

function LitMouth() {
  return (
    <>
      <path d={LIPS} fill="url(#sl-lips)" />
      <path d={OPENING} fill="#0a2e28" />
      <g clipPath="url(#sl-opening)">
        <ellipse cx={200} cy={262} rx={112} ry={54} fill="#1f7466" />
        <path d="M200 216V280" stroke="#146155" strokeWidth={3} strokeLinecap="round" />
        <path d={UPPER_GUM} fill="url(#sl-gum)" />
        {[...upper.left, ...upper.right].map((t) => (
          <path
            key={t.x}
            d={toothPath(t)}
            transform={place(t, false)}
            fill="url(#sl-tooth)"
            stroke="#0a2e28"
            strokeOpacity={0.35}
            strokeWidth={1}
          />
        ))}
        <path d={LOWER_GUM} fill="url(#sl-gum)" />
        {[...lower.left, ...lower.right].map((t) => {
          // Worn flat: shorter than its neighbours, with a straight edge.
          const worn = t === wearTooth;
          // Receding gum: the tooth shows further down than the others.
          const long = t === gumTooth;
          const shape = long ? { ...t, h: t.h + 14 } : worn ? { ...t, h: t.h - 10 } : t;
          return (
            <g key={t.x} transform={place(worn ? { ...t, y: t.y + 10 } : t, true)}>
              <path
                d={toothPath(shape, worn)}
                fill="url(#sl-tooth)"
                stroke="#0a2e28"
                strokeOpacity={0.35}
                strokeWidth={1}
              />
              {worn && (
                <rect
                  x={-t.w / 2 + 2}
                  y={-6}
                  width={t.w - 4}
                  height={5}
                  rx={1.5}
                  fill="#b29f8e"
                />
              )}
              {long && (
                <path
                  d={`M${-t.w * 0.39} ${-t.h + 4}Q0 ${-t.h + 12} ${t.w * 0.39} ${-t.h + 4}L${
                    t.w * 0.37
                  } ${-t.h - 5}Q${t.w * 0.3} ${-t.h - 16} 0 ${-t.h - 16}Q${-t.w * 0.3} ${
                    -t.h - 16
                  } ${-t.w * 0.37} ${-t.h - 5}Z`}
                  fill="#b29f8e"
                />
              )}
            </g>
          );
        })}

        {/* Hairline crack */}
        <path
          d="M-3 -58L2 -47L-3 -38L4 -27L0 -17L5 -6"
          transform={place(crackTooth, false)}
          fill="none"
          stroke="#513a32"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Shadow where two teeth touch */}
        <ellipse
          cx={SPOTS.between.x}
          cy={SPOTS.between.y}
          rx={8}
          ry={11}
          fill="url(#sl-decay)"
        />
        {/* Hardened plaque along the lower gum line */}
        <path
          transform="translate(0 -52)"
          d="M171 300Q174 292 181 297Q187 291 192 298Q200 288 208 298Q213 291 219 297Q226 292 229 300Q230 309 221 309Q214 313 208 308Q200 314 192 308Q186 313 179 309Q170 309 171 300Z"
          fill="#b29f8e"
          stroke="#513a32"
          strokeOpacity={0.35}
        />
      </g>
    </>
  );
}

/** Four-point brand sparkle, outline only, centred on 0,0. */
const SPARKLE =
  "M0 -11C.55 -4.4 4.4 -.55 11 0C4.4 .55 .55 4.4 0 11C-.55 4.4 -4.4 .55 -11 0C-4.4 -.55 -.55 -4.4 0 -11Z";

type Props = {
  found: SecretId[];
  lightRef: React.Ref<SVGCircleElement>;
  haloRef: React.Ref<SVGCircleElement>;
} & SVGProps<SVGSVGElement>;

export const DarkMouth = forwardRef<SVGSVGElement, Props>(function DarkMouth(
  { found, lightRef, haloRef, ...svg },
  ref,
) {
  return (
    <svg
      ref={ref}
      viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
      aria-hidden
      {...svg}
    >
      <defs>
        <radialGradient id="sl-beam">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".55" stopColor="#fff" stopOpacity={0.95} />
          <stop offset="1" stopColor="#fff" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="sl-halo">
          <stop offset="0" stopColor="#efeae4" stopOpacity={0.3} />
          <stop offset=".5" stopColor="#86ac8e" stopOpacity={0.14} />
          <stop offset="1" stopColor="#86ac8e" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="sl-decay">
          <stop offset="0" stopColor="#513a32" />
          <stop offset=".5" stopColor="#513a32" stopOpacity={0.75} />
          <stop offset="1" stopColor="#513a32" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="sl-tooth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d3ccc5" />
          <stop offset=".45" stopColor="#efeae4" />
          <stop offset="1" stopColor="#efeae4" />
        </linearGradient>
        <linearGradient id="sl-gum" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6a9a7c" />
          <stop offset="1" stopColor="#86ac8e" />
        </linearGradient>
        <linearGradient id="sl-lips" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b8272" />
          <stop offset="1" stopColor="#146155" />
        </linearGradient>
        <clipPath id="sl-opening">
          <path d={OPENING} />
        </clipPath>
        <mask id="sl-mask" maskUnits="userSpaceOnUse" x={-400} y={-400} width={1200} height={1300}>
          <circle ref={lightRef} cx={200} cy={180} r={LIGHT_RADIUS} fill="url(#sl-beam)" />
        </mask>
      </defs>

      <Outlines />
      <circle ref={haloRef} cx={200} cy={180} r={LIGHT_RADIUS * 1.9} fill="url(#sl-halo)" />
      <g mask="url(#sl-mask)">
        <LitMouth />
      </g>

      {found.map((id) => (
        <g key={id} transform={`translate(${SPOTS[id].x} ${SPOTS[id].y})`}>
          <g className="sl-found">
            {/* Dark under light, so the ring reads on teeth and in the dark */}
            <circle r={21} fill="none" stroke="#061f1b" strokeWidth={5} strokeOpacity={0.55} />
            <circle r={21} fill="none" stroke="#efeae4" strokeWidth={2} />
            <g transform="translate(15 -15)">
              <circle r={10} fill="#146155" />
              <path
                d={SPARKLE}
                transform="scale(.72)"
                fill="none"
                stroke="#efeae4"
                strokeWidth={1.8}
                strokeLinejoin="round"
              />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
});
