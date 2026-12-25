import { Check } from "lucide-react";

/**
 * Plays once over the form after a message was accepted: the letter slides into
 * a 3D envelope, the envelope flies off, and a coin with a check flips in.
 * Decoration only: the toast tells everyone, screen readers included.
 */
export function SentAnimation({ onDone }: { onDone: () => void }) {
  return (
    <div
      aria-hidden
      data-testid="sent-animation"
      className="sent"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onDone();
      }}
    >
      <div className="sent-flight">
        <div className="sent-envelope">
          <span className="sent-back" />
          <span className="sent-letter">
            <i />
            <i />
            <i />
          </span>
          <span className="sent-front" />
          <span className="sent-flap" />
        </div>
      </div>
      <span className="sent-ring" />
      <span className="sent-coin">
        <Check className="h-9 w-9" strokeWidth={3} />
      </span>
    </div>
  );
}
