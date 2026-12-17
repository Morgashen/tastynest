import Image from "next/image";
import type { Recipe, RecipeVideoRole } from "@/lib/recipe-types";
import { getRecipeVideoSearchUrl, recipeVideos } from "@/lib/recipe-videos";

export default function RecipeVideoPlayer({
  recipe,
  role,
  compact = false,
}: {
  recipe: Recipe;
  role: RecipeVideoRole;
  compact?: boolean;
}) {
  const video = recipeVideos[recipe.id]?.[role];

  return (
    <div>
      {video ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0`}
          title={`${recipe.title}: ${role === "preview" ? "video preview" : "full recipe tutorial"}`}
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="aspect-video w-full rounded-2xl bg-[#222]"
        />
      ) : (
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#e9e7df]">
          <Image
            src={recipe.image}
            alt=""
            fill
            sizes={
              compact
                ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                : "(max-width: 760px) 100vw, 760px"
            }
            className="object-cover"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#252a22]/55 p-4 text-center text-white">
            <p className="text-sm font-semibold">
              {role === "preview" ? "Preview" : "Full tutorial"} not curated yet
            </p>
            <a
              href={getRecipeVideoSearchUrl(recipe.title, role)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#46583f] transition hover:bg-[#edf1e9]"
            >
              Find {role === "preview" ? "a preview" : "a full tutorial"} on
              YouTube
            </a>
          </div>
        </div>
      )}
      {video && (
        <p className="mt-2 text-xs text-[#858b7e]">
          {video.title} ·{" "}
          <a
            href={video.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-2"
          >
            Open on YouTube
          </a>
        </p>
      )}
    </div>
  );
}
