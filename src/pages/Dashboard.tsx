import { useNavigate } from "react-router-dom";
import { BookOpen, Clock, Carrot, ChefHat, User, Utensils } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useDashboardStats } from "../hooks/useDashboardStats";
import Layout from "../components/layout/Layout";
import PageHeading from "../components/layout/PageHeading";
import Avatar from "../components/common/Avatar";
import Button from "../components/common/Button";
import LoadingSpinner from "../components/common/LoadingSpinner";
import StatCard from "../components/dashboard/StatCard";
import { getImageUrl } from "../utils/imageUrl";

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
            {/* Stats Grid - 4 columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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
              {/* Stat 4: Recipes by Category - Compact */}
              <div className="bg-light rounded-2xl p-6 border border-secondary">
                <div className="flex flex-col items-center text-center">
                  <div className="bg-primary/20 p-4 rounded-full mb-4">
                    <Utensils size={28} className="text-darkTeal" />
                  </div>
                  <h3 className="text-darkTeal text-sm font-medium mb-3">Recipes by Category</h3>
                  <div className="w-full space-y-1">
                    {Object.entries(stats.recipesByCategory).map(([category, count]) => (
                      <div key={category} className="flex justify-between text-sm">
                        <span className="text-darkTeal/80">{category}</span>
                        <span className="font-bold text-darkTeal/80">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Two Column Layout: Recent Recipes + Profile */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              {/* Left: Recent Recipes (3/4 width)*/}
              <div className="md:col-span-3 bg-light rounded-2xl p-6 border border-primary">
                <h3 className="font-display text-2xl font-bold text-darkTeal mb-4">
                  Recent Recipes
                </h3>
                {stats.recentRecipes && stats.recentRecipes.length > 0 ? (
                  <div className="space-y-3">
                    {stats.recentRecipes.map((recipe) => (
                      <div
                        key={recipe.id}
                        onClick={() => navigate(`/recipe/${recipe.id}`)}
                        className="flex items-center justify-between p-4 bg-darkTeal/10 hover:bg-primary/30 rounded-lg cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          {recipe.imagePath ? (
                            <img
                              src={getImageUrl(recipe.imagePath) ?? undefined}
                              alt={recipe.title}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                          ) : (
                            <div className="w-16 h-16 rounded-lg bg-darkTeal/10 flex items-center justify-center">
                              <ChefHat className="text-darkTeal" size={24} />
                            </div>
                          )}
                          <div>
                            <p className="font-semibold text-darkTeal text-lg">{recipe.title}</p>
                            <p className="text-sm text-darkTeal">
                              {recipe.categoryName} • {recipe.cookTime} min cook time
                            </p>
                          </div>
                        </div>
                        <div className="text-sm text-darkTeal/60">
                          {new Date(recipe.createdAt).toLocaleDateString()}
                        </div>
                      </div>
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

              {/* Right: User Profile (1/4 width) */}
              <div className="bg-light rounded-2xl p-6 border border-primary">
                <h3 className="font-display text-xl font-bold text-darkTeal mb-4 text-center">
                  My Profile
                </h3>

                <div className="flex flex-col items-center text-center mb-6">
                  <Avatar
                    userName={user.userName}
                    avatarColor={user.avatarColor}
                    size="xl"
                    className="mb-4"
                  />
                  <h4 className="font-semibold text-darkTeal text-lg mb-1">{user.userName}</h4>
                  <p className="text-darkTeal/60 text-sm mb-4">{user.email}</p>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <Button
                    variant="secondary"
                    onClick={() => navigate("/my-profile")}
                    className="flex items-center justify-center gap-2 text-sm"
                    fullWidth
                  >
                    <User size={18} />
                    Go to My Profile
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => navigate("/my-ingredients")}
                    className="flex items-center justify-center gap-2 text-sm"
                    fullWidth
                  >
                    <Carrot size={18} />
                    My Ingredients
                  </Button>
                </div>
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
