"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import styles from "./brand.module.css";

const colors = [
  { name: "Ink", hex: "#161616", foreground: "#FFFFFF" },
  { name: "Ivory", hex: "#FAF0E2", foreground: "#161616" },
  { name: "Graphite", hex: "#62666D", foreground: "#FFFFFF" },
  { name: "White", hex: "#FFFFFF", foreground: "#161616" },
];

export function Palette() {
  const [copied, setCopied] = useState("");
  async function copy(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
    } catch {
      window.prompt("Copy this hex value", hex);
    }
  }

  return (
    <>
      <ul className={styles.grid}>
        {colors.map(({ name, hex, foreground }) => (
          <li key={hex}>
            <button type="button" className={styles.swatch} onClick={() => copy(hex)} aria-label={`Copy ${name} hex value ${hex}`}>
              <span className={styles.colorBlock} style={{ background: hex, color: foreground }}>
                {copied === hex ? <Check size={18} aria-hidden /> : <Copy size={16} aria-hidden />}
              </span>
              <span className={styles.colorLabel}>{name}<code>{hex}</code></span>
            </button>
          </li>
        ))}
      </ul>
      <span role="status" className="sr-only">{copied && `Copied ${copied}`}</span>
    </>
  );
}
