"use client";

import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { ProjectLink } from "@/components/projects/project-link";
import { ArrowLeft, ArrowRight, Check, ChevronLeft, Link as LinkIcon, X } from "lucide-react";
import styles from "./project-share-bar.module.css";

type SharePlatform = "x" | "linkedin" | "whatsapp" | "facebook";

const iconPaths: Record<SharePlatform, string> = {
  x: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.634 7.584H.478l8.6-9.83L0 1.153h7.594l5.243 6.932zm-1.29 19.46h2.039L6.486 3.24h-2.19z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.56 9h3.56v11.452H3.56z",
  whatsapp:
    "M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.09.55 4.13 1.59 5.92L.12 24l6.36-1.67a11.86 11.86 0 0 0 5.62 1.43h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.23-6.15-3.47-8.4zM12.1 21.75h-.01a9.85 9.85 0 0 1-5.02-1.37l-.36-.21-3.77.99 1.01-3.68-.23-.38a9.83 9.83 0 0 1-1.51-5.22c0-5.45 4.44-9.89 9.9-9.89a9.82 9.82 0 0 1 7 2.9 9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.89-9.9 9.89zm5.43-7.4c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.66-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.28.3-1.05 1.02-1.05 2.49s1.08 2.89 1.23 3.09c.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.12-.28-.2-.58-.35z",
  facebook:
    "M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v1.7H6.8V13h2.8v8z",
};

const platformNames: Record<SharePlatform, string> = {
  x: "X",
  linkedin: "LinkedIn",
  whatsapp: "WhatsApp",
  facebook: "Facebook",
};

function PlatformIcon({ platform }: { platform: SharePlatform }) {
  return (
    <svg viewBox="0 0 24 24" className="fill-current" aria-hidden="true">
      <path d={iconPaths[platform]} />
    </svg>
  );
}

function ShareDock({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const dock = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ id: number; startY: number; top: number } | null>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: globalThis.PointerEvent) {
      if (event.target instanceof Node && !dock.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function startDrag(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || !dock.current) return;
    moved.current = false;
    drag.current = { id: event.pointerId, startY: event.clientY, top: dock.current.getBoundingClientRect().top };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDock(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    const distance = event.clientY - start.startY;
    if (!moved.current && Math.abs(distance) < 6) return;
    moved.current = true;
    dock.current?.style.setProperty("--dock-top", `${start.top + distance}px`);
  }

  return (
    <div
      ref={dock}
      className={styles.dock}
      data-open={open}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus({ preventScroll: true });
        }
      }}
    >
      <button
        ref={toggle}
        type="button"
        className={styles.handle}
        aria-label={open ? "Close sharing options" : "Open sharing options"}
        aria-expanded={open}
        aria-controls={panelId}
        onPointerDown={startDrag}
        onPointerMove={moveDock}
        onLostPointerCapture={() => { drag.current = null; }}
        onClick={(event) => {
          if (!moved.current || event.detail === 0) setOpen(value => !value);
        }}
      >
        {open ? <X aria-hidden="true" /> : <ChevronLeft aria-hidden="true" />}
      </button>
      <div id={panelId} className={styles.bar} role="group" aria-label="Project actions">
        {children}
      </div>
    </div>
  );
}

export function ProjectShareBar({
  title,
  url,
  previous,
  next,
}: {
  title: string;
  url: string;
  previous: { slug: string; name: string; cover: string };
  next: { slug: string; name: string; cover: string };
}) {
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const shareLinks: { platform: SharePlatform; href: string }[] = [
    {
      platform: "x",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    },
    {
      platform: "linkedin",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      platform: "whatsapp",
      href: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
    },
    {
      platform: "facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
  ];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this project link:", url);
    }
  }

  return (
    <ShareDock key={url}>
      <button
        type="button"
        onClick={copyLink}
        className={styles.control}
        aria-label={copied ? "Project link copied" : "Copy project link"}
        title={copied ? "Copied" : "Copy link"}
      >
        {copied ? <Check aria-hidden="true" /> : <LinkIcon aria-hidden="true" />}
      </button>
      <span className={styles.divider} aria-hidden="true" />
      <nav className={styles.navigation} aria-label="Browse projects">
        <ProjectLink
          cover={previous.cover}
          href={`/projects/${previous.slug}`}
          className={styles.control}
          aria-label={`Back to previous project: ${previous.name}`}
        >
          <ArrowLeft aria-hidden="true" />
          <span className={styles.tooltip} aria-hidden="true">Back</span>
        </ProjectLink>
        <ProjectLink
          cover={next.cover}
          href={`/projects/${next.slug}`}
          className={styles.control}
          aria-label={`Forward to next project: ${next.name}`}
        >
          <ArrowRight aria-hidden="true" />
          <span className={styles.tooltip} aria-hidden="true">Forward</span>
        </ProjectLink>
      </nav>
      <span className={styles.divider} aria-hidden="true" />
      {shareLinks.map(({ platform, href }) => (
        <a
          key={platform}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.control}
          aria-label={`Share on ${platformNames[platform]}`}
          title={`Share on ${platformNames[platform]}`}
        >
          <PlatformIcon platform={platform} />
        </a>
      ))}
    </ShareDock>
  );
}
