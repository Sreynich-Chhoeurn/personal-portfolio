import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

interface SectionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  sectionId: string;
}

export default function SectionLink({
  children,
  onClick,
  sectionId,
  ...props
}: SectionLinkProps) {
  const { pathname } = useLocation();
  const path = sectionId === "home" ? "/" : `/${sectionId}`;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return;
    }

    if (pathname !== path) return;

    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <Link to={path} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
