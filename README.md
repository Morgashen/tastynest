# Tastynest

A recipe discovery and meal-planning app built with Next.js, Tailwind CSS, and Supabase.

## Features

- 18 sample recipes across breakfast, lunch, and dinner
- Measured ingredients, servings, step-by-step directions, and cooking tips
- Ingredient-specific illustrated thumbnails in each recipe
- Serving counts on recipe cards and in the meal plan
- Add recipes to a chosen weekday and remove them from the meal plan
- Popular recipes curated from the highest-rated dishes
- Search by recipe name or ingredient
- Favorites and weekly meal planning
- Supabase-ready recipes and meal plans

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and add your project URL and publishable key.
   The legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` variable is also supported.
3. In Supabase Auth, enable email/password sign-in, email confirmation, and set
   the local site URL to `http://localhost:3000` (and your production URL when
   deploying).
4. Run `supabase/schema.sql` in the Supabase SQL editor to enable public recipe
   reads and owner-only meal-plan access.
5. Start the app with `npm run dev`, then create an account at `/login`.

Never put a Supabase service-role key in `.env.local`, any `NEXT_PUBLIC_*`
variable, or client-side code. Meal-plan isolation is enforced by Supabase row
level security; sign-in UI alone is not the security boundary. Existing meal
plans without an owner remain inaccessible to normal users; assign them safely
to an account before making them available again.
