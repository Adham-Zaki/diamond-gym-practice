import { DiamondMark } from "./icons";

/**
 * Designed fallback for an image slot whose real photograph has not been added yet.
 * It is a clearly-labelled placeholder, never a stand-in photo. A production release fails
 * the launch check while any visible slot still resolves to a placeholder.
 */
export function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div
      aria-hidden="true"
      data-placeholder
      className="relative flex size-full flex-col justify-between overflow-hidden placeholder-hatch p-4 text-start text-muted-on-dark"
    >
      <div className="pointer-events-none absolute inset-3 border border-paper/10" />
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        className="pointer-events-none absolute inset-0 m-auto aspect-square h-[58%] max-w-[70%]"
        fill="none"
      >
        <path d="M50 3 97 50 50 97 3 50Z" stroke="rgb(255 255 255 / 0.07)" strokeWidth="0.6" />
        <path d="M50 3 97 50H3Z" stroke="rgb(255 255 255 / 0.07)" strokeWidth="0.6" />
      </svg>
      <div className="relative">
        <div className="flex items-center gap-2 text-caption tracking-[0.18em] uppercase">
          <DiamondMark width={12} height={12} />
          <span className="font-display font-bold">Diamond Gym</span>
        </div>
        <p className="mt-2 text-caption tracking-[0.14em] uppercase" dir="ltr">
          Photo slot · <span className="font-semibold text-paper">{label}</span>
        </p>
      </div>
      <span className="relative block h-0.5 w-12 bg-red" />
    </div>
  );
}
