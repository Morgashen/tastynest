export type RecipeImageCredit = {
  title: string;
  creator: string;
  creatorUrl?: string;
  sourceUrl: string;
  license: "cc0" | "by" | "by-sa";
  licenseVersion: string;
  licenseUrl: string;
};

export type Recipe = {
  id: number;
  title: string;
  description: string;
  category: string;
  time: number;
  servings: number;
  rating: number;
  image: string;
  imageCredit?: RecipeImageCredit;
  ingredients: string[];
  instructions: string[];
  tip: string;
};
