export type TrackedEvent =
  | "whatsapp_click"
  | "call_click"
  | "directions_click"
  | "email_click"
  | "form_start"
  | "form_submit_whatsapp"
  | "language_switch";

/**
 * Provider-neutral analytics seam (provider undecided, register P-12). Dispatches a DOM event
 * that a future provider adapter can listen to; sends nothing anywhere by itself.
 */
export function trackEvent(name: TrackedEvent, params: Record<string, string> = {}): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("dg:event", { detail: { name, ...params } }));
}
