import { requireElement } from "@/utils/dom";
import { ROLES } from "@/config";

const TYPE_SPEED_MS = 70;
const DELETE_SPEED_MS = 35;
const PAUSE_AFTER_WORD_MS = 1700;

/**
 * Types out each role one character at a time, pauses, deletes it and moves on.
 * Visitors who prefer reduced motion just see the first role, static.
 */
export function initTypewriter(targetId = "typing"): void {
  const target = requireElement<HTMLSpanElement>(targetId);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.textContent = ROLES[0];
    return;
  }

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick(): void {
    const word = ROLES[wordIndex];

    if (!isDeleting) {
      charIndex++;
      target.textContent = word.slice(0, charIndex);
      if (charIndex === word.length) {
        isDeleting = true;
        setTimeout(tick, PAUSE_AFTER_WORD_MS);
        return;
      }
    } else {
      charIndex--;
      target.textContent = word.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % ROLES.length;
      }
    }
    setTimeout(tick, isDeleting ? DELETE_SPEED_MS : TYPE_SPEED_MS);
  }

  tick();
}
