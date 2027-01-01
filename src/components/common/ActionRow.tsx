import { ChevronRight, type LucideIcon } from "lucide-react";

interface ActionRowProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick: () => void;
  /** Red text, for something that can't be undone */
  isDanger?: boolean;
}

/** A row in a list of things the user can do, or pages they can go to */
export default function ActionRow({
  icon: Icon,
  title,
  description,
  onClick,
  isDanger = false,
}: ActionRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-full flex items-center gap-4 py-4 text-left border-b border-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-darkTeal"
    >
      <Icon
        size={20}
        aria-hidden="true"
        className={`flex-shrink-0 ${isDanger ? "text-red-700" : "text-darkTeal"}`}
      />
      <span className="flex-1 min-w-0">
        <span
          className={`block font-semibold group-hover:underline ${isDanger ? "text-red-700" : ""}`}
        >
          {title}
        </span>
        <span className="block text-sm text-muted">{description}</span>
      </span>
      <ChevronRight size={18} aria-hidden="true" className="flex-shrink-0 text-muted" />
    </button>
  );
}
