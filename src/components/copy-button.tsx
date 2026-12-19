"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import styles from "./copy-button.module.css";

type Props = {
  text: string;
  label: string;
  className?: string;
};

export function CopyButton({ text, label, className = "btn btn-primary" }: Props) {
  const [copied, setCopied] = useState<string>();
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const content = useRef<HTMLTextAreaElement>(null);
  const id = useId();

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(undefined), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
    } catch {
      dialog.current?.showModal();
      content.current?.focus();
      content.current?.select();
    }
  }

  return (
    <>
      <button ref={trigger} type="button" className={className} onClick={copy}>
        {copied === text ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
        <span aria-live="polite">{copied === text ? "Copied" : label}</span>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={id}
        className={styles.dialog}
        onClose={() => trigger.current?.focus({ preventScroll: true })}
      >
        <div>
          <strong id={id}>Copy manually</strong>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()}>
            <X size={18} aria-hidden />
          </button>
        </div>
        <p>Clipboard access is unavailable. Use your device’s copy command on the selected text.</p>
        <textarea ref={content} aria-label={label} value={text} readOnly />
      </dialog>
    </>
  );
}
