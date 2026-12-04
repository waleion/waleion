import { PAGE_SEO } from "@/constants/seo";
import { createPageMetadata } from "@/lib/seo";
import { MeetingFeedback } from "./meeting-feedback";
import styles from "./meeting.module.css";

export const metadata = { ...createPageMetadata(PAGE_SEO.meetingFeedback), referrer: "no-referrer" as const };

function ConversationIllustration() {
  return (
    <svg className={styles.illustration} viewBox="0 0 332 173" aria-hidden="true" focusable="false" fill="none">
      <defs>
        <linearGradient id="meeting-paper" x2="0.8" y2="1">
          <stop stopColor="#fffdf8" /><stop offset="1" stopColor="#f6e9d6" />
        </linearGradient>
        <pattern id="meeting-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".75" fill="#b89d77" />
        </pattern>
      </defs>
      <ellipse cx="157" cy="148" rx="101" ry="9" fill="#dbc9b0" opacity=".24" />
      <path d="M32 111c-19-9-12-31 6-34 12-2 17 12 5 18-11 5-24-11-11-27M251 63c31 6 51-3 48-22-2-10-17-9-18 2-1 6 8 10 15 6" stroke="#b8a181" strokeWidth="1.5" strokeDasharray="4 5" strokeLinecap="round"/>
      <circle cx="149" cy="82" r="68" fill="url(#meeting-dots)" opacity=".45" />
      <g className={styles.backNote}>
        <g transform="rotate(-10 123 83)">
          <path d="M68 43h103a10 10 0 0 1 10 10v59a10 10 0 0 1-10 10h-67l-24 15 4-15H68a10 10 0 0 1-10-10V53a10 10 0 0 1 10-10Z" fill="#d8c1a0" stroke="#705d48" strokeWidth="1.6"/>
          <path d="M67 38h103a10 10 0 0 1 10 10v59a10 10 0 0 1-10 10h-67l-24 15 4-15H67a10 10 0 0 1-10-10V48a10 10 0 0 1 10-10Z" fill="url(#meeting-paper)" stroke="#705d48" strokeWidth="1.6"/>
          <path d="M77 63h56m-56 11h40m-40 11h21" stroke="#b6a48c" strokeWidth="3" strokeLinecap="round"/>
        </g>
      </g>
      <g className={styles.frontNote}>
        <g transform="rotate(8 193 106)">
          <path d="M142 69h91a12 12 0 0 1 12 12v47a12 12 0 0 1-12 12h-9l3 16-23-16h-62a12 12 0 0 1-12-12V81a12 12 0 0 1 12-12Z" fill="#c7b7a1"/>
          <path d="M140 64h91a12 12 0 0 1 12 12v47a12 12 0 0 1-12 12h-10l3 16-23-16h-61a12 12 0 0 1-12-12V76a12 12 0 0 1 12-12Z" fill="#33312c" stroke="#24221e" strokeWidth="1.5"/>
          <path d="M164 100c8 12 25 13 35 0" stroke="#fff3da" strokeWidth="3.5" strokeLinecap="round"/>
          <path d="M167 89v2m25-2v2" stroke="#fff3da" strokeWidth="4" strokeLinecap="round"/>
        </g>
      </g>
      <path className={styles.twinkle} d="M230 16c1 9 4 12 12 13-8 2-11 5-12 14-2-9-5-12-13-14 8-1 11-4 13-13Z" fill="#b58b52" />
      <path d="M259 91c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8Z" fill="#d4b690"/>
    </svg>
  );
}

export default function MeetingThankYouPage() {
  return (
    <section className={styles.page} aria-labelledby="meeting-title">
      <div className={styles.layout}>
        <header className={styles.intro}>
          <ConversationIllustration />
          <h1 id="meeting-title">Thank You for Connecting with Waleion! <span className={styles.sparkle}>✨</span></h1>
          <p>It was a pleasure meeting you. Thank you for sharing your time and ideas with us.</p>
        </header>
        <MeetingFeedback />
      </div>
    </section>
  );
}
