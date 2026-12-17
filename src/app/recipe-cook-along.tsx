"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Check,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  CookingPot,
  Flame,
  PocketKnife,
  RotateCcw,
  Salad,
  Sparkles,
  Utensils,
} from "lucide-react";
import type { Recipe } from "@/lib/recipe-types";

type StepVisual = {
  label: string;
  Icon: typeof ChefHat;
};

function getStepVisual(instruction: string, index: number): StepVisual {
  const text = instruction.toLowerCase();

  if (/chop|slice|dice|cut|rinse|pat dry|prepare/.test(text)) {
    return { label: "Prep ingredients", Icon: PocketKnife };
  }
  if (/oven|roast|bake|tray/.test(text)) {
    return { label: "Roast or bake", Icon: Flame };
  }
  if (/boil|simmer|pasta|stock|sauce/.test(text)) {
    return { label: "Cook gently", Icon: CookingPot };
  }
  if (/stir|whisk|toss|mix|fold|combine/.test(text)) {
    return { label: "Mix and combine", Icon: Utensils };
  }
  if (/serve|finish|garnish/.test(text)) {
    return { label: "Finish and serve", Icon: Salad };
  }

  return index === 0
    ? { label: "Get started", Icon: ChefHat }
    : { label: "Follow the recipe", Icon: Sparkles };
}

export default function RecipeCookAlong({
  recipe,
  ingredients,
}: {
  recipe: Recipe;
  ingredients: string[];
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);
  const step = recipe.instructions[stepIndex];
  const stepVisual = getStepVisual(step, stepIndex);
  const StepIcon = stepVisual.Icon;
  const progress = ((stepIndex + 1) / recipe.instructions.length) * 100;

  function toggleIngredient(index: number) {
    setCheckedIngredients((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  }

  return (
    <section
      aria-label={`Step-by-step cooking guide for ${recipe.title}`}
      className="mb-7 overflow-hidden rounded-[24px] border border-[#dfe4d9] bg-white shadow-[0_10px_30px_rgba(65,74,58,0.08)]"
    >
      <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative min-h-[230px] overflow-hidden bg-[#e8eadf] sm:min-h-[300px]">
          <Image
            src={recipe.image}
            alt={`Finished ${recipe.title}`}
            fill
            sizes="(max-width: 1024px) 100vw, 380px"
            className="object-cover"
            preload
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#20291f]/80 via-[#20291f]/10 to-transparent" />
          <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-bold text-[#526b49] shadow-sm">
            <StepIcon size={15} />
            {stepVisual.label}
          </div>
          <div className="absolute inset-x-5 bottom-5 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/80">
              Cook along
            </p>
            <p className="mt-1 text-2xl font-semibold" style={{ fontFamily: "var(--font-playfair)" }}>
              {recipe.title}
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#92998b]">
                Step {stepIndex + 1} of {recipe.instructions.length}
              </p>
              <h4 className="mt-1 text-xl font-semibold text-[#30382f]">
                {stepVisual.label}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => {
                setStepIndex(0);
                setCheckedIngredients([]);
              }}
              className="flex h-10 items-center gap-2 rounded-full border border-[#dedfd6] px-3 text-xs font-semibold text-[#697064] hover:bg-[#f7f7f2]"
            >
              <RotateCcw size={14} />
              Restart
            </button>
          </div>

          <div
            className="mb-5 h-2 overflow-hidden rounded-full bg-[#edf0e7]"
            role="progressbar"
            aria-label="Cooking progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
          >
            <div
              className="h-full rounded-full bg-[#758d6d] transition-[width] duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p
            key={stepIndex}
            aria-live="polite"
            className="min-h-[116px] text-base leading-7 text-[#596153]"
          >
            {step}
          </p>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#efeee8] pt-4">
            <button
              type="button"
              onClick={() => setStepIndex((current) => Math.max(0, current - 1))}
              disabled={stepIndex === 0}
              className="flex h-11 items-center gap-2 rounded-full border border-[#dedfd6] px-4 text-sm font-semibold text-[#697064] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
              Back
            </button>
            {stepIndex === recipe.instructions.length - 1 ? (
              <span className="flex items-center gap-2 text-sm font-bold text-[#526b49]">
                <Check size={17} />
                Ready to serve
              </span>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setStepIndex((current) =>
                    Math.min(recipe.instructions.length - 1, current + 1),
                  )
                }
                className="flex h-11 items-center gap-2 rounded-full bg-[#526b49] px-5 text-sm font-bold text-white transition hover:bg-[#455d3e]"
              >
                Next step
                <ChevronRight size={17} />
              </button>
            )}
          </div>
        </div>
      </div>

      <details className="border-t border-[#e9e9e2] bg-[#fbfaf7]">
        <summary className="cursor-pointer px-5 py-4 text-sm font-bold text-[#4d5548] sm:px-7">
          Ingredient checklist ({checkedIngredients.length}/{ingredients.length} ready)
        </summary>
        <ul className="grid gap-2 px-5 pb-5 sm:grid-cols-2 sm:px-7">
          {ingredients.map((ingredient, index) => {
            const checked = checkedIngredients.includes(index);
            return (
              <li key={`${index}-${ingredient}`}>
                <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-[#e5e4dc] bg-white px-3 py-2 text-sm text-[#626b5b]">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleIngredient(index)}
                    className="h-4 w-4 accent-[#526b49]"
                  />
                  <span className={checked ? "text-[#92998b] line-through" : ""}>
                    {ingredient}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </details>
    </section>
  );
}
