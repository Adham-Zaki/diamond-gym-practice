"use client";

import { useEffect, useState } from "react";
import { cx } from "@/lib/utils";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";

interface ActionBarProps {
  whatsappHref: string | null;
  telHref: string | null;
  whatsappLabel: string;
  callLabel: string;
}

/**
 * Persistent mobile conversion bar (WhatsApp + Call), visible from the first screen so the primary
 * action is never out of reach. It hides while the contact section is on screen and from lg up.
 */
export function ActionBar({ whatsappHref, telHref, whatsappLabel, callLabel }: ActionBarProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const visit = document.getElementById("visit");
    if (!visit) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setVisible(!entry.isIntersecting);
    });
    observer.observe(visit);
    return () => observer.disconnect();
  }, []);

  if (!whatsappHref && !telHref) return null;

  return (
    <div
      data-action-bar
      inert={!visible}
      className={cx(
        "fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-ink-3 bg-ink p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-[250ms] lg:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      {whatsappHref ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp_click"
          data-track-section="action-bar"
          className="inline-flex min-h-14 flex-1 items-center justify-center gap-3 bg-red text-label font-semibold text-paper uppercase"
        >
          <WhatsAppIcon className="size-5" />
          {whatsappLabel}
        </a>
      ) : null}
      {telHref ? (
        <a
          href={telHref}
          data-track="call_click"
          data-track-section="action-bar"
          className="inline-flex min-h-14 flex-1 items-center justify-center gap-3 border-[1.5px] border-paper text-label font-semibold text-paper uppercase"
        >
          <PhoneIcon className="size-5" />
          {callLabel}
        </a>
      ) : null}
    </div>
  );
}
