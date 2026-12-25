"use client";

import { useEffect, useRef } from "react";
import { X, RotateCcw, Bot, AlertTriangle, RefreshCw } from "lucide-react";
import { ChatInput } from "./ChatInput";
import { ChatMessage } from "./ChatMessage";
import { TypingIndicator } from "./TypingIndicator";
import { useContent } from "@/components/i18n/ContentProvider";
import type { UiText } from "@/data/locales/types";
import type { ChatError, ChatSession } from "@/types/chat";
import { cn } from "@/lib/cn";

interface ChatPanelProps {
  session: ChatSession;
  send: (text: string) => Promise<void>;
  newChat: () => void;
  retry: () => void;
  onClose: () => void;
}

export default function ChatPanel({
  session,
  send,
  newChat,
  retry,
  onClose,
}: ChatPanelProps) {
  const text = useContent().ui.chat;
  const listRef = useRef<HTMLDivElement | null>(null);

  const isStreaming =
    session.status.kind === "streaming" || session.status.kind === "sending";

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [session.messages, session.status.kind]);

  const lastError: ChatError | null =
    session.status.kind === "error" ? session.status.lastError : null;

  const isEmpty = session.messages.length === 0;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={text.windowLabel}
      className={cn(
        "flex h-full w-full flex-col overflow-hidden",
        "border border-[var(--color-border)] bg-[var(--color-card)]",
        "shadow-2xl shadow-[var(--color-accent-purple)]/10",
        "md:rounded-2xl md:border-[var(--color-accent-purple)]/30",
      )}
    >
      <header
        className={cn(
          "flex items-center justify-between gap-2 border-b border-[var(--color-border)] px-4 py-3",
          "bg-gradient-to-r rtl:bg-gradient-to-l from-[var(--color-accent-purple)]/10 via-transparent to-[var(--color-accent-pink)]/10",
        )}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
              "bg-gradient-to-br from-[var(--color-accent-purple)] to-[var(--color-accent-pink)] text-white",
              "shadow-[0_0_18px_-4px_var(--color-accent-purple)] ring-1 ring-white/10",
            )}
          >
            <Bot className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[var(--color-text)] truncate">
              {text.ask} <span aria-hidden="true">🤖</span>
            </p>
            <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
              {text.online}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={newChat}
            title={text.newChat}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--color-border)] bg-transparent px-2 text-xs text-[var(--color-text-muted)] hover:border-[var(--color-accent-purple)] hover:text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-purple)]/60"
            aria-label={text.newChat}
          >
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{text.newChatShort}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--color-text-muted)] hover:bg-[var(--color-border)]/40 hover:text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-purple)]/60"
            aria-label={text.minimize}
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </header>

      <div
        ref={listRef}
        className="flex-1 space-y-3 overflow-y-auto bg-[var(--color-bg-navy)] px-3 py-4"
      >
        {isEmpty ? (
          <WelcomeBlock disabled={isStreaming} onPick={send} />
        ) : (
          session.messages.map((m) => <ChatMessage key={m.id} message={m} />)
        )}
        {isStreaming ? <TypingIndicator label={text.thinking} /> : null}
        {lastError ? (
          <ErrorNotice error={lastError} onRetry={retry} onClose={onClose} />
        ) : null}
      </div>

      <ChatInput disabled={isStreaming} onSend={send} />

      <footer className="border-t border-[var(--color-border)] bg-[var(--color-card)] px-3 pb-[max(0.375rem,env(safe-area-inset-bottom))] pt-1.5 text-center text-[10px] text-[var(--color-text-muted)]">
        {text.footer}
      </footer>
    </div>
  );
}

interface ErrorNoticeProps {
  error: ChatError;
  onRetry: () => void;
  onClose: () => void;
}

const PROVIDER_CODES = new Set([
  "invalid_api_key",
  "insufficient_quota",
  "rate_limit_exceeded",
  "provider_unavailable",
  "provider_error",
]);

/** The chat API answers in English; its error codes say what to show here. */
function errorText(error: ChatError, errors: UiText["chat"]["errors"]): string {
  if (error.cause) return errors[error.cause];
  if (PROVIDER_CODES.has(error.code)) return errors.unavailable;
  if (error.code === "invalid_input") return errors.invalidInput;
  if (error.code === "input_too_long") return errors.tooLong;
  if (error.code === "rate_limited") return errors.rateLimited;
  return errors.internal;
}

function ErrorNotice({ error, onRetry, onClose }: ErrorNoticeProps) {
  const text = useContent().ui.chat;
  // The Contact-section hint only makes sense when the AI is down (not for
  // input-validation errors like "too long" or per-IP rate limits).
  const showContactFallback = PROVIDER_CODES.has(error.code);

  function scrollToContact() {
    onClose();
    // Defer scroll until after the panel transition so the target lands in view.
    setTimeout(() => {
      const el = document.getElementById("contact");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  }

  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-2 rounded-lg border px-3 py-2 text-xs",
        // Neutral border with a barely-there amber tint — informational, not alarming.
        "border-[var(--color-border)] bg-[color-mix(in_oklab,#f59e0b_6%,transparent)]",
        "text-[var(--color-text)]",
      )}
    >
      <AlertTriangle
        aria-hidden="true"
        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[color-mix(in_oklab,#f59e0b_70%,white)]"
      />
      <div className="flex-1 space-y-1.5">
        <p className="leading-snug">{errorText(error, text.errors)}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {error.retryable ? (
            <button
              type="button"
              onClick={onRetry}
              className={cn(
                "inline-flex items-center gap-1 rounded border border-[var(--color-border)] bg-[var(--color-card)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text)]",
                "hover:border-[var(--color-accent-purple)] hover:text-[var(--color-accent-purple)]",
                "focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-purple)]/60",
              )}
            >
              <RefreshCw aria-hidden="true" className="h-3 w-3" />
              {text.retry}
            </button>
          ) : null}
          {showContactFallback ? (
            <button
              type="button"
              onClick={scrollToContact}
              className="text-[11px] text-[var(--color-text-muted)] underline-offset-2 hover:text-[var(--color-accent-purple)] hover:underline focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-purple)]/60 rounded"
            >
              {text.contactDirectly}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

interface WelcomeBlockProps {
  disabled: boolean;
  onPick: (text: string) => Promise<void>;
}

function WelcomeBlock({ disabled, onPick }: WelcomeBlockProps) {
  const text = useContent().ui.chat;

  return (
    <div className="space-y-4 px-1 py-2">
      <div className="flex items-start gap-2">
        <span
          aria-hidden="true"
          className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-accent-purple)] to-[var(--color-accent-pink)] text-white"
        >
          <Bot className="h-3.5 w-3.5" />
        </span>
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] px-3.5 py-2.5 text-sm text-[var(--color-text)]">
          {text.welcome}
        </div>
      </div>
      <div>
        <p className="px-2 pb-2 text-[10px] font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
          {text.tryAsking}
        </p>
        <ul className="flex flex-wrap gap-2 px-1">
          {text.suggestions.map((s) => (
            <li key={s}>
              <button
                type="button"
                disabled={disabled}
                onClick={() => {
                  void onPick(s);
                }}
                className={cn(
                  "rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-1.5 text-xs text-[var(--color-text)]",
                  "transition-colors hover:border-[var(--color-accent-purple)] hover:bg-[var(--color-accent-purple)]/10",
                  "focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-purple)]/60",
                  disabled && "opacity-50 cursor-not-allowed",
                )}
              >
                {s}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
