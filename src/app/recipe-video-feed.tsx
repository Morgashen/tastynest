"use client";

import { useMemo, useState } from "react";
import { Play, PlayCircle, Search, Utensils, X } from "lucide-react";
import type { Recipe, RecipeVideoRole } from "@/lib/recipe-types";
import { recipeVideos } from "@/lib/recipe-videos";
import RecipeVideoPlayer from "./recipe-video-player";

function VideoRecipeCard({
  recipe,
  onOpenRecipe,
}: {
  recipe: Recipe;
  onOpenRecipe: (recipe: Recipe) => void;
}) {
  const initialRole: RecipeVideoRole = recipeVideos[recipe.id]?.preview
    ? "preview"
    : "full";
  const [role, setRole] = useState<RecipeVideoRole>(initialRole);

  return (
    <article className="overflow-hidden rounded-[22px] border border-[#e5e4dc] bg-white shadow-[0_8px_30px_rgba(65,74,58,0.06)]">
      <div className="p-3">
        <RecipeVideoPlayer recipe={recipe} role={role} compact />
      </div>
      <div className="relative px-5 pb-5">
        <button
          type="button"
          onClick={() => onOpenRecipe(recipe)}
          aria-label={`Open ${recipe.title} recipe`}
          className="absolute inset-0 z-10 rounded-b-[22px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526b49]"
        />
        <div className="pointer-events-none relative z-20">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#92998b]">
          {recipe.category} · {recipe.time} min
        </p>
        <h3
          className="mb-2 text-xl leading-tight font-semibold text-[#30382f]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {recipe.title}
        </h3>
        <p className="mb-4 line-clamp-2 min-h-10 text-sm leading-5 text-[#7a7f74]">
          {recipe.description}
        </p>
        <div className="mb-4 flex gap-2">
          {(["preview", "full"] as const).map((videoRole) => (
            <button
              key={videoRole}
              type="button"
              onClick={() => setRole(videoRole)}
              aria-pressed={role === videoRole}
              className={`pointer-events-auto flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition ${
                role === videoRole
                  ? "bg-[#526b49] text-white"
                  : "border border-[#dedfd6] bg-white text-[#697064] hover:border-[#bdc5b6]"
              }`}
            >
              {videoRole === "preview" ? (
                <Play size={13} fill="currentColor" />
              ) : (
                <Utensils size={13} />
              )}
              {videoRole === "preview" ? "Preview" : "Full tutorial"}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onOpenRecipe(recipe)}
          className="pointer-events-auto flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#dce4d5] bg-[#edf1e9] text-sm font-bold text-[#526b49] transition hover:bg-[#e3eadc]"
        >
          Cook this recipe
        </button>
        </div>
      </div>
    </article>
  );
}

export default function RecipeVideoFeed({
  recipes,
  onOpenRecipe,
}: {
  recipes: Recipe[];
  onOpenRecipe: (recipe: Recipe) => void;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [onlyPlayable, setOnlyPlayable] = useState(false);
  const playableRecipeCount = useMemo(
    () =>
      recipes.filter(
        (recipe) => recipeVideos[recipe.id]?.preview || recipeVideos[recipe.id]?.full,
      ).length,
    [recipes],
  );
  const categories = useMemo(
    () => ["All", ...new Set(recipes.map((recipe) => recipe.category))],
    [recipes],
  );
  const filteredRecipes = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return recipes.filter((recipe) => {
      const matchesCategory =
        category === "All" || recipe.category === category;
      const matchesPlayable =
        !onlyPlayable ||
        Boolean(recipeVideos[recipe.id]?.preview || recipeVideos[recipe.id]?.full);
      const matchesQuery =
        !normalizedQuery ||
        recipe.title.toLowerCase().includes(normalizedQuery) ||
        recipe.description.toLowerCase().includes(normalizedQuery) ||
        recipe.ingredients.some((ingredient) =>
          ingredient.toLowerCase().includes(normalizedQuery),
        );

      return matchesCategory && matchesPlayable && matchesQuery;
    });
  }, [category, onlyPlayable, query, recipes]);
  const visiblePlayableCount = filteredRecipes.filter(
    (recipe) => recipeVideos[recipe.id]?.preview || recipeVideos[recipe.id]?.full,
  ).length;

  return (
    <section aria-labelledby="freestyle-heading" className="mt-10">
      <div className="mb-7">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a9f93]">
          Watch, cook, make it yours
        </p>
        <h2
          id="freestyle-heading"
          className="text-[32px] leading-tight font-semibold text-[#30382f] sm:text-[38px]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Freestyle cooking
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#747a6e]">
          Watch the recipes with curated videos, or open a recipe-specific
          YouTube search for the rest. Every recipe also has written steps and a
          visual cook-along guide.
        </p>
      </div>

      <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-[#e5e4dc] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-[#697064]">
          <span className="font-bold text-[#30382f]">{playableRecipeCount} recipes</span>
          {" have a video ready to play. The other "}
          {recipes.length - playableRecipeCount}
          {" open a YouTube search for that recipe."}
        </p>
        <button
          type="button"
          onClick={() => setOnlyPlayable((current) => !current)}
          aria-pressed={onlyPlayable}
          className={`flex h-10 shrink-0 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition ${
            onlyPlayable
              ? "bg-[#526b49] text-white"
              : "border border-[#dce4d5] bg-[#edf1e9] text-[#526b49] hover:bg-[#e3eadc]"
          }`}
        >
          <PlayCircle size={17} />
          {onlyPlayable ? "Showing playable videos" : "Show playable videos"}
        </button>
      </div>

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex w-full max-w-[520px] items-center rounded-full border border-[#dedfd6] bg-white px-5 shadow-[0_5px_24px_rgba(53,65,48,0.04)]">
          <Search size={18} className="text-[#9da497]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search videos, recipes, or ingredients"
            aria-label="Search videos, recipes, or ingredients"
            className="h-13 w-full bg-transparent px-3 text-sm outline-none placeholder:text-[#a4a89e]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-[#969b90]"
              aria-label="Clear video search"
            >
              <X size={16} />
            </button>
          )}
        </div>
        <div
          aria-label="Filter freestyle videos by category"
          className="flex gap-2 overflow-x-auto pb-1"
        >
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`h-10 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition ${
                category === item
                  ? "bg-[#526b49] text-white"
                  : "border border-[#dedfd6] bg-white text-[#73796e] hover:border-[#bdc5b6]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-4 text-sm text-[#858b7e]">
        {filteredRecipes.length} {filteredRecipes.length === 1 ? "recipe" : "recipes"} to explore
        {" · "}
        {visiblePlayableCount} with an embedded video
      </p>

      {filteredRecipes.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRecipes.map((recipe) => (
            <VideoRecipeCard
              key={recipe.id}
              recipe={recipe}
              onOpenRecipe={onOpenRecipe}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-[22px] border border-dashed border-[#d7dacd] py-16 text-center">
          <p className="text-lg font-semibold text-[#596153]">No recipes found</p>
          <p className="mt-2 text-sm text-[#969b91]">
            Try a different search or category.
          </p>
        </div>
      )}
    </section>
  );
}
