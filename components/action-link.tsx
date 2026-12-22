"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type ActionLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick"> & {
  href: string;
  children: React.ReactNode;
  className?: string;
  eventName?: string;
  eventPayload?: Record<string, unknown>;
  external?: boolean;
};

export function ActionLink({
  href,
  children,
  className,
  eventName,
  eventPayload,
  external,
  ...rest
}: ActionLinkProps) {
  const isAnchorLink = href.startsWith("#");
  const isProtocolLink =
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:") ||
    isAnchorLink;

  const handleClick = () => {
    if (eventName) {
      trackEvent(eventName, { href, ...eventPayload });
    }
  };

  if (external || isProtocolLink) {
    return (
      <a
        {...rest}
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        onClick={handleClick}
        className={cn(className)}
      >
        {children}
      </a>
    );
  }

  return (
    <Link {...rest} href={href} onClick={handleClick} className={cn(className)}>
      {children}
    </Link>
  );
}
