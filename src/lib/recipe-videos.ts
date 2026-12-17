import type { RecipeVideoRole, RecipeVideoSet } from "./recipe-types";

export const recipeVideos: Partial<Record<number, RecipeVideoSet>> = {
  1: {
    preview: {
      youtubeId: "rH6bfi2SR0M",
      title: "Creamy Tomato Pasta Recipe — short video",
      sourceUrl: "https://www.youtube.com/watch?v=rH6bfi2SR0M",
    },
    full: {
      youtubeId: "12ieDk-uTkw",
      title: "Creamy Tomato Pasta | Easy Pasta Recipe",
      sourceUrl: "https://www.youtube.com/watch?v=12ieDk-uTkw",
    },
  },
  2: {
    full: {
      youtubeId: "7z96ide2-no",
      title: "Avocado Toast With Egg",
      sourceUrl: "https://www.youtube.com/watch?v=7z96ide2-no",
    },
  },
  4: {
    full: {
      youtubeId: "yNl0exu6GGM",
      title: "Ina Garten's Wild Mushroom Risotto",
      sourceUrl: "https://www.youtube.com/watch?v=yNl0exu6GGM",
    },
  },
  5: {
    full: {
      youtubeId: "aYwkYRm12QM",
      title: "Berries and Yogurt Parfait",
      sourceUrl: "https://www.youtube.com/watch?v=aYwkYRm12QM",
    },
  },
  6: {
    full: {
      youtubeId: "DcmmJoTJOfs",
      title: "Mediterranean Cucumber Salad",
      sourceUrl: "https://www.youtube.com/watch?v=DcmmJoTJOfs",
    },
  },
  7: {
    full: {
      youtubeId: "pn1gFPMRCO4",
      title: "Fluffy Buttermilk Pancakes Recipe",
      sourceUrl: "https://www.youtube.com/watch?v=pn1gFPMRCO4",
    },
  },
  8: {
    full: {
      youtubeId: "NfsmOVBDNCo",
      title: "Green Shakshuka Recipe",
      sourceUrl: "https://www.youtube.com/watch?v=NfsmOVBDNCo",
    },
  },
  9: {
    full: {
      youtubeId: "opGy7KxeruQ",
      title: "Bananas and Cream Oatmeal",
      sourceUrl: "https://www.youtube.com/watch?v=opGy7KxeruQ",
    },
  },
  11: {
    full: {
      youtubeId: "mojEI_4_hpg",
      title: "Vegan Meal Prep Bowls with Crispy Chickpeas",
      sourceUrl: "https://www.youtube.com/watch?v=mojEI_4_hpg",
    },
  },
  12: {
    full: {
      youtubeId: "IhBO7QajzPY",
      title: "Chicken Pesto Sandwich Recipe",
      sourceUrl: "https://www.youtube.com/watch?v=IhBO7QajzPY",
    },
  },
  13: {
    full: {
      youtubeId: "KSZHRPhJmiQ",
      title: "Roasted Tomato Soup Recipe",
      sourceUrl: "https://www.youtube.com/watch?v=KSZHRPhJmiQ",
    },
  },
  14: {
    full: {
      youtubeId: "KZJxdwkxrk4",
      title: "Sesame Ginger Noodle Salad",
      sourceUrl: "https://www.youtube.com/watch?v=KZJxdwkxrk4",
    },
  },
  15: {
    full: {
      youtubeId: "qhCaWbWKbTE",
      title: "One Pan Lemon Chicken",
      sourceUrl: "https://www.youtube.com/watch?v=qhCaWbWKbTE",
    },
  },
  16: {
    full: {
      youtubeId: "qf01maLQTVg",
      title: "Weeknight Crispy Ground Beef Tacos",
      sourceUrl: "https://www.youtube.com/watch?v=qf01maLQTVg",
    },
  },
  17: {
    full: {
      youtubeId: "2XOXQBVdafw",
      title: "Honey Garlic Tofu Stir-Fry",
      sourceUrl: "https://www.youtube.com/watch?v=2XOXQBVdafw",
    },
  },
  18: {
    full: {
      youtubeId: "FfunvbJtQGg",
      title: "Creamy Tuscan Gnocchi",
      sourceUrl: "https://www.youtube.com/watch?v=FfunvbJtQGg",
    },
  },
};

export function getRecipeVideoSearchUrl(
  title: string,
  role: RecipeVideoRole,
) {
  const videoTerms =
    role === "preview" ? "short recipe video" : "full recipe tutorial";
  const query = encodeURIComponent(`${title} ${videoTerms}`);

  return `https://www.youtube.com/results?search_query=${query}`;
}
