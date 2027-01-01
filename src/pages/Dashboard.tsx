import { useNavigate } from "react-router-dom";
import { BookOpen, Clock, Carrot, ChefHat, User, Utensils } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useDashboardStats } from "../hooks/useDashboardStats";
import Layout from "../components/layout/Layout";
import PageHeading from "../components/layout/PageHeading";
import ActionCard from "../components/common/ActionCard";
import Button from "../components/common/Button";
import LoadingSpinner from "../components/common/LoadingSpinner";
import RecentRecipeLink from "../components/dashboard/RecentRecipeLink";
import StatCard from "../components/dashboard/StatCard";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { stats, isLoading } = useDashboardStats();

  if (!user) return null;

  return (
    <Layout>
      <PageHeading title={`${user.userName}'s Dashboard`} />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Stats Cards */}
        {isLoading ? (
          <LoadingSpinner message="Loading stats..." />
        ) : stats ? (
          <>
            {/* Stats: two and two on phones, four in a row on computers */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
              <StatCard
                icon={BookOpen}
                title="Total Recipes"
                value={stats.totalRecipes}
                subtitle="in your cookbook"
              />
              <StatCard
                icon={Clock}
                title="Avg Cook Time"
                value={`${stats.averageCookTime} min`}
                subtitle="per recipe"
              />
              <StatCard
                icon={ChefHat}
                title="Avg Total Time"
                value={`${stats.averageTotalTime} min`}
                subtitle="per recipe"
              />
              <StatCard icon={Utensils} title="Recipes by Category">
                <div className="w-full space-y-1">
                  {Object.entries(stats.recipesByCategory).map(([category, count]) => (
                    <div key={category} className="flex justify-between text-sm">
                      <span className="text-darkTeal/80">{category}</span>
                      <span className="font-bold text-darkTeal/80">{count}</span>
                    </div>
                  ))}
                </div>
              </StatCard>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-8">
              {/* Recent Recipes */}
              <div className="lg:col-span-2 bg-light rounded-2xl p-4 sm:p-6 border border-primary">
                <h3 className="font-display text-2xl font-bold text-darkTeal mb-4">
                  Recent Recipes
                </h3>
                {stats.recentRecipes && stats.recentRecipes.length > 0 ? (
                  <div className="space-y-3">
                    {stats.recentRecipes.map((recipe) => (
                      <RecentRecipeLink key={recipe.id} recipe={recipe} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-darkTeal mb-4">No recipes yet. Create your first recipe!</p>
                    <Button
                      variant="secondary"
                      onClick={() => navigate("/create-recipe")}
                      className="inline-flex items-center gap-2"
                    >
                      <ChefHat size={18} />
                      Create Recipe
                    </Button>
                  </div>
                )}
              </div>

              {/* Shortcuts: beside the recipes on computers, below them on smaller screens */}
              <div className="grid md:grid-cols-2 lg:grid-cols-1 gap-6 content-start">
                <ActionCard
                  icon={User}
                  title="My Profile"
                  description="Update your profile or change your password"
                  onClick={() => navigate("/my-profile")}
                />
                <ActionCard
                  icon={Carrot}
                  title="My Ingredients"
                  description="Add, rename or delete your own ingredients"
                  onClick={() => navigate("/my-ingredients")}
                />
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-dark/60">No data available</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
