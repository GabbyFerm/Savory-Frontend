import type { LucideIcon } from "lucide-react";

interface RecipeFactProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
}

/** One yellow badge on the recipe page, such as "Prep Time: 10 min" */
export default function RecipeFact({ icon: Icon, label, value }: RecipeFactProps) {
  return (
    <div className="bg-secondary text-darkTeal rounded-full px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 sm:gap-3">
      <Icon size={20} className="flex-shrink-0" />
      {/* The value goes on a line of its own on phones, so that long numbers fit */}
      <p className="text-xs sm:text-sm leading-tight">
        {label}: <span className="block sm:inline font-bold text-sm">{value}</span>
      </p>
    </div>
  );
}
