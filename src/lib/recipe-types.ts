export type RecipeImageCredit = {
  title: string;
  creator: string;
  creatorUrl?: string;
  sourceUrl: string;
  license: "cc0" | "by" | "by-sa";
  licenseVersion: string;
  licenseUrl: string;
};

export type RecipeVideoRole = "preview" | "full";

export type RecipeVideoLink = {
  youtubeId: string;
  title: string;
  sourceUrl: string;
};

export type RecipeVideoSet = {
  preview?: RecipeVideoLink;
  full?: RecipeVideoLink;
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
