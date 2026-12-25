"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Send } from "lucide-react";
import { useContent } from "@/components/i18n/ContentProvider";
import { cn } from "@/lib/cn";

const MAX_LEN = 500;

interface ChatInputProps {
  disabled: boolean;
  onSend: (text: string) => void;
}

export function ChatInput({ disabled, onSend }: ChatInputProps) {
  const text = useContent().ui.chat;
  const [value, setValue] = useState("");
  const ref = useRef<HTMLTextAreaElement | null>(null);
  const trimmed = value.trim();
  const canSend = !disabled && trimmed.length > 0 && trimmed.length <= MAX_LEN;

  function submit() {
    if (!canSend) return;
    onSend(trimmed);
    setValue("");
    requestAnimationFrame(() => ref.current?.focus());
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter also confirms a word in Japanese and Chinese keyboards.
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  }

  function onFormSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    submit();
  }

  const overCap = value.length > MAX_LEN;
  const showCounter = value.length >= MAX_LEN - 50;

  return (
    <form
      onSubmit={onFormSubmit}
      className="flex items-end gap-2 border-t border-[var(--color-border)] bg-[var(--color-card)] px-3 py-3"
    >
      <div className="flex-1">
        <textarea
          ref={ref}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          rows={1}
          maxLength={MAX_LEN + 50}
          // Empty, it follows the page, so the hint starts on the right side.
          dir={value ? "auto" : undefined}
          placeholder={text.placeholder}
          aria-label={text.inputLabel}
          disabled={disabled}
          className={cn(
            "system-text w-full resize-none rounded-xl border bg-[var(--color-bg-navy)] px-4 py-2.5 text-sm leading-relaxed text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]",
            "transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-purple)]/60",
            overCap
              ? "border-[color-mix(in_oklab,#ef4444_60%,transparent)]"
              : "border-[var(--color-border)] hover:border-[var(--color-accent-purple)]/40 focus:border-[var(--color-accent-purple)]/60",
            disabled && "opacity-60",
          )}
        />
        {showCounter ? (
          <div
            className={cn(
              "mt-1 text-end text-[10px]",
              overCap
                ? "text-[color-mix(in_oklab,#ef4444_70%,white)]"
                : "text-[var(--color-text-muted)]",
            )}
            aria-live="polite"
          >
            <bdi>
              {value.length} / {MAX_LEN}
            </bdi>
          </div>
        ) : null}
      </div>
      <button
        type="submit"
        disabled={!canSend}
        aria-label={text.send}
        className={cn(
          "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all",
          canSend
            ? "bg-gradient-to-br from-[var(--color-accent-purple)] to-[var(--color-accent-pink)] text-white shadow-md shadow-[var(--color-accent-purple)]/30 hover:scale-105"
            : "bg-[var(--color-border)]/40 text-[var(--color-text-muted)] cursor-not-allowed",
        )}
      >
        <Send aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
      </button>
    </form>
  );
}
