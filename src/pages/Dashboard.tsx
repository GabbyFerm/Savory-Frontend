import { useNavigate } from "react-router-dom";
import { Carrot, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useDashboardStats } from "../hooks/useDashboardStats";
import { formatMinutes } from "../utils/formatMinutes";
import Layout from "../components/layout/Layout";
import PageHeading from "../components/layout/PageHeading";
import ActionRow from "../components/common/ActionRow";
import Button from "../components/common/Button";
import FactList from "../components/common/FactList";
import LoadingSpinner from "../components/common/LoadingSpinner";
import FeaturedRecipe from "../components/dashboard/FeaturedRecipe";
import RecentRecipeLink from "../components/dashboard/RecentRecipeLink";
import type { DashboardStats } from "../types";

/** The averages say nothing until there is a recipe, so they are left out when they are 0 */
const getFacts = ({ totalRecipes, averageCookTime, averageTotalTime }: DashboardStats) =>
  [
    { label: "Recipes", value: String(totalRecipes) },
    { label: "Average cook time", value: formatMinutes(Math.round(averageCookTime)) },
    { label: "Average total time", value: formatMinutes(Math.round(averageTotalTime)) },
  ].filter(({ value }) => value);

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { stats, isLoading } = useDashboardStats();

  if (!user) return null;

  const renderRecentRecipes = ([newestRecipe, ...olderRecipes]: DashboardStats["recentRecipes"]) =>
    newestRecipe ? (
      <div className="grid lg:grid-cols-[7fr_5fr] gap-8 lg:gap-14">
        <FeaturedRecipe recipe={newestRecipe} />
        <div className="space-y-6">
          {olderRecipes.map((recipe) => (
            <RecentRecipeLink key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>
    ) : (
      <>
        <p className="text-muted mb-5">
          No recipes yet. The ones you add will show up here, with the newest first.
        </p>
        <Button variant="secondary" onClick={() => navigate("/create-recipe")}>
          Create your first recipe
        </Button>
      </>
    );

  const renderContent = () => {
    if (isLoading) return <LoadingSpinner message="Loading your dashboard..." />;
    if (!stats) return <p className="text-muted">Your dashboard could not be loaded.</p>;

    const categories = Object.entries(stats.recipesByCategory);

    return (
      <div className="space-y-14">
        <FactList facts={getFacts(stats)} />

        <section>
          <h2 className="font-display text-3xl font-bold mb-5">Recent recipes</h2>
          {renderRecentRecipes(stats.recentRecipes ?? [])}
        </section>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {categories.length > 0 && (
            <section>
              <h2 className="font-display text-3xl font-bold mb-3">Your categories</h2>
              <dl>
                {categories.map(([category, count]) => (
                  <div key={category} className="flex justify-between py-2.5 border-b border-line">
                    <dt>{category}</dt>
                    <dd className="font-medium text-darkTeal">{count}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section>
            <h2 className="font-display text-3xl font-bold mb-1">Shortcuts</h2>
            <ActionRow
              icon={Carrot}
              title="My ingredients"
              description="Add, rename or delete your own ingredients"
              onClick={() => navigate("/my-ingredients")}
            />
            <ActionRow
              icon={User}
              title="My profile"
              description="Update your profile or change your password"
              onClick={() => navigate("/my-profile")}
            />
          </section>
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <PageHeading title={`Hello, ${user.userName}`} tabTitle="Dashboard" />
      <div className="page-width pt-6 pb-16">{renderContent()}</div>
    </Layout>
  );
}
