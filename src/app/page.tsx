import { Suspense } from "react";
import Home, {
  type HomeProps,
  type InitialMealPlanRow,
} from "./home-client";
import { createClient } from "@/lib/supabase/server";

const emptyHomeProps: HomeProps = {
  initialUserId: null,
  initialMealPlan: [],
  initialPlanLoaded: true,
  initialAuthMessage: null,
  initialPlanError: null,
};

function renderHome(props: Partial<HomeProps> = {}) {
  return <Home {...emptyHomeProps} {...props} />;
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "An unexpected error occurred.";
}

async function HomeWithMealPlan() {
  let supabase: Awaited<ReturnType<typeof createClient>>;
  try {
    supabase = await createClient();
  } catch (error) {
    return renderHome({
      initialAuthMessage: `Could not verify your account: ${errorMessage(error)}`,
      initialPlanLoaded: false,
    });
  }

  if (!supabase) return renderHome();

  let claims;
  try {
    const result = await supabase.auth.getClaims();
    if (result.error) {
      if (result.error.name === "AuthSessionMissingError") return renderHome();
      return renderHome({
        initialAuthMessage: `Could not verify your account: ${result.error.message}`,
        initialPlanLoaded: false,
      });
    }
    claims = result.data?.claims;
  } catch (error) {
    if (error instanceof Error && error.name === "AuthSessionMissingError") {
      return renderHome();
    }
    return renderHome({
      initialAuthMessage: `Could not verify your account: ${errorMessage(error)}`,
      initialPlanLoaded: false,
    });
  }

  const userId = claims?.sub;
  if (typeof userId !== "string") return renderHome();

  try {
    const { data, error } = await supabase
      .from("meal_plans")
      .select("day_of_week, recipe_key")
      .eq("user_id", userId);

    if (error) {
      return renderHome({
        initialUserId: userId,
        initialPlanLoaded: false,
        initialPlanError: `Could not load your meal plan: ${error.message}`,
      });
    }

    const initialMealPlan: InitialMealPlanRow[] = [];
    for (const row of data ?? []) {
      if (
        typeof row.day_of_week !== "string" ||
        typeof row.recipe_key !== "number" ||
        !Number.isInteger(row.recipe_key)
      ) {
        return renderHome({
          initialUserId: userId,
          initialPlanLoaded: false,
          initialPlanError: "Your saved meal plan contains invalid data.",
        });
      }
      initialMealPlan.push({
        day_of_week: row.day_of_week,
        recipe_key: row.recipe_key,
      });
    }

    return renderHome({
      initialUserId: userId,
      initialMealPlan,
    });
  } catch (error) {
    return renderHome({
      initialUserId: userId,
      initialPlanLoaded: false,
      initialPlanError: `Could not load your meal plan: ${errorMessage(error)}`,
    });
  }
}

function HomeLoading() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#fbfaf7]">
      <p role="status" className="text-sm text-[#697064]">
        Preparing your kitchen...
      </p>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<HomeLoading />}>
      <HomeWithMealPlan />
    </Suspense>
  );
}
