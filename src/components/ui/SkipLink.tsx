/** First focusable element on every page; jumps past repeated navigation. */
export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:bg-red focus:px-4 focus:py-3 focus:text-paper"
    >
      {label}
    </a>
  );
}
