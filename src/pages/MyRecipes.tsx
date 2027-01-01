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
import { DEFAULT_RECIPE_IMAGE, getImageUrl } from "../utils/imageUrl";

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
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-5">
          {/* Sort By Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-darkTeal font-display text-2xl italic mr-2">Sort by:</span>

            {SORT_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSortChange(option.value)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                  sortBy === option.value
                    ? "bg-primary text-white"
                    : "bg-primary/20 text-darkTeal border border-primary hover:bg-primary/10"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-64">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-darkTeal/80"
              size={20}
            />
            <input
              type="text"
              placeholder="Search by title or ingredient..."
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-primary rounded-full focus:outline-none focus:ring-2 focus:ring-primary bg-primary/20"
            />
          </div>
        </div>

        {/* Results Count */}
        {!isLoading && (
          <p className="text-darkTeal/60 mb-4">
            {totalCount} recipe{totalCount !== 1 ? "s" : ""} found
            {totalPages > 1 && ` (Page ${currentPage} of ${totalPages})`}
          </p>
        )}

        {/* Loading State */}
        {isLoading ? (
          <LoadingSpinner message="Loading your recipes..." />
        ) : recipes.length === 0 ? (
          /* Empty State */
          <div className="text-center py-20">
            <div className="bg-light/50 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
              {debouncedSearchTerm ? (
                <Search size={48} className="text-primary" />
              ) : (
                <PlusCircle size={48} className="text-primary" />
              )}
            </div>
            <h3 className="font-display text-2xl font-bold text-darkTeal mb-2">
              {debouncedSearchTerm ? "No Recipes Found" : "No Recipes Yet"}
            </h3>
            <p className="text-darkTeal/60 mb-6 max-w-md mx-auto">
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
            {/* Recipe List */}
            <div className="space-y-4">
              {recipes.map((recipe) => {
                // compute the URL here (before the JSX)
                const imageUrl = getImageUrl(recipe.imagePath) ?? DEFAULT_RECIPE_IMAGE;

                return (
                  <div
                    key={recipe.id}
                    onClick={() => navigate(`/recipe/${recipe.id}`)}
                    className="flex flex-col md:flex-row items-start bg-darkTeal/20 rounded-lg overflow-hidden hover:bg-primary/30 transition-colors cursor-pointer border border-primary"
                  >
                    {/* Image wrapper */}
                    <div className="w-full h-36 md:w-80 md:h-full flex-shrink-0 bg-gradient-to-br from-primary/20 to-secondary/20 max-h-[144px] md:max-h-[140px] overflow-hidden">
                      <img
                        src={imageUrl}
                        alt={recipe.title ?? "Recipe image"}
                        className="w-full h-full object-cover block"
                        loading="lazy"
                        onError={(e) => {
                          const img = e.currentTarget as HTMLImageElement;
                          if (img.src !== DEFAULT_RECIPE_IMAGE) img.src = DEFAULT_RECIPE_IMAGE;
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-grow p-4 min-h-0 overflow-hidden max-h-[144px] md:max-h-[140px]">
                      <h2 className="font-display text-xl font-bold text-darkTeal mb-2 leading-tight">
                        {recipe.title}
                      </h2>

                      <p className="text-sm text-darkTeal font-bold mb-2 leading-snug">
                        CookTime: {recipe.cookTime || "No cook time available"} || PrepTime:{" "}
                        {recipe.prepTime || "No prep time available"} || Servings:{" "}
                        {recipe.servings || "No servings available"}
                      </p>

                      <p className="text-base text-darkTeal line-clamp-2 leading-relaxed">
                        {recipe.description || "No description available"}
                      </p>
                    </div>
                  </div>
                );
              })}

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
