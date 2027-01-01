import type { LucideIcon } from "lucide-react";

interface ActionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick: () => void;
  /** Red icon, for something that can't be undone */
  isDanger?: boolean;
}

/** A large button with an icon, for something the user can do or a page they can go to */
export default function ActionCard({
  icon: Icon,
  title,
  description,
  onClick,
  isDanger = false,
}: ActionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center gap-4 p-6 text-left rounded-2xl border border-primary bg-light hover:bg-primary/20 transition-colors"
    >
      <span
        className={`${isDanger ? "bg-red-100" : "bg-primary/20"} p-3 rounded-full flex-shrink-0`}
      >
        <Icon size={24} className={isDanger ? "text-red-600" : "text-darkTeal"} />
      </span>
      <span>
        <span className="block font-semibold text-darkTeal">{title}</span>
        <span className="block text-sm text-darkTeal/70">{description}</span>
      </span>
    </button>
  );
}
