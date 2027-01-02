import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  isLoading = false,
}: PaginationProps) {
  const { t } = useTranslation();
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const showEllipsis = totalPages > 7;

    if (!showEllipsis) {
      // Show all pages if 7 or fewer
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (currentPage > 3) {
        pages.push("...");
      }

      // Show pages around current page
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push("...");
      }

      // Always show last page
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <nav
      aria-label={t("pagination.pages")}
      className="flex items-center justify-center gap-2 pt-14"
    >
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1 || isLoading}
        className="p-2 rounded-lg text-darkTeal hover:bg-darkTeal/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label={t("pagination.previous")}
      >
        <ChevronLeft size={20} />
      </button>

      {/* Page Numbers */}
      {getPageNumbers().map((page, index) =>
        typeof page === "number" ? (
          <button
            key={index}
            aria-label={t("pagination.page", { page })}
            aria-current={currentPage === page ? "page" : undefined}
            onClick={() => onPageChange(page)}
            disabled={isLoading}
            className={`min-w-[40px] h-10 rounded-lg font-semibold transition-colors ${
              currentPage === page ? "bg-darkTeal text-light" : "text-darkTeal hover:bg-darkTeal/10"
            } disabled:cursor-not-allowed`}
          >
            {page}
          </button>
        ) : (
          <span
            key={index}
            className="min-w-[40px] h-10 flex items-center justify-center text-darkTeal"
          >
            {page}
          </span>
        )
      )}

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages || isLoading}
        className="p-2 rounded-lg text-darkTeal hover:bg-darkTeal/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label={t("pagination.next")}
      >
        <ChevronRight size={20} />
      </button>
    </nav>
  );
}
