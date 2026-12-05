"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import styles from "./brand.module.css";

export function ClosePreview() {
  const router = useRouter();
  return <button className={styles.back} type="button" onClick={() => router.back()}><ArrowLeft size={18} aria-hidden />Brand assets</button>;
}

export function PreviewDialog({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  useEffect(() => {
    const dialog = ref.current;
    const galleryTitle = document.title;
    document.title = title;
    dialog?.showModal();
    return () => {
      dialog?.close();
      if (document.title === title) document.title = galleryTitle;
    };
  }, [title]);
  return (
    <dialog ref={ref} className={styles.dialog} data-lenis-prevent aria-labelledby="preview-title"
      onCancel={event => { event.preventDefault(); router.back(); }}>
      {children}
    </dialog>
  );
}
