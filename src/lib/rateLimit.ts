/**
 * Client-side rate limiter using localStorage.
 * Prevents spam form submissions.
 */

const KEY_LAST = "elevora_form_last";
const KEY_COUNT = "elevora_form_count";
const KEY_DATE = "elevora_form_date";

const THROTTLE_MS = 60_000; // minimum 60 s between submissions
const MAX_PER_DAY = 5;

export type RateLimitResult = { allowed: boolean; reason?: string };

export function checkRateLimit(): RateLimitResult {
  if (typeof window === "undefined") return { allowed: true };

  const now = Date.now();
  const today = new Date().toDateString();

  const lastStr = localStorage.getItem(KEY_LAST);
  const countStr = localStorage.getItem(KEY_COUNT);
  const dateStr = localStorage.getItem(KEY_DATE);

  // Reset daily count on a new calendar day
  const count = dateStr === today ? parseInt(countStr ?? "0", 10) : 0;

  if (count >= MAX_PER_DAY) {
    return {
      allowed: false,
      reason: "You have reached the maximum number of submissions for today. Please try again tomorrow.",
    };
  }

  if (lastStr) {
    const last = parseInt(lastStr, 10);
    if (now - last < THROTTLE_MS) {
      const secondsLeft = Math.ceil((THROTTLE_MS - (now - last)) / 1000);
      return {
        allowed: false,
        reason: `Please wait ${secondsLeft} seconds before submitting again.`,
      };
    }
  }

  return { allowed: true };
}

export function recordSubmission(): void {
  if (typeof window === "undefined") return;

  const now = Date.now();
  const today = new Date().toDateString();

  const countStr = localStorage.getItem(KEY_COUNT);
  const dateStr = localStorage.getItem(KEY_DATE);

  const count = dateStr === today ? parseInt(countStr ?? "0", 10) : 0;

  localStorage.setItem(KEY_LAST, String(now));
  localStorage.setItem(KEY_COUNT, String(count + 1));
  localStorage.setItem(KEY_DATE, today);
}
