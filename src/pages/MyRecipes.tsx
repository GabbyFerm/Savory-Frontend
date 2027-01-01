import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle, Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { useRecipes, type RecipeSortBy } from "../hooks/useRecipes";
import Layout from "../components/layout/Layout";
import PageHeading from "../components/layout/PageHeading";
import Button from "../components/common/Button";
import LoadingSpinner from "../components/common/LoadingSpinner";
import Pagination from "../components/common/Pagination";
import RecipeCard from "../components/recipe/RecipeCard";

const SORT_OPTIONS: { value: RecipeSortBy; label: string }[] = [
  { value: "title", label: "Title" },
  { value: "categoryname", label: "Category" },
  { value: "createddate", label: "Created date" },
  { value: "cooktime", label: "Cook time" },
];

export default function MyRecipes() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<RecipeSortBy>("createddate");
  const [currentPage, setCurrentPage] = useState(1);

  // Wait until the user stops typing, so we don't send a request for every letter
  const debouncedSearchTerm = useDebouncedValue(searchTerm);
  const { recipes, totalPages, totalCount, isLoading } = useRecipes({
    searchTerm: debouncedSearchTerm,
    sortBy,
    pageNumber: currentPage,
  });

  // A new search or sort order starts from the first page
  const handleSearchChange = (newSearchTerm: string) => {
    setSearchTerm(newSearchTerm);
    setCurrentPage(1);
  };

  const handleSortChange = (newSortBy: RecipeSortBy) => {
    setSortBy(newSortBy);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!user) return null;

  return (
    <Layout>
      <PageHeading title="My Recipes" />

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Sort Bar and Search */}
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6 md:mb-8 md:pb-5">
          {/* Sort by: the title is above the buttons on phones, and beside them on larger screens */}
          <div
            role="group"
            aria-labelledby="sort-by-title"
            className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4"
          >
            <span
              id="sort-by-title"
              className="text-darkTeal font-bold text-sm md:font-display md:text-2xl md:italic"
            >
              Sort by:
            </span>

            <div className="flex flex-wrap gap-1.5 md:gap-2">
              {SORT_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleSortChange(option.value)}
                  aria-pressed={sortBy === option.value}
                  className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold border border-primary transition-colors ${
                    sortBy === option.value
                      ? "bg-darkTeal text-light"
                      : "bg-primary/20 text-darkTeal hover:bg-primary/10"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-64 lg:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-darkTeal" size={20} />
            <input
              type="search"
              aria-label="Search by title or ingredient"
              placeholder="Search by title or ingredient..."
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-darkTeal rounded-full focus:outline-none focus:ring-2 focus:ring-darkTeal bg-primary/20"
            />
          </div>
        </div>

        {/* Results Count */}
        {/* Always on the page, so that a screen reader says the new number after a search */}
        <p role="status" className="text-darkTeal mb-4">
          {!isLoading && (
            <>
              {totalCount} recipe{totalCount !== 1 ? "s" : ""} found
              {totalPages > 1 && ` (Page ${currentPage} of ${totalPages})`}
            </>
          )}
        </p>

        {/* Loading State */}
        {isLoading ? (
          <LoadingSpinner message="Loading your recipes..." />
        ) : recipes.length === 0 ? (
          /* Empty State */
          <div className="text-center py-20">
            <div className="bg-light/50 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
              {debouncedSearchTerm ? (
                <Search size={48} className="text-darkTeal" />
              ) : (
                <PlusCircle size={48} className="text-darkTeal" />
              )}
            </div>
            <h2 className="font-display text-2xl font-bold text-darkTeal mb-2">
              {debouncedSearchTerm ? "No Recipes Found" : "No Recipes Yet"}
            </h2>
            <p className="text-darkTeal mb-6 max-w-md mx-auto">
              {debouncedSearchTerm
                ? `No recipes match "${debouncedSearchTerm}". Try a different search term.`
                : "Start building your personal cookbook by adding your first recipe!"}
            </p>
            <Button
              variant="secondary"
              onClick={() => navigate("/create-recipe")}
              className="inline-flex items-center gap-2"
            >
              <PlusCircle size={20} />
              Create Your First Recipe
            </Button>
          </div>
        ) : (
          <>
            {/* Recipe list: two columns on computers, one on smaller screens */}
            <div className="grid lg:grid-cols-2 gap-4 lg:gap-6">
              {recipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>

            {/* Add Recipe Button */}
            <div className="mt-8 text-center">
              <Button
                variant="buttonText"
                onClick={() => navigate("/create-recipe")}
                className="inline-flex items-center gap-2"
              >
                [ <PlusCircle size={16} />
                Add New Recipe ]
              </Button>
            </div>

            {/* Pagination - Outside recipe list */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              isLoading={isLoading}
            />
          </>
        )}
      </div>
    </Layout>
  );
}
