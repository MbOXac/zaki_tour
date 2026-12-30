"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { trackWhatsAppClick } from "@/lib/analytics";

interface TrackedWhatsAppLinkProps
  extends AnchorHTMLAttributes<HTMLAnchorElement> {
  source: string;
  tripTitle?: string;
  children: ReactNode;
}

export default function TrackedWhatsAppLink({
  source,
  tripTitle,
  onClick,
  children,
  ...rest
}: TrackedWhatsAppLinkProps) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        trackWhatsAppClick(source, tripTitle);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
