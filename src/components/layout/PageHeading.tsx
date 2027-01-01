import type { ReactNode } from "react";
import { usePageTitle } from "../../hooks/usePageTitle";

interface PageHeadingProps {
  title: string;
  /** The title of the browser tab, when it should be another one than on the page */
  tabTitle?: string;
  subtitle?: ReactNode;
  /** Shown to the right of the title on computers, and below it on phones. For example a button */
  children?: ReactNode;
}

/** The title at the top of a page. It also sets the title of the browser tab */
export default function PageHeading({
  title,
  tabTitle = title,
  subtitle,
  children,
}: PageHeadingProps) {
  usePageTitle(tabTitle);

  return (
    <div className="page-width pt-8 md:pt-12 pb-2 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
      <div className="min-w-0">
        <h1 className="font-display text-4xl md:text-5xl font-bold break-words">{title}</h1>
        {subtitle && <div className="text-muted mt-2">{subtitle}</div>}
      </div>
      {children}
    </div>
  );
}
