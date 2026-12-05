"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, LoaderCircle, Star } from "lucide-react";
import styles from "./meeting.module.css";

const scores = ["Poor", "Fair", "Good", "Very good", "Excellent"];
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
type Session = { id: string; expires: number; done: boolean };
const lifetime = 12 * 60 * 60 * 1000;

function remember(key: string, entry: Session) {
  try { localStorage.setItem(key, JSON.stringify(entry)); } catch { /* Private browsing can disable storage. */ }
}

function getSession(key: string, invitee: string): Session {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "null") as Session | null;
    if (saved && uuid.test(saved.id) && saved.expires > Date.now() && (!invitee || saved.id === invitee)) return saved;
  } catch { /* A fresh key also handles older or unavailable storage. */ }
  const entry = { id: invitee || crypto.randomUUID(), expires: Date.now() + lifetime, done: false };
  remember(key, entry);
  return entry;
}

export function MeetingFeedback() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [phase, setPhase] = useState<"ready" | "sending" | "done">("ready");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const session = useRef<Session | null>(null);
  const storageKey = useRef("");
  const invitee = useRef("");
  const sending = useRef(false);
  const successHeading = useRef<HTMLHeadingElement>(null);
  const formHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const url = new URL(window.location.href);
    const fragment = new URLSearchParams(url.hash.slice(1));
    const participant = fragment.get("invitee_uuid") || url.searchParams.get("invitee_uuid") || "";
    invitee.current = uuid.test(participant) ? participant.toLowerCase() : "";
    storageKey.current = "waleion:meeting-feedback:" + (invitee.current || "open");
    session.current = getSession(storageKey.current, invitee.current);
    if (session.current.done) setPhase("done");
    // Optional booking handoff in the fragment keeps attendee details out of web requests.
    const attendeeName = (fragment.get("name") || fragment.get("invitee_full_name") || "").trim().slice(0, 120);
    const attendeeEmail = (fragment.get("email") || fragment.get("invitee_email") || "").trim().slice(0, 254);
    setName(attendeeName); setEmail(attendeeEmail); setDetailsOpen(Boolean(attendeeName || attendeeEmail));
    setReady(true);
  }, []);

  useEffect(() => {
    if (phase === "done") successHeading.current?.focus({ preventScroll: true });
  }, [phase]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!session.current || sending.current) return;
    if (!rating) { setError("Choose a star rating to continue."); return; }
    const form = new FormData(event.currentTarget);
    form.set("submission_id", session.current.id);
    sending.current = true;
    setError(""); setPhase("sending");
    try {
      const response = await fetch("/api/meeting-feedback", { method: "POST", body: form });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        throw new Error(typeof result.error === "string" ? result.error : "Please try sending your feedback again.");
      }
      session.current.done = true;
      remember(storageKey.current, session.current);
      setPhase("done");
    } catch (failure) {
      setPhase("ready");
      setError(failure instanceof Error && !(failure instanceof TypeError || failure instanceof SyntaxError)
        ? failure.message : "We couldn’t confirm your feedback. Check your connection and try again.");
    } finally { sending.current = false; }
  }

  if (phase === "done") return (
    <div className={`${styles.card} ${styles.confirmation}`}>
      <span className={styles.successSeal}><Check size={36} strokeWidth={2} aria-hidden="true" /></span>
      <h2 ref={successHeading} tabIndex={-1}>Feedback received.</h2>
      <p>Thank you for sharing your perspective with the Waleion team.</p>
      <Link className={styles.home} href="/">Back to Waleion <ArrowRight size={16} aria-hidden="true" /></Link>
      {!invitee.current && <button type="button" className={styles.another} onClick={() => {
        session.current = { id: crypto.randomUUID(), expires: Date.now() + lifetime, done: false };
        remember(storageKey.current, session.current); setRating(0); setHover(0); setName(""); setEmail("");
        setDetailsOpen(false); setError(""); setPhase("ready");
        requestAnimationFrame(() => formHeading.current?.focus());
      }}>Rate another meeting</button>}
    </div>
  );

  return (
    <form className={styles.card} aria-labelledby="feedback-title" onSubmit={submit} aria-busy={phase === "sending"}>
      <h2 id="feedback-title" ref={formHeading} tabIndex={-1}>Meeting feedback</h2>
      <fieldset disabled={phase === "sending"} className={styles.fields}>
        <legend className="sr-only">Your meeting feedback</legend>
        <fieldset className={styles.score}>
          <legend>How would you rate our meeting?</legend>
          <div className={styles.scoreRow}>
            <div className={styles.stars} onPointerLeave={() => setHover(0)}>
              {scores.map((label, i) => {
                const value = i + 1;
                return <label className={styles.star} key={label} data-lit={value <= (hover || rating)} onPointerEnter={event => {
                  if (event.pointerType === "mouse") setHover(value);
                }}>
                  <input type="radio" name="rating" value={value} required checked={rating === value}
                    aria-label={`${value} ${value === 1 ? "star" : "stars"} — ${label}`}
                    onClick={() => setBurstKey(key => key + 1)}
                    onChange={() => { setRating(value); setError(""); }} />
                  <Star aria-hidden="true" size={34} strokeWidth={1.45} />
                  {rating === value && (
                    <span key={burstKey} className={styles.paperBurst} aria-hidden="true">
                      {Array.from({ length: 8 }, (_, piece) => <i key={piece} />)}
                    </span>
                  )}
                </label>;
              })}
            </div>
            <span className={styles.ratingLabel} aria-hidden="true">{scores[(hover || rating) - 1] || ""}</span>
          </div>
        </fieldset>
        <div className={styles.feedbackField}>
          <label htmlFor="meeting-note">How was your experience? We&apos;d love to hear your thoughts.</label>
          <textarea id="meeting-note" name="feedback" rows={3} maxLength={1000} placeholder="Your thoughts (optional)" />
        </div>
        <details className={styles.attendee} open={detailsOpen} onToggle={e => setDetailsOpen(e.currentTarget.open)}>
          <summary>Your details <span>(optional)</span><ChevronDown size={15} aria-hidden="true" /></summary>
          <div className={styles.detailFields}>
            <label>Name<input name="name" autoComplete="name" maxLength={120} value={name} onChange={e=>setName(e.target.value)} /></label>
            <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} onInvalid={()=>setDetailsOpen(true)} /></label>
          </div>
        </details>
        <div className="hidden" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" aria-label="Leave empty" /></div>
        {error && <p role="alert" className={styles.error}>{error}</p>}
        <button className={styles.submit} type="submit" disabled={!ready || phase === "sending"}>
          {phase === "sending" ? <>Submitting… <LoaderCircle size={17} className={styles.spinner} aria-hidden="true" /></> : <>Submit Feedback <ArrowRight size={17} aria-hidden="true" /></>}
        </button>
      </fieldset>
      <p className={styles.privacy}>Shared with the Waleion team. <Link href="/privacy">Privacy Policy</Link></p>
      <noscript>Please enable JavaScript to submit your meeting feedback.</noscript>
    </form>
  );
}
