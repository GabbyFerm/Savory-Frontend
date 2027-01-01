import type { ReactNode } from "react";
import { type LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  title: string;
  value?: string | number;
  subtitle?: string;
  /** Other content than one value, for example a list */
  children?: ReactNode;
}

/** One statistic on the dashboard. Smaller on phones, so that two fit beside each other */
export default function StatCard({ icon: Icon, title, value, subtitle, children }: StatCardProps) {
  return (
    <div className="bg-light rounded-2xl p-3 sm:p-6 border border-secondary">
      <div className="flex flex-col items-center text-center">
        <div className="bg-primary/20 p-2 sm:p-4 rounded-full mb-2 sm:mb-4">
          <Icon className="text-darkTeal w-5 h-5 sm:w-7 sm:h-7" />
        </div>

        <h3 className="text-darkTeal text-sm font-medium mb-1 sm:mb-2">{title}</h3>

        {value !== undefined && (
          <p className="text-xl sm:text-3xl font-bold text-darkTeal sm:mb-1">{value}</p>
        )}

        {subtitle && <p className="text-darkTeal/70 text-xs">{subtitle}</p>}

        {children}
      </div>
    </div>
  );
}
