import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { useRecipes, type RecipeSortBy } from "../hooks/useRecipes";
import type { TextKey } from "../i18n";
import Layout from "../components/layout/Layout";
import PageHeading from "../components/layout/PageHeading";
import Button from "../components/common/Button";
import LoadingSpinner from "../components/common/LoadingSpinner";
import Pagination from "../components/common/Pagination";
import RecipeCard from "../components/recipe/RecipeCard";

const SORT_OPTIONS: { value: RecipeSortBy; labelKey: TextKey }[] = [
  { value: "createddate", labelKey: "myRecipes.sort.newest" },
  { value: "title", labelKey: "myRecipes.sort.title" },
  { value: "categoryname", labelKey: "myRecipes.sort.category" },
  { value: "cooktime", labelKey: "myRecipes.sort.cookTime" },
];

export default function MyRecipes() {
  const { t } = useTranslation();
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
      <PageHeading
        title={t("menu.myRecipes")}
        subtitle={
          // Always on the page, so that a screen reader says the new number after a search
          <p role="status" className="min-h-6">
            {!isLoading && (
              <>
                {t("myRecipes.count", { count: totalCount })}
                {totalPages > 1 && `, ${t("myRecipes.pageOf", { page: currentPage, totalPages })}`}
              </>
            )}
          </p>
        }
      >
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-7">
          <div className="relative md:flex-1 lg:w-72">
            <Search
              className="absolute left-1 top-1/2 -translate-y-1/2 text-muted"
              size={19}
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label={t("myRecipes.searchLabel")}
              placeholder={t("myRecipes.searchPlaceholder")}
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-9 pr-2 py-2.5 bg-transparent border-b-[1.5px] border-control focus:outline-none focus:border-darkTeal focus:shadow-[0_1.5px_0_0] focus:shadow-darkTeal"
            />
          </div>

          <div className="flex items-center gap-1">
            <label htmlFor="sort-by" className="text-muted">
              {t("myRecipes.sortBy")}
            </label>
            <select
              id="sort-by"
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value as RecipeSortBy)}
              className="py-2.5 px-1 bg-transparent font-semibold rounded cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-darkTeal"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {t(option.labelKey)}
                </option>
              ))}
            </select>
          </div>

          <Button onClick={() => navigate("/create-recipe")}>{t("menu.newRecipe")}</Button>
        </div>
      </PageHeading>

      <div className="page-width pt-8 pb-16">
        {/* Loading State */}
        {isLoading ? (
          <LoadingSpinner message={t("myRecipes.loading")} />
        ) : recipes.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16">
            <h2 className="font-display text-3xl font-bold mb-3">
              {debouncedSearchTerm ? t("myRecipes.noMatch") : t("myRecipes.empty")}
            </h2>
            <p className="text-muted mb-6 max-w-md mx-auto">
              {debouncedSearchTerm
                ? t("myRecipes.noMatchText", { searchTerm: debouncedSearchTerm })
                : t("myRecipes.emptyText")}
            </p>
            {!debouncedSearchTerm && (
              <Button onClick={() => navigate("/create-recipe")}>
                {t("myRecipes.createFirst")}
              </Button>
            )}
          </div>
        ) : (
          <>
            {/* Recipe list: two columns on computers, one on smaller screens */}
            <div className="grid lg:grid-cols-2 gap-x-12 gap-y-10">
              {recipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>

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
