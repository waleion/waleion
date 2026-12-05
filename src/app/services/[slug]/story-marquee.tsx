"use client";

import { useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./service.module.css";

export function StoryMarquee({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <div className={styles.kicker}>Client stories</div>
      <div className={styles.quoteHeading}>
        <h2 id="client-heading">Testimonials &amp; <em>client work</em></h2>
        <button type="button" aria-controls="client-stories" aria-label={paused ? "Resume scrolling" : "Pause scrolling"} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
      <div className={styles.quoteViewport} id="client-stories">
        <div className={styles.quotes} data-paused={paused}>{children}</div>
      </div>
    </>
  );
}
