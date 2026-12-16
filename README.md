# Tastynest

A recipe discovery and meal-planning app built with Next.js, Tailwind CSS, and Supabase.

## Features

- 150 recipes across breakfast, lunch, and dinner (50 per category)
- Measured ingredients, servings, step-by-step directions, and cooking tips
- Ingredient-specific illustrated thumbnails in each recipe
- Serving counts on recipe cards and in the meal plan
- Add recipes to a chosen weekday and remove them from the meal plan
- Popular recipes curated from the highest-rated dishes
- Search by recipe name or ingredient
- Saved favorites and weekly meal planning for signed-in users
- Signed-in users can add and update their own recipe ratings
- Supabase-ready recipes and meal plans
- Email/password and Google sign-in
- Unique recipe photos with visible creator, source, and license credits

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Recipe photos

The additional recipes use locally optimized WebP photos from Openverse. Their
creator, source, and license are shown on recipe cards and in the recipe
details. Keep `src/lib/additional-recipe-images.ts` and
`public/recipe-images/` together so image attribution remains available.

## Supabase setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and add your project URL and publishable key.
   The legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` variable is also supported.
3. In Google Cloud, create an OAuth client and add the callback URL shown by
   your Supabase project (usually
   `https://<project-ref>.supabase.co/auth/v1/callback`) as an authorized
   redirect URI.
4. In Supabase Auth, enable email/password sign-in and Google, then enter the
   Google OAuth client ID and secret in the Google provider settings. Set the
   site URL to `http://localhost:3000` and add
   `http://localhost:3000/auth/callback` to the allowed redirect URLs. Add your
   production callback URL there as well when deploying.
5. Run `supabase/schema.sql` in the Supabase SQL editor to enable public recipe
   reads, and owner-only favorites, meal plans, and recipe ratings.
6. Start the app with `npm run dev`, then create an account or sign in at
   `/login`.

Never put a Supabase service-role key in `.env.local`, any `NEXT_PUBLIC_*`
variable, or client-side code. Favorite, meal-plan, and rating isolation is
enforced by Supabase row level security; sign-in UI alone is not the security
boundary.
Existing meal plans without an owner remain inaccessible to normal users;
assign them safely to an account before making them available again. The initial
meal plan is read in a Server Component using the user's Supabase cookies;
interactive updates still rely on RLS.
Keep the Google OAuth client secret in Supabase provider settings; never put it
in client-side code or a `NEXT_PUBLIC_*` variable.
