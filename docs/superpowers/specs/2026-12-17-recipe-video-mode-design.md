# Recipe Video Mode Design

## Intent

Make TastyNest more engaging and useful to a wider audience by pairing recipes
with short visual previews and complete cooking videos. Add a video-first
"Freestyle" mode for browsing and cooking along.

## Current state

The app contains 150 recipes. Three featured recipes have Mixkit stock clips;
the rest have no video metadata. Recipe cards open a detail modal with an image,
ingredients, and written instructions. There is no video catalog or video-first
browsing mode.

## Goals

- Offer a short preview and a full tutorial for each recipe when a suitable
  public video exists.
- Keep every recipe discoverable in video mode, even before a video is curated,
  with a YouTube search fallback for that recipe.
- Let visitors browse videos by recipe, category, and existing recipe search,
  then open the recipe and cook alongside the video and written instructions.
- Use responsive, accessible playback controls and avoid autoplay with sound.

## Non-goals

- Recording, generating, or hosting original video files.
- Uploading videos or accepting user-generated video content.
- Replacing the existing written recipe instructions, favorites, ratings, or
  meal planning.
- Adding a YouTube API key or dynamically selecting videos without review.

## Approaches considered

1. **Curated video links with YouTube search fallback (chosen).** Store reviewed
   preview and full tutorial video references with each recipe. When either is
   missing, offer a search for the exact recipe title. This gives visitors
   inline playback for verified matches while keeping all recipes represented.
   It requires sourcing and checking recipe-specific videos.
2. **Search suggestions for every recipe.** Generate YouTube searches at
   runtime. This is quick to cover the catalog, but cannot ensure that results
   match the dish and inline results require a YouTube API key and quota.
3. **Links supplied by the owner.** This ensures the owner approves every
   choice, but needs a complete video list before the feature can be populated.

## Experience

Recipe detail:

```text
┌─────────────────────────────────────────┐
│ [ Preview ] [ Full tutorial ]           │
│                                         │
│            YouTube player               │
│                                         │
├─────────────────────────────────────────┤
│ Recipe name   • time   • servings        │
│ Ingredients and written steps            │
│ [Open YouTube search if video is missing]│
└─────────────────────────────────────────┘
```

Freestyle is a video-first recipe feed rather than a separate recipe builder:
visitors can browse recipe videos, search or filter them, open a tutorial, and
see the recipe's ingredients and steps alongside it. Cards use the recipe photo
as the poster; playback begins only after an explicit visitor action.

## Data and playback

- Extend recipe video metadata to support a preview video and a full tutorial
  video independently. Each curated entry records its YouTube video ID, title,
  and source URL.
- Use YouTube's privacy-enhanced embed host for inline playback.
- If a preview or full tutorial is not yet verified, show a clearly labeled
  YouTube search link built from the recipe title. Never present an unrelated
  stock clip as that recipe's tutorial.
- Retain source attribution for the existing Mixkit clips only if they remain
  useful as generic food ambience; otherwise replace them with curated recipe
  videos or the recipe image.
- Do not embed a video solely because its title contains similar words; review
  the video for a reasonable match before marking it as curated.

## Constraints and open implementation calls

- There are no provided video URLs or YouTube credentials. The fallback will
  use ordinary YouTube search links, so it needs no API key.
- A public video may be removed, restricted, or unavailable for embedding. The
  UI must keep the recipe usable and provide a direct source link when that
  happens.
- The builder will choose the smallest metadata shape that supports both video
  roles and fallback behavior without changing the existing recipe database.

## Acceptance checks

- All 150 recipes appear in Freestyle and have a usable recipe-specific video
  or a clearly labeled YouTube search fallback.
- A curated preview and a full tutorial can be opened separately from recipe
  details.
- Missing, restricted, or failed videos do not hide the recipe, ingredients,
  or written steps.
- Search/category browsing and mobile layout remain usable.
