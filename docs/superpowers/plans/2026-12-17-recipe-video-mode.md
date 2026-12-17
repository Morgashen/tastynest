# Recipe Video Mode Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add recipe-specific preview and full tutorial playback plus a searchable video-first Freestyle view for all 150 recipes.

**Architecture:** Keep the existing recipe catalog and add a separate video metadata map keyed by recipe ID. Use YouTube privacy-enhanced embeds for curated videos and generated YouTube search links whenever a video role has no verified match. Add a focused feed component and integrate it into the existing home client and recipe detail modal.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS, YouTube privacy-enhanced iframe embeds.

**Spec:** `docs/superpowers/specs/2026-12-17-recipe-video-mode-design.md`

## Global Constraints

- All 150 recipes remain available with either a verified video or a clearly labeled YouTube search fallback.
- Use `https://www.youtube-nocookie.com/embed/{videoId}` for curated inline playback.
- Do not autoplay video with sound.
- Preserve existing recipe instructions, favorites, ratings, and meal planning.
- Do not add a YouTube API key or new dependency.
- Do not present unrelated stock video as a recipe tutorial.

## Review Focus

- Missing recipe video metadata: show a search fallback and keep the recipe usable.
- Missing preview but present full video (and the inverse): each control behaves independently.
- Invalid or removed YouTube IDs: playback failure leaves recipe text and source links available.
- Narrow mobile viewport: video feed and recipe controls remain operable without horizontal overflow.
- Search/category filtering: the Freestyle view must filter the same 150-recipe catalog, not only featured recipes.

---

### Task 1: Define recipe video metadata and fallback helpers

**Files:**
- Modify: `src/lib/recipe-types.ts`
- Create: `src/lib/recipe-videos.ts`

**Interfaces:**
- Produces `RecipeVideoLink` with `youtubeId: string`, `title: string`, and `sourceUrl: string`.
- Produces `RecipeVideoSet` with optional `preview` and `full` `RecipeVideoLink` values.
- Produces `recipeVideos: Partial<Record<number, RecipeVideoSet>>` and `getRecipeVideoSearchUrl(title: string, role: "preview" | "full"): string`.

- [ ] Define the video metadata types in `src/lib/recipe-types.ts`; keep recipe associations in the ID keyed map rather than changing the recipe records.
- [ ] Add the ID keyed metadata map and a search URL helper that encodes the recipe title and role-specific terms.
- [ ] Populate only links that have been reviewed as reasonable matches; leave unverified roles absent so the search fallback is used.
- [ ] Manually inspect generated search URLs for a recipe title containing punctuation and confirm both video roles produce readable YouTube searches.

### Task 2: Build a reusable YouTube player and Freestyle feed

**Files:**
- Create: `src/app/recipe-video-player.tsx`
- Create: `src/app/recipe-video-feed.tsx`
- Modify: `src/app/home-client.tsx`

**Interfaces:**
- `RecipeVideoFeed` accepts `recipes: Recipe[]` and `onOpenRecipe: (recipe: Recipe) => void`.
- The component reads the video map and fallback helper from `src/lib/recipe-videos.ts`.

- [ ] Add the video-first feed with recipe search, category filtering, preview playback, and a full tutorial action for the complete catalog.
- [ ] Use recipe images as posters, explicit play controls, iframe titles, and visible source/search links.
- [ ] Add a Freestyle entry point to the existing home view and wire it to the feed without changing existing favorites or meal-plan behavior.
- [ ] Manually check a featured recipe, an additional recipe, and a recipe with no curated video; each must remain discoverable and offer a useful action.

### Task 3: Add preview and full tutorial controls to recipe details

**Files:**
- Modify: `src/app/home-client.tsx`

**Interfaces:**
- Recipe detail UI reads the same `RecipeVideoSet` and `getRecipeVideoSearchUrl` used by Freestyle.

- [ ] Replace the generic Mixkit player presentation with separate Preview and Full tutorial controls backed by curated YouTube video IDs.
- [ ] Remove the obsolete `videoPreview` field and `RecipeVideoPreview` type after all consumers use the shared YouTube metadata map.
- [ ] Show a labeled YouTube search fallback independently for any missing role.
- [ ] Keep ingredients, steps, attribution, and recipe actions available when an embed fails or is absent.
- [ ] Manually verify switching video roles and opening a recipe with no curated videos.

### Task 4: Review video coverage and the finished experience

**Files:**
- Modify: `src/lib/recipe-videos.ts`
- Modify: `src/app/recipe-video-feed.tsx`
- Modify: `src/app/home-client.tsx`

- [ ] Review every curated entry against the recipe name; remove mismatches and rely on the search fallback where no suitable video is verified.
- [ ] Manually walk through all 150 recipe records and confirm each appears in Freestyle and has at least a preview/full video or a labeled search fallback.
- [ ] Manually review keyboard controls, mobile layout, reduced-motion behavior, and the existing recipe detail actions.
