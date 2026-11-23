import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-16", className)}>
      {children}
    </div>
  );
}
