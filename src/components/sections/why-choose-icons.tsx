import type { WhyChooseIconId } from "@/data/why";
import styles from "./why-choose-illustrations.module.css";

const ink = "var(--drawing-ink)";
const paper = "var(--drawing-paper)";
const graphite = "var(--drawing-graphite)";
const white = "var(--drawing-white)";

function Impact() {
  return (
    <>
      <g transform="rotate(-13 72 58)">
        <circle cx="72" cy="57" r="34" fill={paper} />
        <ellipse cx="72" cy="57" rx="16" ry="34" />
        <path d="M72 23v68M38 57h68M43 40q29 9 58 0M43 74q29-9 58 0" strokeWidth="1.55" />
      </g>
      <path d="M38 50C12 66 14 80 38 79s62-14 83-33c11-10 4-16-15-13" strokeWidth="2" />
      <g className={styles.satellite}>
        <circle r="5" fill={ink} />
        <circle cx="-1.3" cy="-1.6" r="1.5" fill={white} stroke="none" />
      </g>
      <g className={styles.float}>
        <path d="M91 79h28v17H99l-6 5v-5h-2z" fill={ink} />
        <path d="m97 91 5-5 4 2 7-6m-5 0h5v5" stroke={paper} strokeWidth="1.8" />
      </g>
      <path d="M27 24v8m-4-4h8m85 43v5m-2.5-2.5h5" strokeWidth="1.5" />
    </>
  );
}

function Delivery() {
  return (
    <>
      <path d="M20 86c8 1 5 11 15 10 7 0 7-9 2-10-6-1-8 7-2 10 7 4 16-4 20-10" stroke={graphite} strokeDasharray="2 4" strokeWidth="1.6" />
      <path d="M104 48c9-5 15-11 19-20M21 57l10-6m-5 14 6-3" strokeWidth="1.6" />
      <g className={styles.rocket}>
        <g transform="rotate(36 74 53)">
          <g className={styles.flame}>
            <path d="M66 72q-2 14 8 26 11-14 8-26" fill={ink} />
            <path d="M71 75q0 7 3 12 4-6 3-12" fill={paper} stroke="none" />
          </g>
          <path d="M63 48q-14 6-15 24l15-7m23-17q14 6 15 24l-16-7" fill={graphite} />
          <path d="M63 67C59 49 60 31 74 13c14 14 20 34 12 54Z" fill={paper} />
          <path d="M65 29q9 5 19 0-4-9-10-16-6 8-9 16Z" fill={ink} />
          <circle cx="74" cy="45" r="7.5" fill={graphite} />
          <path d="M70.5 43.5q1-3 4-3" stroke={white} strokeWidth="1.8" />
          <path d="m63 67 23 0-2 6H65Z" fill={ink} />
          <path d="M74 58v8" strokeWidth="1.7" />
        </g>
      </g>
      <path d="m42 21 1.4 4.6L48 27l-4.6 1.4L42 33l-1.4-4.6L36 27l4.6-1.4Z" fill={paper} strokeWidth="1.5" />
      <circle cx="111" cy="68" r="2" fill={graphite} stroke="none" />
    </>
  );
}

function Pricing() {
  return (
    <>
      <g transform="rotate(-8 63 60)">
        <path d="M39 27h55v64l-5-3-5 4-5-4-5 4-5-4-5 4-5-4-5 4-5-4-5 3Z" fill={graphite} />
        <path d="M35 22h55v64l-5-3-5 4-5-4-5 4-5-4-5 4-5-4-5 4-5-4-5 3V22Z" fill={paper} />
        <rect x="45" y="33" width="16" height="4.5" rx=".8" fill={ink} stroke="none" />
        <path d="M45 47h17m10 0h7M45 55h12m15 0h7m-34 9h34" strokeWidth="1.7" />
        <path d="M46 74h8m13 0h11" strokeWidth="2.8" />
      </g>
      <g>
        <circle cx="97" cy="30" r="17" fill={ink} />
        <circle cx="95" cy="28" r="16" fill={white} />
        <path d="M95 15v2m11 11h2m-13 11v2M82 28h2" strokeWidth="1.5" />
        <path d="M95 28l-5 3" />
        <path className={styles.clockHand} d="M95 28v-9" />
        <circle cx="95" cy="28" r="1.8" fill={ink} stroke="none" />
      </g>
      <path d="M81 80v6c0 8 34 8 34 0v-6M81 86v6c0 8 34 8 34 0v-6" fill={graphite} />
      <ellipse cx="98" cy="80" rx="17" ry="5.5" fill={paper} />
      <g className={styles.coin}>
        <path d="M79 72v5c0 8 34 8 34 0v-5" fill={graphite} />
        <ellipse cx="96" cy="72" rx="17" ry="5.5" fill={paper} />
        <ellipse cx="96" cy="72" rx="9" ry="2.3" strokeWidth="1.2" />
      </g>
    </>
  );
}

function Experts() {
  return (
    <>
      <path d="M25 37h70l5 5v45H25Z" fill={ink} />
      <rect x="21" y="32" width="75" height="50" rx="4" fill={paper} />
      <path d="M22 45h73" />
      <g fill={ink} stroke="none">
        <circle cx="29" cy="38.5" r="1.5" /><circle cx="35" cy="38.5" r="1.5" /><circle cx="41" cy="38.5" r="1.5" />
      </g>
      <path d="m39 55-7 6 7 6m19-12 7 6-7 6m-7-15-6 18" />
      <g className={styles.lens}>
        <path d="m90 70 23 19q3 3 6-1t0-6l-23-19" fill={graphite} />
        <circle cx="82" cy="53" r="23" fill={ink} />
        <circle cx="80" cy="50" r="22" fill={paper} />
        <circle cx="80" cy="50" r="16.5" fill={white} strokeWidth="1.4" />
        <path d="m72 50 5 5 10-11" strokeWidth="3.3" />
        <path d="M68 44q3-7 10-8" strokeWidth="1.4" />
      </g>
      <path d="M101 25l4-6m0 13 7-2M30 93h19m4 0h4" stroke={graphite} strokeWidth="1.6" />
    </>
  );
}

function Collaboration() {
  return (
    <>
      <g transform="rotate(-6 72 58)">
        <path d="M28 26h33v13c7-4 14-3 14 4 0 6-7 9-14 5v13H49c4 7 1 13-5 13-7 0-9-6-5-13H28Z" fill={paper} />
        <path d="M61 26h34v35H83c3-7 1-12-5-12s-9 5-5 12H61V48c7 4 14 1 14-5 0-7-7-8-14-4Z" fill={graphite} />
        <path d="M28 61h11c-4 7-2 13 5 13 6 0 9-6 5-13h12v12c-7-4-13-2-13 4 0 7 6 9 13 5v12H32q-4 0-4-4Z" fill={white} />
        <g className={styles.puzzlePiece}>
          <path d="M61 61h12c-4-7-1-12 5-12s8 5 5 12h12v29q0 4-4 4H61V82c-7 4-13 2-13-5 0-6 6-8 13-4Z" fill={ink} />
          <path d="m73 79 4 4 8-9" stroke={paper} strokeWidth="2" />
        </g>
      </g>
      <path d="m103 22 3-6m2 11 7-2M18 72l-4 3" stroke={graphite} strokeWidth="1.6" />
    </>
  );
}

function Talent() {
  return (
    <>
      <path d="m57 79-7 15m21-16 5 15m-37 2h15m23 0h8" strokeWidth="2.4" />
      <g transform="rotate(-18 64 60)">
        <ellipse cx="61" cy="60" rx="27" ry="34" fill={ink} />
        <ellipse cx="66" cy="59" rx="26" ry="33" fill={paper} />
        <ellipse cx="66" cy="59" rx="18" ry="24" fill={graphite} />
        <ellipse cx="66" cy="59" rx="11" ry="15" fill={white} />
        <ellipse cx="66" cy="59" rx="4.2" ry="6" fill={ink} />
      </g>
      <g className={styles.arrow}>
        <path d="m66 59 39-31" strokeWidth="3" />
        <path d="m94 36 2-10 10-8-1 10 10 1-11 8Z" fill={ink} />
        <path d="m98 32 6-5" stroke={paper} strokeWidth="1.4" />
      </g>
      <path className={styles.hit} d="m29 43-6-3m8-5-4-5m-1 22-6-1" strokeWidth="1.7" />
      <path d="m108 51 6-4m-2 11 8-4" stroke={graphite} strokeWidth="1.5" />
    </>
  );
}

const scenes = {
  impact: Impact,
  delivery: Delivery,
  pricing: Pricing,
  experts: Experts,
  collaboration: Collaboration,
  talent: Talent,
} satisfies Record<WhyChooseIconId, () => React.JSX.Element>;

export function WhyChooseIcon({ id }: { id: WhyChooseIconId }) {
  const Scene = scenes[id];
  return (
    <svg
      viewBox="0 0 144 112"
      width="144"
      height="112"
      fill="none"
      stroke={ink}
      strokeWidth="2.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={styles.scene}
    >
      <Scene />
    </svg>
  );
}
