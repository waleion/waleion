"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import styles from "./brand.module.css";

export function CopyColor({ hex }: { hex: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(true);
    } catch {
      window.prompt("Copy this hex value", hex);
    }
  }

  return (
    <button className={styles.copy} type="button" onClick={copy} aria-label={`Copy hex value ${hex}`}>
      {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
      <span role="status" className="sr-only">{copied && `Copied ${hex}`}</span>
    </button>
  );
}
