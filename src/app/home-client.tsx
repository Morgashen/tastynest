"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createClient as createSupabaseClient } from "@/lib/supabase/client";
import { additionalRecipes } from "@/lib/additional-recipes";
import type {
  Recipe,
  RecipeImageCredit,
  RecipeVideoRole,
} from "@/lib/recipe-types";
import { recipeVideos } from "@/lib/recipe-videos";
const RecipeVideoFeed = dynamic(() => import("./recipe-video-feed"), {
  loading: () => (
    <p className="mt-10 rounded-2xl border border-[#e5e4dc] bg-white p-6 text-center text-sm text-[#697064]">
      Loading recipe videos...
    </p>
  ),
});
const RecipeVideoPlayer = dynamic(() => import("./recipe-video-player"));
const RecipeCookAlong = dynamic(() => import("./recipe-cook-along"));
import {
  CalendarDays,
  ChefHat,
  Flame,
  Heart,
  House,
  LogIn,
  LogOut,
  Minus,
  Plus,
  Play,
  Search,
  Clock3,
  Star,
  Trash2,
  Users,
  X,
} from "lucide-react";

function RecipeImageAttribution({
  credit,
  className,
}: {
  credit: RecipeImageCredit;
  className: string;
}) {
  const licenseName =
    credit.license === "cc0"
      ? `CC0 ${credit.licenseVersion}`
      : `CC ${credit.license.toUpperCase()} ${credit.licenseVersion}`;

  return (
    <p className={className}>
      Photo &quot;{credit.title}&quot; by{" "}
      <a
        href={credit.creatorUrl ?? credit.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2"
      >
        {credit.creator}
      </a>
      {" · "}
      <a
        href={credit.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2"
      >
        Source
      </a>
      {" · "}
      <a
        href={credit.licenseUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2"
      >
        {licenseName}
      </a>
      {" · Resized and converted to WebP"}
    </p>
  );
}

export type InitialMealPlanRow = {
  day_of_week: string;
  recipe_key: number;
};

export type HomeProps = {
  initialUserId: string | null;
  initialMealPlan: InitialMealPlanRow[];
  initialPlanLoaded: boolean;
  initialAuthMessage: string | null;
  initialPlanError: string | null;
};

type UserRecipeRatingState = {
  userId: string;
  recipeId: number;
  rating: number | null;
  error: string | null;
  status: string | null;
  saving: boolean;
};

type UserFavoritesState = {
  userId: string;
  recipeIds: number[];
  error: string | null;
};

function userRecipeRatingMatches(
  state: UserRecipeRatingState | null,
  userId: string,
  recipeId: number,
): state is UserRecipeRatingState {
  return state?.userId === userId && state.recipeId === recipeId;
}

function userFavoritesMatch(
  state: UserFavoritesState | null,
  userId: string,
): state is UserFavoritesState {
  return state?.userId === userId;
}

function getUserDisplayName(user: User) {
  const metadataName = [
    user.user_metadata.full_name,
    user.user_metadata.name,
    user.user_metadata.given_name,
  ].find(
    (value): value is string =>
      typeof value === "string" && value.trim().length > 0,
  );

  return metadataName?.trim() || user.email?.split("@")[0] || "Your account";
}

const featuredRecipes: Recipe[] = [
  {
    id: 1,
    title: "Creamy Tomato Pasta",
    description: "Silky tomato sauce, basil, and parmesan.",
    category: "Dinner",
    time: 25,
    servings: 2,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "200 g dried pasta",
      "1 tbsp olive oil",
      "2 garlic cloves, minced",
      "400 g canned chopped tomatoes",
      "80 ml heavy cream",
      "25 g finely grated parmesan",
      "8 fresh basil leaves",
      "Salt and black pepper",
    ],
    instructions: [
      "Bring a large pot of well-salted water to a boil. Cook the pasta until just al dente according to the package, then reserve 120 ml of pasta water before draining.",
      "While the pasta cooks, warm the olive oil in a wide pan over medium-low heat. Add the garlic and cook for 30 seconds, just until fragrant.",
      "Add the tomatoes, a pinch of salt, and black pepper. Simmer gently for 10 minutes, stirring occasionally, until the sauce thickens slightly.",
      "Stir in the cream and simmer for 2 minutes. Add the drained pasta and parmesan, tossing until glossy. Loosen with a splash of reserved pasta water as needed.",
      "Tear in the basil, taste for seasoning, and serve with extra parmesan.",
    ],
    tip: "Keep the garlic pale and finish the pasta in the sauce; the starchy pasta water helps it cling to every piece.",
  },
  {
    id: 2,
    title: "Garden Avocado Toast",
    description: "Smashed avocado, soft egg, and fresh herbs.",
    category: "Breakfast",
    time: 10,
    servings: 2,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "2 thick slices sourdough bread",
      "1 ripe avocado",
      "2 large eggs",
      "1 tsp lemon juice",
      "1 tbsp chopped chives",
      "1 tsp olive oil",
      "Salt and black pepper",
    ],
    instructions: [
      "Toast the sourdough until crisp and golden.",
      "Halve and pit the avocado. Scoop it into a bowl, add lemon juice, a pinch of salt, and pepper, then mash lightly so some chunks remain.",
      "Bring a small pan of water to a gentle simmer. Poach the eggs for about 3 to 4 minutes, or fry them in the olive oil until the whites are set and the yolks are still soft.",
      "Spread the avocado over the warm toast, top with an egg, and finish with chives and black pepper.",
    ],
    tip: "Use a just-ripe avocado and season it before spreading; the lemon keeps the flavor bright and prevents browning.",
  },
  {
    id: 3,
    title: "Citrus Salmon Bowl",
    description: "Roasted salmon with quinoa and bright citrus.",
    category: "Lunch",
    time: 35,
    servings: 2,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "2 salmon fillets, about 150 g each",
      "120 g dry quinoa",
      "1 orange",
      "1/2 cucumber, diced",
      "1/2 avocado, sliced",
      "1 tbsp olive oil",
      "Salt and black pepper",
    ],
    instructions: [
      "Heat the oven to 200°C. Rinse the quinoa, then simmer it in 240 ml water with a pinch of salt for 15 minutes. Cover, rest for 5 minutes, and fluff with a fork.",
      "Place the salmon on a lined tray, brush with half the olive oil, and season. Roast for 10 to 12 minutes, until it flakes easily and reaches 63°C at the thickest part.",
      "Cut the orange into segments, reserving a little juice. Toss the cucumber with the remaining olive oil, orange juice, salt, and pepper.",
      "Divide the quinoa between bowls. Add the cucumber, orange, avocado, and salmon, then spoon over any citrus dressing.",
    ],
    tip: "Check the salmon early; removing it as soon as it reaches 63°C keeps it moist while meeting the recommended safe temperature.",
  },
  {
    id: 4,
    title: "Wild Mushroom Risotto",
    description: "Earthy mushrooms and a creamy arborio finish.",
    category: "Dinner",
    time: 45,
    servings: 2,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "180 g arborio rice",
      "200 g mixed mushrooms, sliced",
      "700 ml warm vegetable or chicken stock",
      "1 small shallot, finely chopped",
      "100 ml dry white wine",
      "25 g butter",
      "40 g finely grated parmesan",
      "1 tbsp olive oil",
      "Salt and black pepper",
    ],
    instructions: [
      "Keep the stock warm in a small saucepan. In a wide pan, heat the olive oil and cook the mushrooms over medium-high heat until browned; season and set aside.",
      "Lower the heat, add half the butter and the shallot, and cook for 2 minutes until soft. Stir in the rice and toast for 1 minute until the grains look slightly translucent at the edges.",
      "Pour in the wine and stir until almost fully absorbed. Add warm stock one ladle at a time, stirring often and letting each addition absorb before adding the next.",
      "After 18 to 20 minutes, taste the rice. It should be tender with a slight bite and the risotto should flow gently when stirred.",
      "Fold in the mushrooms, remaining butter, and parmesan. Rest for 1 minute, adjust seasoning, and serve immediately.",
    ],
    tip: "Add stock warm and gradually. Frequent stirring releases the rice starch for a creamy texture without needing extra cream.",
  },
  {
    id: 5,
    title: "Berry Yogurt Parfait",
    description: "Greek yogurt, berries, honey, and granola.",
    category: "Breakfast",
    time: 8,
    servings: 2,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "300 g thick Greek yogurt",
      "75 g blueberries",
      "75 g strawberries, sliced",
      "60 g crunchy granola",
      "1 tbsp honey",
      "1 tsp lemon zest (optional)",
    ],
    instructions: [
      "Rinse the berries and pat them dry. Slice the strawberries.",
      "Spoon half the yogurt into two glasses or bowls. Add a layer of berries and granola.",
      "Repeat with the remaining yogurt, berries, and granola.",
      "Drizzle with honey and finish with lemon zest if using. Serve straight away so the granola stays crunchy.",
    ],
    tip: "For make-ahead breakfasts, keep the granola separate and add it just before eating.",
  },
  {
    id: 6,
    title: "Mediterranean Salad",
    description: "Crunchy vegetables, feta, olives, and lemon.",
    category: "Lunch",
    time: 15,
    servings: 2,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "2 ripe tomatoes, cut into wedges",
      "1/2 cucumber, thickly sliced",
      "75 g feta, crumbled",
      "40 g pitted Kalamata olives",
      "2 tbsp extra-virgin olive oil",
      "1 tbsp lemon juice",
      "1/2 tsp dried oregano",
      "Salt and black pepper",
    ],
    instructions: [
      "Cut the tomatoes and cucumber into generous bite-size pieces and place them in a serving bowl.",
      "Add the olives and feta. Whisk the olive oil, lemon juice, oregano, and a little black pepper together.",
      "Pour the dressing over the vegetables and toss gently. Taste before adding salt because feta and olives are already salty.",
      "Let the salad stand for 5 minutes, then serve while the vegetables are still crisp.",
    ],
    tip: "Use ripe tomatoes at room temperature and add the feta last so it stays in soft, creamy pieces.",
  },
  {
    id: 7,
    title: "Fluffy Buttermilk Pancakes",
    description: "Golden, tender pancakes with berries and maple syrup.",
    category: "Breakfast",
    time: 20,
    servings: 2,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "150 g all-purpose flour",
      "1 tbsp sugar",
      "1 tsp baking powder",
      "1/4 tsp baking soda",
      "1 large egg",
      "200 ml buttermilk",
      "25 g melted butter, plus extra for the pan",
      "75 g blueberries",
      "Maple syrup, to serve",
    ],
    instructions: [
      "Whisk the flour, sugar, baking powder, baking soda, and a pinch of salt in a bowl.",
      "In a second bowl, whisk the egg, buttermilk, and melted butter. Pour into the dry ingredients and fold just until combined; a few small lumps are fine.",
      "Rest the batter for 5 minutes while a lightly buttered skillet heats over medium-low.",
      "Spoon about 60 ml batter per pancake into the pan. Scatter a few blueberries on top. Cook until bubbles form and the edges look set, about 2 minutes, then flip and cook for 1 to 2 minutes more.",
      "Serve warm with maple syrup and extra berries.",
    ],
    tip: "Avoid overmixing and keep the pan at medium-low; both help the pancakes stay tender and cook through without burning.",
  },
  {
    id: 8,
    title: "Green Shakshuka",
    description: "Eggs baked in a herby spinach and feta skillet.",
    category: "Breakfast",
    time: 30,
    servings: 2,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "4 large eggs",
      "150 g baby spinach",
      "2 green onions, sliced",
      "1 garlic clove, minced",
      "1/2 tsp ground cumin",
      "50 g crumbled feta",
      "1 tbsp olive oil",
      "2 tbsp chopped parsley",
      "Salt and black pepper",
    ],
    instructions: [
      "Heat the olive oil in a covered skillet over medium heat. Add the green onions and cook for 2 minutes, then stir in the garlic and cumin for 30 seconds.",
      "Add the spinach in handfuls and cook until wilted. Season lightly and spread the greens evenly across the pan.",
      "Make four small wells in the greens and crack an egg into each. Sprinkle the feta around the eggs.",
      "Cover and cook over low heat for 5 to 8 minutes, until the whites are set and the yolks reach your preferred doneness.",
      "Finish with parsley and black pepper. Serve from the skillet with warm bread.",
    ],
    tip: "Keep the heat low once the eggs go in; gentle covered cooking sets the whites without overcooking the yolks.",
  },
  {
    id: 9,
    title: "Banana Oat Breakfast Bowl",
    description: "Warm oats topped with banana, walnuts, and cinnamon.",
    category: "Breakfast",
    time: 12,
    servings: 2,
    rating: 4.6,
    image: "/recipe-images/9.webp",
    imageCredit: {
      title: "Oatmeal Chia, banana, walnuts",
      creator: "Jakub Kapusnak",
      sourceUrl:
        "https://www.rawpixel.com/image/447790/free-photo-image-oatmeal-sesame-banana",
      license: "cc0",
      licenseVersion: "1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    ingredients: [
      "100 g rolled oats",
      "300 ml milk or unsweetened oat milk",
      "1 ripe banana",
      "25 g chopped walnuts",
      "1/2 tsp ground cinnamon",
      "1 tsp honey or maple syrup",
      "Pinch of salt",
    ],
    instructions: [
      "Add the oats, milk, cinnamon, and a pinch of salt to a small saucepan.",
      "Bring to a gentle simmer over medium heat, then lower the heat and cook for 5 to 7 minutes, stirring often, until creamy.",
      "Slice the banana. Spoon the oats into bowls and top with banana, walnuts, and honey.",
    ],
    tip: "Stir regularly near the end and take the oats off the heat while slightly looser than you want; they thicken as they stand.",
  },
  {
    id: 10,
    title: "Smoky Breakfast Burrito",
    description: "A hearty wrap with scrambled eggs and smoky beans.",
    category: "Breakfast",
    time: 18,
    servings: 2,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "2 large flour tortillas",
      "4 large eggs",
      "150 g cooked black beans, drained",
      "40 g grated cheddar",
      "1/2 avocado, sliced",
      "1/2 tsp smoked paprika",
      "1 tsp olive oil",
      "2 tbsp salsa",
      "Salt and black pepper",
    ],
    instructions: [
      "Warm the black beans in a small pan with the smoked paprika and a splash of water. Mash a few beans with the back of a spoon and season.",
      "Whisk the eggs with a pinch of salt. Heat the olive oil in a nonstick pan over low heat and gently scramble until just set.",
      "Warm the tortillas in a dry skillet. Divide the eggs and beans between them, then add cheddar, avocado, and salsa.",
      "Fold in the sides and roll each tortilla tightly. Toast seam-side down in the skillet for 1 to 2 minutes to seal, then turn and warm the other side.",
    ],
    tip: "Cook the eggs slowly and stop while they still look slightly soft; residual heat will finish them inside the warm burrito.",
  },
  {
    id: 11,
    title: "Crispy Chickpea Grain Bowl",
    description: "Roasted chickpeas, greens, and creamy tahini dressing.",
    category: "Lunch",
    time: 30,
    servings: 2,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "1 can chickpeas (about 240 g drained)",
      "100 g dry quinoa",
      "80 g kale, stems removed",
      "2 tbsp tahini",
      "1 lemon",
      "1 tbsp olive oil",
      "1/2 tsp ground cumin",
      "2 tbsp water, plus more as needed",
      "Salt and black pepper",
    ],
    instructions: [
      "Heat the oven to 220°C. Drain, rinse, and thoroughly dry the chickpeas. Toss with half the olive oil, cumin, salt, and pepper.",
      "Spread the chickpeas on a tray and roast for 20 to 25 minutes, shaking once, until crisp. Rinse the quinoa and simmer in 200 ml water for 15 minutes; rest covered for 5 minutes, then fluff.",
      "Whisk the tahini with 1 tablespoon lemon juice, 2 tablespoons water, and a pinch of salt. Add water a little at a time until pourable.",
      "Massage the kale with the remaining olive oil and a squeeze of lemon until softened. Divide quinoa and kale between bowls, top with chickpeas, and drizzle with tahini dressing.",
    ],
    tip: "Dry the chickpeas well before roasting and give them space on the tray so they crisp instead of steam.",
  },
  {
    id: 12,
    title: "Chicken Pesto Sandwich",
    description: "Toasty sourdough layered with chicken and basil pesto.",
    category: "Lunch",
    time: 20,
    servings: 2,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "4 slices sourdough bread",
      "250 g boneless chicken breast",
      "2 tbsp basil pesto",
      "80 g mozzarella, sliced",
      "1 ripe tomato, sliced",
      "1 tbsp olive oil",
      "Salt and black pepper",
    ],
    instructions: [
      "Season the chicken with salt and pepper. Heat the olive oil in a skillet over medium heat and cook the chicken for 5 to 7 minutes per side, depending on thickness, until the center reaches 74°C.",
      "Transfer the chicken to a plate and rest for 5 minutes, then slice thinly.",
      "Spread pesto over the sourdough. Layer the chicken, mozzarella, and tomato on two slices, then close with the remaining bread.",
      "Toast in a pan over medium-low heat for 3 to 4 minutes per side, pressing gently, until the bread is crisp and the mozzarella has melted.",
    ],
    tip: "Rest the chicken before slicing so it stays juicy, and use medium-low heat to melt the cheese before the bread gets too dark.",
  },
  {
    id: 13,
    title: "Roasted Tomato Soup",
    description: "A cozy bowl of slow-roasted tomatoes and fresh basil.",
    category: "Lunch",
    time: 40,
    servings: 2,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "700 g ripe tomatoes, halved",
      "1 small onion, sliced",
      "2 garlic cloves, unpeeled",
      "350 ml vegetable stock",
      "10 fresh basil leaves",
      "50 ml heavy cream",
      "1 tbsp olive oil",
      "Salt and black pepper",
    ],
    instructions: [
      "Heat the oven to 220°C. Arrange the tomatoes, onion, and garlic on a tray, drizzle with olive oil, and season. Roast for 25 minutes until soft and lightly charred at the edges.",
      "Squeeze the roasted garlic from its skin into a saucepan. Add the tomatoes, onion, and vegetable stock.",
      "Bring to a gentle simmer for 5 minutes, then blend until smooth using a countertop or immersion blender.",
      "Stir in the cream and torn basil. Warm gently without boiling, taste, and adjust the seasoning before serving.",
    ],
    tip: "Roasting concentrates the tomatoes' sweetness. Blend carefully in batches if using a countertop blender, since hot soup expands.",
  },
  {
    id: 14,
    title: "Sesame Ginger Noodle Salad",
    description: "Chilled noodles tossed with crunchy vegetables.",
    category: "Lunch",
    time: 25,
    servings: 2,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1512003867696-6d5ce6835040?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "180 g soba or wheat noodles",
      "1 medium carrot, julienned",
      "1/2 cucumber, julienned",
      "1 tbsp soy sauce",
      "1 tbsp rice vinegar",
      "1 tbsp toasted sesame oil",
      "1 tsp finely grated fresh ginger",
      "1 tsp honey or maple syrup",
      "1 tbsp sesame seeds",
    ],
    instructions: [
      "Cook the noodles according to the package. Drain and rinse under cold water until completely cool, then shake off excess water.",
      "Whisk together the soy sauce, rice vinegar, sesame oil, ginger, and honey.",
      "Toss the noodles with the carrot, cucumber, and dressing. Let stand for 5 minutes so the flavors soak in.",
      "Sprinkle with sesame seeds and serve chilled or at room temperature.",
    ],
    tip: "Rinse the noodles thoroughly after cooking to stop them cooking and remove surface starch, which keeps the salad light rather than sticky.",
  },
  {
    id: 15,
    title: "One-Pan Lemon Chicken",
    description: "Juicy roasted chicken with lemon, garlic, and herbs.",
    category: "Dinner",
    time: 40,
    servings: 2,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "2 boneless chicken breasts, about 350 g total",
      "400 g baby potatoes, halved",
      "1 lemon, half sliced and half juiced",
      "3 garlic cloves, crushed",
      "2 sprigs fresh rosemary",
      "1 1/2 tbsp olive oil",
      "Salt and black pepper",
    ],
    instructions: [
      "Heat the oven to 220°C. Toss the potatoes with half the olive oil, salt, and pepper in a roasting pan. Roast for 15 minutes.",
      "Rub the chicken with the remaining oil, lemon juice, crushed garlic, salt, and pepper. Add it to the pan with the lemon slices and rosemary.",
      "Roast for 18 to 22 minutes, turning the potatoes once, until the chicken reaches 74°C at the thickest part and the potatoes are golden and tender.",
      "Rest the chicken for 5 minutes before slicing. Spoon the pan juices over the chicken and potatoes to serve.",
    ],
    tip: "If the chicken breasts are uneven in thickness, gently flatten the thicker end so they finish cooking evenly.",
  },
  {
    id: 16,
    title: "Weeknight Beef Tacos",
    description: "Quick, flavorful tacos with fresh salsa and lime.",
    category: "Dinner",
    time: 25,
    servings: 2,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "250 g lean ground beef",
      "6 small corn or flour tortillas",
      "1/2 tsp ground cumin",
      "1/2 tsp smoked paprika",
      "1 ripe tomato, diced",
      "1/4 small red onion, finely diced",
      "1 lime",
      "2 tbsp chopped cilantro",
      "1 tsp olive oil",
      "Salt and black pepper",
    ],
    instructions: [
      "Mix the tomato, red onion, half the cilantro, and a squeeze of lime juice. Season lightly and set aside as a quick salsa.",
      "Heat the olive oil in a skillet over medium-high heat. Add the beef and cook, breaking it up, until browned and no pink remains, about 6 to 8 minutes.",
      "Stir in the cumin, paprika, salt, pepper, and 1 tablespoon water. Simmer for 1 minute until the spices coat the beef.",
      "Warm the tortillas in a dry skillet. Fill with beef and salsa, then finish with the remaining cilantro and lime wedges.",
    ],
    tip: "Let the beef brown undisturbed for a minute before breaking it up; this builds savory browned bits instead of steaming the meat.",
  },
  {
    id: 17,
    title: "Honey Garlic Tofu Stir-Fry",
    description: "Crispy tofu and vegetables in a sticky garlic sauce.",
    category: "Dinner",
    time: 30,
    servings: 2,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "300 g firm tofu, drained",
      "200 g broccoli florets",
      "1 red bell pepper, sliced",
      "2 garlic cloves, minced",
      "2 tbsp soy sauce",
      "1 tbsp honey",
      "1 tsp cornstarch",
      "1 tbsp neutral oil",
      "2 tbsp water",
    ],
    instructions: [
      "Pat the tofu dry and cut into 2 cm cubes. Toss with the cornstarch until lightly coated.",
      "Stir together the soy sauce, honey, and water. Heat half the oil in a large skillet over medium-high heat and cook the tofu, turning occasionally, until golden on most sides, about 6 to 8 minutes. Transfer to a plate.",
      "Add the remaining oil, broccoli, and bell pepper. Stir-fry for 4 to 5 minutes, adding a splash of water and covering briefly if the broccoli needs to soften.",
      "Add the garlic and cook for 30 seconds. Return the tofu to the pan, pour in the sauce, and toss for 1 to 2 minutes until glossy and thickened.",
      "Serve hot over rice, if desired.",
    ],
    tip: "Press or pat the tofu dry before coating it; moisture is the main thing that prevents a crisp golden crust.",
  },
  {
    id: 18,
    title: "Creamy Tuscan Gnocchi",
    description: "Soft gnocchi with spinach and sun-dried tomatoes.",
    category: "Dinner",
    time: 25,
    servings: 2,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85",
    ingredients: [
      "500 g shelf-stable potato gnocchi",
      "80 g baby spinach",
      "50 g sun-dried tomatoes, sliced",
      "150 ml heavy cream",
      "1 garlic clove, minced",
      "30 g finely grated parmesan",
      "1 tbsp olive oil",
      "Salt and black pepper",
    ],
    instructions: [
      "Bring a pot of salted water to a boil. Cook the gnocchi according to the package; when they float, drain and reserve 60 ml of the cooking water.",
      "While the gnocchi cooks, warm the olive oil in a large skillet over medium heat. Add the garlic and sun-dried tomatoes and cook for 1 minute.",
      "Pour in the cream and simmer gently for 3 minutes. Add the spinach and stir until just wilted.",
      "Add the drained gnocchi, parmesan, and a splash of cooking water. Toss until the sauce coats the gnocchi, then season with black pepper and serve.",
    ],
    tip: "Use the starchy gnocchi water to thin and bind the sauce. Keep the cream at a gentle simmer so it stays smooth.",
  },
];

const recipes: Recipe[] = [...featuredRecipes, ...additionalRecipes];

const categories = ["All", "Popular", "Breakfast", "Lunch", "Dinner"];
const noFavorites: number[] = [];
const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function mapMealPlanRows(
  rows: unknown,
): { mealPlan: Record<string, Recipe>; error: string | null } {
  if (!Array.isArray(rows)) {
    return {
      mealPlan: {},
      error: "Your saved meal plan contains invalid data.",
    };
  }

  const savedMeals: Record<string, Recipe> = {};
  for (const row of rows) {
    if (
      typeof row !== "object" ||
      row === null ||
      !("day_of_week" in row) ||
      typeof row.day_of_week !== "string" ||
      !("recipe_key" in row) ||
      typeof row.recipe_key !== "number" ||
      !Number.isInteger(row.recipe_key)
    ) {
      return {
        mealPlan: {},
        error: "Your saved meal plan contains invalid data.",
      };
    }

    if (!daysOfWeek.includes(row.day_of_week)) {
      return {
        mealPlan: {},
        error: "A saved meal has an invalid day.",
      };
    }

    const recipe = recipes.find((candidate) => candidate.id === row.recipe_key);
    if (!recipe) {
      return {
        mealPlan: {},
        error: "A saved meal references a recipe that is no longer available.",
      };
    }
    savedMeals[row.day_of_week] = recipe;
  }

  return { mealPlan: savedMeals, error: null };
}

function getIngredientIllustration(ingredient: string) {
  const name = ingredient.toLowerCase();

  if (/black pepper|salt/.test(name)) return "🧂";
  if (name.includes("salmon")) return "🐟";
  if (name.includes("chicken")) return "🍗";
  if (name.includes("beef")) return "🥩";
  if (name.includes("tofu")) return "🧊";
  if (name.includes("egg")) return "🥚";
  if (name.includes("mushroom")) return "🍄";
  if (name.includes("avocado")) return "🥑";
  if (name.includes("blueberr") || name.includes("berries")) return "🫐";
  if (name.includes("strawberr")) return "🍓";
  if (name.includes("banana")) return "🍌";
  if (name.includes("orange")) return "🍊";
  if (/lemon|lime|citrus/.test(name)) return "🍋";
  if (name.includes("tomato")) return "🍅";
  if (name.includes("cucumber")) return "🥒";
  if (name.includes("broccoli")) return "🥦";
  if (name.includes("carrot")) return "🥕";
  if (name.includes("potato")) return "🥔";
  if (name.includes("garlic")) return "🧄";
  if (/spinach|kale|greens/.test(name)) return "🥬";
  if (/green onion|red onion|shallot|onion/.test(name)) return "🧅";
  if (/bell pepper|red pepper/.test(name)) return "🫑";
  if (/basil|parsley|rosemary|cilantro|chive|oregano/.test(name)) return "🌿";
  if (/ginger/.test(name)) return "🫚";
  if (/sesame|tahini/.test(name)) return "🌰";
  if (/cornstarch|corn starch/.test(name)) return "🌽";
  if (name.includes("salsa")) return "🥫";
  if (/soy sauce|vinegar|pesto|stock/.test(name)) return "🫙";
  if (name.includes("water")) return "💧";
  if (name.includes("milk")) return "🥛";
  if (name.includes("pasta") || name.includes("noodle")) return "🍝";
  if (name.includes("quinoa") || name.includes("oat")) return "🥣";
  if (name.includes("rice")) return "🍚";
  if (/flour|wheat/.test(name)) return "🌾";
  if (/bread|sourdough/.test(name)) return "🍞";
  if (name.includes("tortilla")) return "🌮";
  if (name.includes("gnocchi")) return "🥟";
  if (/yogurt|granola/.test(name)) return "🥣";
  if (/feta|parmesan|mozzarella|cheddar|cheese/.test(name)) return "🧀";
  if (/cream|milk|buttermilk/.test(name)) return "🥛";
  if (name.includes("butter")) return "🧈";
  if (/chickpea|beans/.test(name)) return "🫘";
  if (name.includes("walnut")) return "🌰";
  if (name.includes("maple syrup")) return "🍁";
  if (name.includes("honey")) return "🍯";
  if (name.includes("olive")) return "🫒";
  if (name.includes("oil")) return "🫗";
  if (/cumin|paprika|cinnamon|baking powder|baking soda|sugar/.test(name)) {
    return "🧂";
  }
  if (name.includes("wine")) return "🍷";
  return "🧺";
}

function parseQuantity(quantity: string) {
  const mixedNumber = quantity.match(/^(\d+)\s+(\d+)\/(\d+)$/);
  if (mixedNumber) {
    return (
      Number(mixedNumber[1]) +
      Number(mixedNumber[2]) / Number(mixedNumber[3])
    );
  }

  const fraction = quantity.match(/^(\d+)\/(\d+)$/);
  if (fraction) return Number(fraction[1]) / Number(fraction[2]);

  return Number(quantity);
}

function formatQuantity(quantity: number) {
  const whole = Math.floor(quantity);
  const remainder = quantity - whole;
  const commonFractions = [
    { value: 1 / 8, label: "1/8" },
    { value: 1 / 6, label: "1/6" },
    { value: 1 / 5, label: "1/5" },
    { value: 1 / 4, label: "1/4" },
    { value: 1 / 3, label: "1/3" },
    { value: 3 / 8, label: "3/8" },
    { value: 1 / 2, label: "1/2" },
    { value: 5 / 8, label: "5/8" },
    { value: 2 / 3, label: "2/3" },
    { value: 3 / 4, label: "3/4" },
    { value: 5 / 6, label: "5/6" },
    { value: 7 / 8, label: "7/8" },
  ];
  const fraction = commonFractions.find(
    ({ value }) => Math.abs(remainder - value) < 0.015,
  );

  if (fraction) return whole ? `${whole} ${fraction.label}` : fraction.label;
  return Number(quantity.toFixed(2)).toString();
}

function scaleIngredient(
  ingredient: string,
  originalServings: number,
  selectedServings: number,
) {
  if (originalServings <= 0 || selectedServings === originalServings) {
    return ingredient;
  }

  const scale = selectedServings / originalServings;
  return ingredient.replace(
    /\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?/g,
    (quantity, offset: number, fullIngredient: string) => {
      const suffix = fullIngredient.slice(offset + quantity.length).trimStart();
      if (/^(?:[a-z]+\s+)?each\b/i.test(suffix)) return quantity;
      return formatQuantity(parseQuantity(quantity) * scale);
    },
  );
}

export default function Home({
  initialUserId,
  initialMealPlan,
  initialPlanLoaded,
  initialAuthMessage,
  initialPlanError,
}: HomeProps) {
  const router = useRouter();
  const supabase = useMemo(() => createSupabaseClient(), []);
  const [initialPlanState] = useState(() =>
    mapMealPlanRows(initialMealPlan),
  );
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [showFavorites, setShowFavorites] = useState(false);
  const [userFavoritesState, setUserFavoritesState] =
    useState<UserFavoritesState | null>(null);
  const [pendingFavoriteId, setPendingFavoriteId] = useState<number | null>(
    null,
  );
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [showCookAlong, setShowCookAlong] = useState(false);
  const [selectedVideoRole, setSelectedVideoRole] =
    useState<RecipeVideoRole>("preview");
  const [showFreestyle, setShowFreestyle] = useState(false);
  const [selectedServings, setSelectedServings] = useState(1);
  const [userRatingState, setUserRatingState] =
    useState<UserRecipeRatingState | null>(null);
  const [mealPlan, setMealPlan] = useState(initialPlanState.mealPlan);
  const [selectedDay, setSelectedDay] = useState("Friday");
  const [addingMealForDay, setAddingMealForDay] = useState<string | null>(null);
  const [showPlanner, setShowPlanner] = useState(false);
  const [userId, setUserId] = useState(initialUserId);
  const [userName, setUserName] = useState<string | null>(null);
  const [authResolved, setAuthResolved] = useState(false);
  const [authMessage, setAuthMessage] = useState(initialAuthMessage);
  const [planError, setPlanError] = useState(
    initialPlanError ?? initialPlanState.error,
  );
  const [loadedUserId, setLoadedUserId] = useState(
    initialPlanLoaded && !initialPlanState.error ? initialUserId : null,
  );
  const [isUpdatingPlan, setIsUpdatingPlan] = useState(false);
  const authReady = !supabase || authResolved;
  const currentUserFavoritesState =
    userId && userFavoritesMatch(userFavoritesState, userId)
      ? userFavoritesState
      : null;
  const favorites = currentUserFavoritesState?.recipeIds ?? noFavorites;
  const isLoadingFavorites = !!userId && !currentUserFavoritesState;
  const favoritesError = currentUserFavoritesState?.error ?? null;
  const selectedRecipeId = selectedRecipe?.id ?? null;
  const currentUserRatingState =
    selectedRecipe && userId && userRecipeRatingMatches(
      userRatingState,
      userId,
      selectedRecipe.id,
    )
      ? userRatingState
      : null;
  const userRating = currentUserRatingState?.rating ?? null;
  const isLoadingRating =
    !!selectedRecipe && authReady && !!userId && !currentUserRatingState;
  const isSavingRating = currentUserRatingState?.saving ?? false;
  const ratingError = currentUserRatingState?.error ?? null;
  const ratingStatus = currentUserRatingState?.status ?? null;

  function openRecipe(recipe: Recipe) {
    setShowCookAlong(false);
    setSelectedVideoRole(
      recipeVideos[recipe.id]?.preview ? "preview" : "full",
    );
    setSelectedServings(recipe.servings);
    setSelectedRecipe(recipe);
  }

  useEffect(() => {
    if (!supabase) return;

    let active = true;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      const user = session?.user ?? null;
      setUserId(user?.id ?? null);
      setUserName(user ? getUserDisplayName(user) : null);
      setAuthResolved(true);
      setPlanError(null);
      if (!session) {
        setUserFavoritesState(null);
        setShowFavorites(false);
        setMealPlan({});
        setLoadedUserId(null);
      }
    });

    void supabase.auth
      .getUser()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          if (error.name === "AuthSessionMissingError") {
            setUserId(null);
            setUserName(null);
            setUserFavoritesState(null);
            setShowFavorites(false);
            setMealPlan({});
            setLoadedUserId(null);
            setAuthMessage(null);
            return;
          }
          setUserId(null);
          setUserName(null);
          setAuthMessage(`Could not verify your account: ${error.message}`);
          return;
        }
        setUserId(data.user?.id ?? null);
        setUserName(data.user ? getUserDisplayName(data.user) : null);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setUserId(null);
        setUserName(null);
        setAuthMessage(
          error instanceof Error
            ? `Could not verify your account: ${error.message}`
            : "Could not verify your account.",
        );
      })
      .finally(() => {
        if (active) setAuthResolved(true);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  useEffect(() => {
    if (!authReady || !supabase || !userId) return;

    let active = true;
    void (async () => {
      try {
        const { data, error } = await supabase
          .from("favorite_recipes")
          .select("recipe_key")
          .eq("user_id", userId);

        if (!active) return;
        if (error) {
          setUserFavoritesState({
            userId,
            recipeIds: [],
            error: `Could not load your favorites: ${error.message}`,
          });
          return;
        }

        const favoriteIds: number[] = [];
        for (const row of data ?? []) {
          if (
            !Number.isInteger(row.recipe_key) ||
            !recipes.some((recipe) => recipe.id === row.recipe_key)
          ) {
            setUserFavoritesState({
              userId,
              recipeIds: [],
              error: "Your saved favorites contain invalid recipe data.",
            });
            return;
          }
          favoriteIds.push(row.recipe_key);
        }

        setUserFavoritesState({
          userId,
          recipeIds: favoriteIds,
          error: null,
        });
      } catch (error) {
        if (!active) return;
        setUserFavoritesState({
          userId,
          recipeIds: [],
          error:
            error instanceof Error
              ? `Could not load your favorites: ${error.message}`
              : "Could not load your favorites.",
        });
      }
    })();

    return () => {
      active = false;
    };
  }, [authReady, supabase, userId]);

  useEffect(() => {
    if (selectedRecipeId === null || !authReady || !userId || !supabase) return;

    let active = true;

    void (async () => {
      try {
        const { data, error } = await supabase
          .from("recipe_ratings")
          .select("rating")
          .eq("user_id", userId)
          .eq("recipe_key", selectedRecipeId)
          .maybeSingle();

        if (!active) return;
        if (error) {
          setUserRatingState({
            userId,
            recipeId: selectedRecipeId,
            rating: null,
            error: `Could not load your rating: ${error.message}`,
            status: null,
            saving: false,
          });
          return;
        }
        if (
          data &&
          (!Number.isInteger(data.rating) ||
            data.rating < 1 ||
            data.rating > 5)
        ) {
          setUserRatingState({
            userId,
            recipeId: selectedRecipeId,
            rating: null,
            error: "Your saved rating contains invalid data.",
            status: null,
            saving: false,
          });
          return;
        }

        setUserRatingState({
          userId,
          recipeId: selectedRecipeId,
          rating: data?.rating ?? null,
          error: null,
          status: null,
          saving: false,
        });
      } catch (error) {
        if (!active) return;
        setUserRatingState({
          userId,
          recipeId: selectedRecipeId,
          rating: null,
          error:
            error instanceof Error
              ? `Could not load your rating: ${error.message}`
              : "Could not load your rating.",
          status: null,
          saving: false,
        });
      }
    })();

    return () => {
      active = false;
    };
  }, [authReady, selectedRecipeId, supabase, userId]);

  useEffect(() => {
    if (!authReady || !supabase || !userId || userId === loadedUserId) return;

    let active = true;
    void (async () => {
      try {
        const { data, error } = await supabase
          .from("meal_plans")
          .select("day_of_week, recipe_key")
          .eq("user_id", userId);
        if (!active) return;
        if (error) {
          setPlanError(`Could not load your meal plan: ${error.message}`);
          return;
        }

        const result = mapMealPlanRows(data ?? []);
        if (result.error) {
          setPlanError(result.error);
          return;
        }
        setMealPlan(result.mealPlan);
        setPlanError(null);
        setLoadedUserId(userId);
      } catch (error: unknown) {
        if (!active) return;
        setPlanError(
          error instanceof Error
            ? `Could not load your meal plan: ${error.message}`
            : "Could not load your meal plan.",
        );
      }
    })();

    return () => {
      active = false;
    };
  }, [authReady, loadedUserId, supabase, userId]);

  const filteredRecipes = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    return recipes
      .filter((recipe) => {
        const matchesFavorites =
          !showFavorites || favorites.includes(recipe.id);
        const matchesCategory =
          category === "All" ||
          (category === "Popular"
            ? recipe.rating >= 4.8
            : recipe.category === category);
        const matchesQuery =
          !normalized ||
          recipe.title.toLowerCase().includes(normalized) ||
          recipe.ingredients.some((ingredient) =>
            ingredient.toLowerCase().includes(normalized),
          );
        return matchesFavorites && matchesCategory && matchesQuery;
      })
      .sort((first, second) =>
        category === "Popular"
          ? second.rating - first.rating
          : first.id - second.id,
      );
  }, [category, favorites, query, showFavorites]);

  async function toggleFavorite(id: number) {
    if (!authReady) {
      setAuthMessage(
        "Checking your sign-in status. Please try again in a moment.",
      );
      return;
    }
    if (!userId) {
      router.push("/login");
      return;
    }
    if (!supabase) {
      setUserFavoritesState({
        userId,
        recipeIds: favorites,
        error: "Supabase is not configured. See the setup instructions.",
      });
      return;
    }
    if (isLoadingFavorites) {
      setUserFavoritesState({
        userId,
        recipeIds: [],
        error: "Your favorites are still loading. Please try again.",
      });
      return;
    }

    setPendingFavoriteId(id);
    setUserFavoritesState((current) =>
      userFavoritesMatch(current, userId)
        ? { ...current, error: null }
        : current,
    );
    try {
      const isFavorite = favorites.includes(id);
      const result = isFavorite
        ? await supabase
            .from("favorite_recipes")
            .delete()
            .eq("user_id", userId)
            .eq("recipe_key", id)
        : await supabase
            .from("favorite_recipes")
            .insert({ user_id: userId, recipe_key: id });

      if (result.error) {
        setUserFavoritesState((current) =>
          userFavoritesMatch(current, userId)
            ? {
                ...current,
                error: `Could not update your favorites: ${result.error.message}`,
              }
            : current,
        );
        return;
      }

      setUserFavoritesState((current) =>
        userFavoritesMatch(current, userId)
          ? {
              userId,
              recipeIds: isFavorite
                ? current.recipeIds.filter((favoriteId) => favoriteId !== id)
                : [...current.recipeIds, id],
              error: null,
            }
          : current,
      );
    } catch (error) {
      setUserFavoritesState((current) =>
        userFavoritesMatch(current, userId)
          ? {
              ...current,
              error:
                error instanceof Error
                  ? `Could not update your favorites: ${error.message}`
                  : "Could not update your favorites.",
            }
          : current,
      );
    } finally {
      setPendingFavoriteId(null);
    }
  }

  function openFavorites() {
    if (!authReady) {
      setAuthMessage(
        "Checking your sign-in status. Please try again in a moment.",
      );
      return;
    }
    if (!userId) {
      router.push("/login");
      return;
    }

    setShowFavorites(true);
    setShowFreestyle(false);
    setCategory("All");
    setQuery("");
  }

  function goToDiscover() {
    setShowFavorites(false);
    setShowFreestyle(false);
    setCategory("All");
    setQuery("");
    setSelectedRecipe(null);
    setAddingMealForDay(null);
    window.requestAnimationFrame(() => {
      document
        .getElementById("discover")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  async function saveRecipeRating(rating: number) {
    const recipe = selectedRecipe;
    if (!recipe) return;
    if (!authReady) return;
    if (!userId) {
      router.push("/login");
      return;
    }
    if (!supabase) {
      setUserRatingState({
        userId,
        recipeId: recipe.id,
        rating: null,
        error: "Supabase is not configured. See the setup instructions.",
        status: null,
        saving: false,
      });
      return;
    }

    setUserRatingState({
      userId,
      recipeId: recipe.id,
      rating: currentUserRatingState?.rating ?? null,
      error: null,
      status: null,
      saving: true,
    });
    try {
      const { error } = await supabase.from("recipe_ratings").upsert(
        {
          user_id: userId,
          recipe_key: recipe.id,
          rating,
        },
        { onConflict: "user_id,recipe_key" },
      );

      if (error) {
        setUserRatingState((current) =>
          userRecipeRatingMatches(current, userId, recipe.id)
            ? {
                ...current,
                error: `Could not save your rating: ${error.message}`,
                saving: false,
              }
            : current,
        );
        return;
      }

      setUserRatingState((current) =>
        userRecipeRatingMatches(current, userId, recipe.id)
          ? {
              ...current,
              rating,
              status: "Your rating has been saved.",
              saving: false,
            }
          : current,
      );
    } catch (error) {
      setUserRatingState((current) =>
        userRecipeRatingMatches(current, userId, recipe.id)
          ? {
              ...current,
              error:
                error instanceof Error
                  ? `Could not save your rating: ${error.message}`
                  : "Could not save your rating.",
              saving: false,
            }
          : current,
      );
    }
  }

  async function addToPlan(recipe: Recipe) {
    if (!authReady) {
      setPlanError("Checking your sign-in status. Please try again in a moment.");
      return;
    }
    if (!userId) {
      router.push("/login");
      return;
    }
    if (!supabase) {
      setPlanError("Supabase is not configured. See the setup instructions.");
      return;
    }

    setPlanError(null);
    setIsUpdatingPlan(true);
    try {
      const { error } = await supabase.from("meal_plans").upsert(
        {
          user_id: userId,
          day_of_week: selectedDay,
          meal_type: recipe.category.toLowerCase(),
          recipe_key: recipe.id,
        },
        { onConflict: "user_id,day_of_week" },
      );

      if (error) {
        setPlanError(`Could not save your meal: ${error.message}`);
        return;
      }

      setMealPlan((current) => ({ ...current, [selectedDay]: recipe }));
      setSelectedRecipe(null);
      setAddingMealForDay(null);
    } catch (error) {
      setPlanError(
        error instanceof Error
          ? `Could not save your meal: ${error.message}`
          : "Could not save your meal.",
      );
    } finally {
      setIsUpdatingPlan(false);
    }
  }

  async function removeFromPlan(day: string) {
    if (!userId || !supabase) {
      router.push("/login");
      return;
    }

    setPlanError(null);
    setIsUpdatingPlan(true);
    try {
      const { error } = await supabase
        .from("meal_plans")
        .delete()
        .eq("user_id", userId)
        .eq("day_of_week", day);

      if (error) {
        setPlanError(`Could not remove your meal: ${error.message}`);
        return;
      }

      setMealPlan((current) => {
        const updatedPlan = { ...current };
        delete updatedPlan[day];
        return updatedPlan;
      });
    } catch (error) {
      setPlanError(
        error instanceof Error
          ? `Could not remove your meal: ${error.message}`
          : "Could not remove your meal.",
      );
    } finally {
      setIsUpdatingPlan(false);
    }
  }

  async function signOut() {
    if (!supabase) return;

    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        setAuthMessage(`Could not sign out: ${error.message}`);
        return;
      }

      setAuthMessage(null);
      setUserId(null);
      setUserName(null);
      setUserFavoritesState(null);
      setShowFavorites(false);
      setLoadedUserId(null);
      setMealPlan({});
      router.refresh();
    } catch (error) {
      setAuthMessage(
        error instanceof Error
          ? `Could not sign out: ${error.message}`
          : "Could not sign out.",
      );
    }
  }

  return (
    <main className="min-h-screen bg-[#fbfaf7]">
      <header className="sticky top-0 z-30 border-b border-[#e8e5dc] bg-[#fbfaf7]/95 backdrop-blur">
        <div className="mx-auto flex min-h-20 max-w-[1180px] flex-col justify-center gap-2 px-4 py-3 md:h-20 md:flex-row md:items-center md:justify-between md:gap-0 md:px-6 md:py-0">
          <Link
            href="/#discover"
            className="group flex items-center gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#526b49]"
            onClick={goToDiscover}
            aria-label="TastyNest home"
          >
            <span className="brand-mark-motion flex h-10 w-10 items-center justify-center rounded-full bg-[#e8eee3] text-[#4f6845] transition-transform group-hover:scale-110">
              <ChefHat size={21} strokeWidth={1.8} />
            </span>
            <span
              className="text-[25px] font-semibold tracking-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              tastynest
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#697064] md:flex">
            <Link
              href="/#discover"
              onClick={goToDiscover}
              className="text-[#2f4230]"
            >
              Discover
            </Link>
            <button onClick={() => setShowPlanner(true)}>Meal plan</button>
            <button
              type="button"
              onClick={openFavorites}
              aria-pressed={showFavorites}
              className={showFavorites ? "text-[#2f4230]" : undefined}
            >
              Favorites
            </button>
          </nav>

          <div className="flex w-full items-center justify-between gap-2 md:w-auto md:justify-normal">
            <Link
              href="/#discover"
              onClick={goToDiscover}
              className="flex h-10 items-center gap-1.5 rounded-full border border-[#dedfd6] px-3 text-sm font-semibold text-[#697064] transition hover:border-[#bdc5b6] md:hidden"
              aria-label="Discover recipes"
            >
              <House size={16} />
              <span>Discover</span>
            </Link>
            {userId ? (
              <>
                <span
                  className="hidden max-w-32 truncate text-sm font-medium text-[#697064] sm:inline"
                  title={userName ?? undefined}
                >
                  {userName ?? "Signed in"}
                </span>
                <button
                  onClick={() => void signOut()}
                  className="flex h-10 items-center gap-2 rounded-full border border-[#dedfd6] px-3 text-sm font-semibold text-[#697064] transition hover:border-[#bdc5b6]"
                  aria-label="Sign out"
                >
                  <LogOut size={16} />
                  <span className="hidden sm:inline">Sign out</span>
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="flex h-10 items-center gap-2 rounded-full border border-[#dedfd6] px-3 text-sm font-semibold text-[#697064] transition hover:border-[#bdc5b6]"
                aria-label="Sign in"
              >
                <LogIn size={16} />
                <span className="hidden sm:inline">Sign in</span>
              </Link>
            )}
            <button
              type="button"
              onClick={openFavorites}
              disabled={!authReady}
              className={`flex h-10 items-center gap-2 rounded-full border px-3 text-sm font-semibold transition md:hidden ${
                showFavorites
                  ? "border-[#a5b29e] bg-[#edf1e9] text-[#526b49]"
                  : "border-[#dedfd6] text-[#697064] hover:border-[#bdc5b6]"
              }`}
              aria-label="Show favorites"
              aria-pressed={showFavorites}
            >
              <Heart size={16} />
              <span className="hidden sm:inline">Favorites</span>
            </button>
            <button
              onClick={() => setShowPlanner(true)}
              className="flex h-11 items-center gap-2 rounded-full bg-[#526b49] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#455d3e]"
              aria-label="Open meal plan"
            >
              <CalendarDays size={17} />
              <span className="hidden sm:inline">My meal plan</span>
            </button>
          </div>
        </div>
      </header>

      <section
        id="discover"
        className="mx-auto max-w-[1180px] scroll-mt-24 px-4 pb-10 pt-10 sm:px-6 sm:pt-14"
      >
        <div className="mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-[#9a9f93]">
            Find your next favorite
          </p>
          <h1
            className="max-w-2xl text-[38px] leading-[1.08] font-semibold tracking-tight text-[#263327] sm:text-[58px]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Recipes for every kind of day.
          </h1>
        </div>

        {authMessage && (
          <p
            role="alert"
            className="mb-6 rounded-xl bg-[#f8e9e6] p-3 text-sm text-[#8e4d43]"
          >
            {authMessage}
          </p>
        )}

        <div
          role="group"
          aria-label="Choose how to browse recipes"
          className="mb-7 flex w-fit gap-1 rounded-full border border-[#e3e4dc] bg-white p-1"
        >
          <button
            type="button"
            onClick={() => setShowFreestyle(false)}
            aria-pressed={!showFreestyle}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              !showFreestyle
                ? "bg-[#526b49] text-white"
                : "text-[#697064] hover:bg-[#f5f5f0]"
            }`}
          >
            Recipes
          </button>
          <button
            type="button"
            onClick={() => setShowFreestyle(true)}
            aria-pressed={showFreestyle}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              showFreestyle
                ? "bg-[#526b49] text-white"
                : "text-[#697064] hover:bg-[#f5f5f0]"
            }`}
          >
            Freestyle videos
          </button>
        </div>

        {!showFreestyle && (
          <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex w-full max-w-[520px] items-center rounded-full border border-[#dedfd6] bg-white px-5 shadow-[0_5px_24px_rgba(53,65,48,0.04)]">
              <Search size={18} className="text-[#9da497]" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search recipes or ingredients"
                className="h-13 w-full bg-transparent px-3 text-sm outline-none placeholder:text-[#a4a89e]"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="text-[#969b90]"
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setCategory(item);
                    setShowFavorites(false);
                  }}
                  className={`h-10 whitespace-nowrap rounded-full px-5 text-sm font-semibold transition ${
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
        )}

        {!showFreestyle && (
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2
                className="text-[27px] font-semibold text-[#30382f]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {showFavorites
                  ? "My favorite recipes"
                  : category === "Popular"
                    ? "Most-loved recipes"
                    : category === "All"
                      ? "Fresh from the kitchen"
                      : `${category} favorites`}
              </h2>
              <p className="mt-1 text-sm text-[#858b7e]">
                {showFavorites && isLoadingFavorites
                  ? "Loading your saved favorites..."
                  : showFavorites
                    ? `${filteredRecipes.length} favorite recipes`
                    : `${filteredRecipes.length} recipes to explore`}
              </p>
            </div>
            {category === "Popular" && (
              <span className="hidden items-center gap-1.5 rounded-full bg-[#f5efe3] px-3 py-2 text-xs font-semibold text-[#9a743b] sm:flex">
                <Flame size={14} />
                Rated 4.8+
              </span>
            )}
          </div>
        )}

        {favoritesError && (
          <p
            role="alert"
            className="mb-6 rounded-xl bg-[#f8e9e6] p-3 text-sm text-[#8e4d43]"
          >
            {favoritesError}
          </p>
        )}

        {addingMealForDay && (
          <div
            role="status"
            className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-[#dce4d5] bg-[#edf1e9] px-4 py-3"
          >
            <p className="text-sm font-medium text-[#52634b]">
              Choose a recipe to add to {addingMealForDay}&apos;s meal plan.
            </p>
            <button
              onClick={() => setAddingMealForDay(null)}
              className="text-sm font-semibold text-[#66745e] underline underline-offset-2"
            >
              Cancel
            </button>
          </div>
        )}

        {showFreestyle ? (
          <RecipeVideoFeed recipes={recipes} onOpenRecipe={openRecipe} />
        ) : showFavorites && isLoadingFavorites ? (
          <p
            role="status"
            className="rounded-[22px] border border-[#e5e4dc] bg-white py-12 text-center text-sm text-[#858b7e]"
          >
            Loading your favorite recipes...
          </p>
        ) : filteredRecipes.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRecipes.map((recipe, index) => (
              <article
                key={recipe.id}
                style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
                className="recipe-card-enter group relative overflow-hidden rounded-[22px] border border-[#e5e4dc] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(65,74,58,0.12)]"
              >
                <button
                  type="button"
                  onClick={() => openRecipe(recipe)}
                  className="absolute inset-0 z-10 rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#526b49]"
                  aria-label={`Open ${recipe.title} recipe`}
                />
                <div className="pointer-events-none relative h-[230px] w-full overflow-hidden">
                  <Image
                    src={recipe.image}
                    alt={recipe.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#596153] backdrop-blur">
                    {recipe.category}
                  </span>
                  {recipe.rating >= 4.8 && (
                    <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-[#fbfaf7]/95 px-2.5 py-1.5 text-xs font-bold text-[#9a743b] backdrop-blur">
                      <Flame size={13} />
                      Popular
                    </span>
                  )}
                  <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-[#fbfaf7]/95 px-3 py-1.5 text-xs font-bold text-[#526b49] backdrop-blur">
                    <Play size={13} fill="currentColor" />
                    {recipeVideos[recipe.id]?.preview ||
                    recipeVideos[recipe.id]?.full
                      ? "Watch video"
                      : "Find a video"}
                  </span>
                </div>

                {recipe.imageCredit && (
                  <div className="pointer-events-auto relative z-20">
                    <RecipeImageAttribution
                      credit={recipe.imageCredit}
                      className="px-5 pt-3 text-[10px] leading-4 text-[#858b7e]"
                    />
                  </div>
                )}

                <div className="pointer-events-none relative z-20 p-5">
                  <div className="mb-2 flex items-start justify-between gap-4">
                    <h2
                      className="text-[22px] leading-tight font-semibold text-[#30382f]"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {recipe.title}
                    </h2>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(recipe.id)}
                      disabled={
                        !authReady ||
                        isLoadingFavorites ||
                        pendingFavoriteId === recipe.id
                      }
                      className={`pointer-events-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                        favorites.includes(recipe.id)
                          ? "border-[#a5b29e] bg-[#edf1e9] text-[#526b49]"
                          : "border-[#e3e4dc] text-[#969b91] hover:text-[#526b49]"
                      }`}
                      aria-label={
                        !authReady
                          ? "Checking sign-in status"
                          : !userId
                          ? "Sign in to add to favorites"
                          : favorites.includes(recipe.id)
                            ? "Remove from favorites"
                            : "Add to favorites"
                      }
                    >
                      <Heart
                        size={17}
                        fill={
                          favorites.includes(recipe.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>
                  </div>
                  <p className="mb-5 min-h-10 text-sm leading-5 text-[#7a7f74]">
                    {recipe.description}
                  </p>
                  <div className="flex items-center justify-between border-t border-[#efeee8] pt-4 text-xs font-semibold text-[#858b7e]">
                    <span className="flex items-center gap-1.5">
                      <Clock3 size={14} />
                      {recipe.time} min
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users size={14} />
                      {recipe.servings} people
                    </span>
                    <span className="flex items-center gap-1.5 text-[#a47c45]">
                      <Star size={14} fill="currentColor" />
                      {recipe.rating}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-[22px] border border-dashed border-[#d7dacd] py-20 text-center">
            <p className="text-lg font-semibold text-[#596153]">
              {showFavorites ? "No favorite recipes yet" : "No recipes found"}
            </p>
            <p className="mt-2 text-sm text-[#969b91]">
              {showFavorites
                ? "Use the heart on a recipe to save it here."
                : "Try a different search or category."}
            </p>
          </div>
        )}
      </section>

      {selectedRecipe && (
        <div
          className="modal-backdrop-enter fixed inset-0 z-50 flex items-end justify-center bg-[#252a22]/35 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedRecipe(null);
          }}
        >
          <div className="modal-panel-enter max-h-[92vh] w-full max-w-[760px] overflow-y-auto rounded-t-[28px] bg-[#fbfaf7] shadow-2xl sm:rounded-[28px]">
            <div className="p-6 pb-0 sm:p-8 sm:pb-0">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div
                  role="group"
                  aria-label={`${selectedRecipe.title} video type`}
                  className="flex gap-2"
                >
                  {(["preview", "full"] as const).map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedVideoRole(role)}
                      aria-pressed={selectedVideoRole === role}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                        selectedVideoRole === role
                          ? "bg-[#526b49] text-white"
                          : "border border-[#dedfd6] bg-white text-[#697064]"
                      }`}
                    >
                      {role === "preview" ? "Preview" : "Full tutorial"}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setSelectedRecipe(null)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#5d6458] shadow-sm ring-1 ring-[#e5e4dc]"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>
              <RecipeVideoPlayer
                recipe={selectedRecipe}
                role={selectedVideoRole}
              />
            </div>
            {selectedRecipe.imageCredit && (
              <RecipeImageAttribution
                credit={selectedRecipe.imageCredit}
                className="px-6 pt-3 text-[10px] leading-4 text-[#858b7e] sm:px-8"
              />
            )}
            <div className="p-6 sm:p-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9a9f93]">
                {selectedRecipe.category} · {selectedRecipe.time} minutes
              </p>
              <h2
                className="mb-3 text-[34px] leading-tight font-semibold text-[#30382f]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {selectedRecipe.title}
              </h2>
              <p className="mb-6 text-[#747a6e]">
                {selectedRecipe.description}
              </p>
              <div className="mb-6 rounded-2xl border border-[#e5e4dc] bg-white p-4">
                <p className="mb-3 text-sm font-bold text-[#4d5548]">
                  Rate this recipe
                </p>
                {!authReady ? (
                  <p role="status" className="text-sm text-[#858a80]">
                    Checking your sign-in status...
                  </p>
                ) : !supabase ? (
                  <p className="text-sm text-[#858a80]">
                    Ratings are unavailable because account services are not
                    configured.
                  </p>
                ) : !userId ? (
                  <p className="text-sm text-[#747a6e]">
                    <Link
                      href="/login"
                      className="font-semibold text-[#526b49] underline underline-offset-2"
                    >
                      Sign in
                    </Link>{" "}
                    to add a rating.
                  </p>
                ) : isLoadingRating ? (
                  <p role="status" className="text-sm text-[#858a80]">
                    Loading your rating...
                  </p>
                ) : (
                  <>
                    <div
                      role="group"
                      aria-label={`Rate ${selectedRecipe.title}`}
                      className="flex items-center gap-1"
                    >
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <button
                          key={rating}
                          type="button"
                          onClick={() => void saveRecipeRating(rating)}
                          disabled={isSavingRating}
                          aria-label={`Rate ${rating} out of 5 stars`}
                          aria-pressed={userRating === rating}
                          className="rounded p-1 text-[#a47c45] transition hover:bg-[#f5efe3] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Star
                            size={24}
                            fill={
                              userRating !== null && rating <= userRating
                                ? "currentColor"
                                : "none"
                            }
                          />
                        </button>
                      ))}
                      {userRating !== null && (
                        <span className="ml-2 text-sm text-[#747a6e]">
                          Your rating: {userRating}/5
                        </span>
                      )}
                    </div>
                    {isSavingRating && (
                      <p role="status" className="mt-2 text-sm text-[#858a80]">
                        Saving your rating...
                      </p>
                    )}
                  </>
                )}
                {ratingError && (
                  <p
                    role="alert"
                    className="mt-2 text-sm text-[#8e4d43]"
                  >
                    {ratingError}
                  </p>
                )}
                {ratingStatus && (
                  <p role="status" className="mt-2 text-sm text-[#526b49]">
                    {ratingStatus}
                  </p>
                )}
              </div>
              <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-[#e5e4dc] bg-white p-4">
                <div>
                  <p className="text-sm font-bold text-[#4d5548]">
                    Number of portions
                  </p>
                  <p className="mt-1 text-xs text-[#858a80]">
                    Ingredients scale from {selectedRecipe.servings} original{" "}
                    {selectedRecipe.servings === 1 ? "portion" : "portions"}.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedServings((current) => Math.max(1, current - 1))
                    }
                    disabled={selectedServings <= 1}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfe2d9] text-[#526b49] transition hover:bg-[#edf1e9] disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Decrease portions"
                  >
                    <Minus size={16} />
                  </button>
                  <output
                    aria-live="polite"
                    aria-label={`${selectedServings} portions`}
                    className="min-w-6 text-center text-lg font-bold text-[#30382f]"
                  >
                    {selectedServings}
                  </output>
                  <button
                    type="button"
                    onClick={() => setSelectedServings((current) => current + 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfe2d9] text-[#526b49] transition hover:bg-[#edf1e9]"
                    aria-label="Increase portions"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              <h3 className="mb-3 text-sm font-bold text-[#4d5548]">
                Ingredients
              </h3>
              <ul className="mb-7 grid gap-2 sm:grid-cols-2">
                {selectedRecipe.ingredients.map((ingredient, index) => (
                  <li
                    key={`${index}-${ingredient}`}
                    className="flex items-center gap-3 rounded-xl bg-[#edf0e7] p-2 text-sm text-[#626b5b]"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white text-2xl"
                    >
                      {getIngredientIllustration(ingredient)}
                    </span>
                    <span>
                      {scaleIngredient(
                        ingredient,
                        selectedRecipe.servings,
                        selectedServings,
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-[#4d5548]">
                  {showCookAlong ? "Cook along, one step at a time" : "How to make it"}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowCookAlong((current) => !current)}
                  aria-pressed={showCookAlong}
                  className="flex h-10 items-center gap-2 rounded-full border border-[#dce4d5] bg-[#edf1e9] px-4 text-sm font-bold text-[#526b49] transition hover:bg-[#e3eadc]"
                >
                  <ChefHat size={16} />
                  {showCookAlong ? "Show all steps" : "Start visual cook-along"}
                </button>
              </div>
              {showCookAlong ? (
                <RecipeCookAlong
                  recipe={selectedRecipe}
                  ingredients={selectedRecipe.ingredients.map((ingredient) =>
                    scaleIngredient(
                      ingredient,
                      selectedRecipe.servings,
                      selectedServings,
                    ),
                  )}
                />
              ) : (
                <ol className="mb-6 space-y-3">
                  {selectedRecipe.instructions.map((instruction, index) => (
                    <li
                      key={instruction}
                      className="flex items-start gap-3 rounded-xl border border-[#e9e7df] bg-white p-3.5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e8eee3] text-xs font-bold text-[#526b49]">
                        {index + 1}
                      </span>
                      <span className="pt-1 text-sm leading-6 text-[#646b60]">
                        {instruction}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
              <div className="mb-7 rounded-xl bg-[#f3efe5] p-4">
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.12em] text-[#987345]">
                  Cook&apos;s tip
                </p>
                <p className="text-sm leading-6 text-[#6f685c]">
                  {selectedRecipe.tip}
                </p>
              </div>
              {planError && (
                <p
                  role="alert"
                  className="mb-4 rounded-xl bg-[#f8e9e6] p-3 text-sm text-[#8e4d43]"
                >
                  {planError}
                </p>
              )}
              <label
                htmlFor="plan-day"
                className="mb-2 block text-sm font-bold text-[#4d5548]"
              >
                Choose a day for this meal
              </label>
              <select
                id="plan-day"
                value={selectedDay}
                onChange={(event) => {
                  const day = event.target.value;
                  setSelectedDay(day);
                  setAddingMealForDay((current) => (current ? day : null));
                }}
                className="mb-4 h-12 w-full rounded-xl border border-[#dedfd6] bg-white px-4 text-sm text-[#4d5548] outline-none focus:border-[#809176]"
              >
                {daysOfWeek.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
              <button
                onClick={() => addToPlan(selectedRecipe)}
                disabled={!authReady || isUpdatingPlan}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#526b49] text-sm font-bold text-white transition hover:bg-[#455d3e]"
              >
                <Plus size={18} />
                {isUpdatingPlan
                  ? "Saving meal..."
                  : `Add to ${selectedDay}'s meal plan`}
              </button>
            </div>
          </div>
        </div>
      )}

      {showPlanner && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#252a22]/35 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowPlanner(false);
          }}
        >
          <aside className="h-full w-full max-w-[430px] bg-[#fbfaf7] p-6 shadow-2xl">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a9f93]">
                  This week
                </p>
                <h2
                  className="mt-1 text-[30px] font-semibold text-[#30382f]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Meal plan
                </h2>
              </div>
              <button
                onClick={() => setShowPlanner(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e2e3da] text-[#72786a]"
                aria-label="Close meal plan"
              >
                <X size={18} />
              </button>
            </div>

            {!userId && (
              <div className="mb-6 rounded-xl bg-[#edf1e9] p-4">
                <p className="mb-3 text-sm text-[#52634b]">
                  Sign in to save and manage your meal plan.
                </p>
                <Link
                  href="/login"
                  className="text-sm font-bold text-[#526b49] underline underline-offset-2"
                >
                  Sign in or create an account
                </Link>
              </div>
            )}

            {planError && (
              <p
                role="alert"
                className="mb-4 rounded-xl bg-[#f8e9e6] p-3 text-sm text-[#8e4d43]"
              >
                {planError}
              </p>
            )}

            <div className="space-y-3">
              {daysOfWeek.map((day) => (
                  <div
                    key={day}
                    className="flex min-h-[78px] items-center gap-3 rounded-[16px] border border-[#e5e5dc] bg-white p-3"
                  >
                    <div className="w-20 text-xs font-bold text-[#777d70]">
                      {day}
                    </div>
                    {mealPlan[day] ? (
                      <>
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <Image
                          src={mealPlan[day].image}
                            alt={mealPlan[day].title}
                            width={48}
                            height={48}
                            className="h-12 w-12 shrink-0 rounded-xl object-cover"
                          />
                          <div className="min-w-0">
                            <span className="block truncate text-sm font-semibold text-[#444c40]">
                              {mealPlan[day].title}
                            </span>
                            <span className="text-xs text-[#8a8f84]">
                              Serves {mealPlan[day].servings} people
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => void removeFromPlan(day)}
                          disabled={isUpdatingPlan}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#9b756f] transition hover:bg-[#f7ecea]"
                          aria-label={`Remove ${mealPlan[day].title} from ${day}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => {
                          if (!userId) {
                            router.push("/login");
                            return;
                          }
                          setSelectedDay(day);
                          setAddingMealForDay(day);
                          setCategory("All");
                          setQuery("");
                          setShowPlanner(false);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        disabled={!authReady || isUpdatingPlan}
                        className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-dashed border-[#d9dccf] text-xs font-semibold text-[#989d91]"
                        aria-label={`Choose a recipe for ${day}`}
                      >
                        <Plus size={14} />
                        Add meal
                      </button>
                    )}
                  </div>
                ))}
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
