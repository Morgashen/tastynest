import type { Recipe } from "./recipe-types";
import { additionalRecipeImages } from "./additional-recipe-images";

type RecipeVariation = {
  title: string;
  description: string;
  time: number;
  rating: number;
  ingredients: string[];
};

type RecipeGroup = {
  category: "Breakfast" | "Lunch" | "Dinner";
  instructions: string[];
  tip: string;
  variations: RecipeVariation[];
};

const groups: RecipeGroup[] = [
  {
    category: "Breakfast",
    instructions: [
      "Heat the oven to 180°C and lightly grease a small baking dish. Whisk the milk, egg, sweetener, and baking powder together.",
      "Stir in the oats and the fruit, nuts, and spices listed. Spread the mixture evenly in the dish.",
      "Bake for 30 to 35 minutes, until the center is set and the top is lightly golden. Rest for 5 minutes before serving.",
    ],
    tip: "The center should feel set rather than wet; add a few minutes of baking time if your fruit is especially juicy.",
    variations: [
      { title: "Apple Cinnamon Baked Oats", description: "Tender oats baked with apple, cinnamon, and maple.", time: 40, rating: 4.8, ingredients: ["160 g rolled oats", "1 medium apple, diced", "180 ml milk", "1 large egg", "1 tbsp maple syrup", "1/2 tsp cinnamon", "1/2 tsp baking powder"] },
      { title: "Blueberry Almond Baked Oats", description: "Blueberries and toasted almonds in a warm oat bake.", time: 40, rating: 4.7, ingredients: ["160 g rolled oats", "100 g blueberries", "180 ml almond milk", "1 large egg", "20 g sliced almonds", "1 tbsp honey", "1/2 tsp baking powder"] },
      { title: "Chocolate Banana Baked Oats", description: "Banana and cocoa make this breakfast rich and comforting.", time: 40, rating: 4.9, ingredients: ["160 g rolled oats", "1 ripe banana, mashed", "180 ml milk", "1 large egg", "1 tbsp cocoa powder", "20 g dark chocolate chips", "1/2 tsp baking powder"] },
      { title: "Peach Pecan Baked Oats", description: "Juicy peach and pecans bring a mellow crunch.", time: 40, rating: 4.7, ingredients: ["160 g rolled oats", "1 ripe peach, diced", "180 ml milk", "1 large egg", "20 g chopped pecans", "1 tbsp maple syrup", "1/2 tsp cinnamon"] },
      { title: "Carrot Cake Baked Oats", description: "Grated carrot, raisins, and walnuts in a spiced oat bake.", time: 42, rating: 4.8, ingredients: ["160 g rolled oats", "80 g grated carrot", "180 ml milk", "1 large egg", "20 g raisins", "15 g chopped walnuts", "1/2 tsp cinnamon"] },
      { title: "Cranberry Orange Baked Oats", description: "Bright orange zest balances tart cranberries.", time: 40, rating: 4.6, ingredients: ["160 g rolled oats", "35 g dried cranberries", "180 ml milk", "1 large egg", "1 tsp orange zest", "1 tbsp maple syrup", "1/2 tsp baking powder"] },
      { title: "Pumpkin Spice Baked Oats", description: "Pumpkin puree and warm spices make a cozy breakfast.", time: 40, rating: 4.8, ingredients: ["160 g rolled oats", "100 g pumpkin puree", "150 ml milk", "1 large egg", "1 tbsp maple syrup", "1/2 tsp pumpkin spice", "15 g chopped pecans"] },
      { title: "Raspberry Coconut Baked Oats", description: "Raspberries and coconut give these oats a tangy finish.", time: 40, rating: 4.7, ingredients: ["160 g rolled oats", "90 g raspberries", "180 ml coconut milk", "1 large egg", "20 g shredded coconut", "1 tbsp honey", "1/2 tsp baking powder"] },
      { title: "Peanut Butter and Jelly Baked Oats", description: "Peanut butter and strawberries turn oats into a breakfast treat.", time: 40, rating: 4.9, ingredients: ["160 g rolled oats", "180 ml milk", "1 large egg", "1 tbsp smooth peanut butter", "50 g strawberries, diced", "1 tbsp strawberry jam", "1/2 tsp baking powder"] },
    ],
  },
  {
    category: "Breakfast",
    instructions: [
      "Divide the oats, milk, yogurt, and sweetener between two jars. Stir well so no dry oats remain.",
      "Fold in the fruit or flavorings listed, cover, and refrigerate for at least 6 hours or overnight.",
      "Stir before serving and add the listed crunchy toppings just before eating. Loosen with a splash of milk if needed.",
    ],
    tip: "Keep nuts and crunchy toppings separate overnight so they stay crisp.",
    variations: [
      { title: "Strawberry Vanilla Overnight Oats", description: "Creamy oats with fresh strawberries and vanilla.", time: 10, rating: 4.8, ingredients: ["100 g rolled oats", "120 ml milk", "100 g Greek yogurt", "100 g strawberries, sliced", "1 tsp vanilla extract", "1 tsp honey", "10 g chia seeds"] },
      { title: "Mango Coconut Overnight Oats", description: "Mango, coconut, and lime brighten a make-ahead jar.", time: 10, rating: 4.8, ingredients: ["100 g rolled oats", "120 ml coconut milk", "100 g Greek yogurt", "100 g diced mango", "10 g chia seeds", "1 tsp lime zest", "10 g toasted coconut"] },
      { title: "Cherry Cacao Overnight Oats", description: "Tart cherries pair with cocoa and dark chocolate.", time: 10, rating: 4.7, ingredients: ["100 g rolled oats", "120 ml milk", "100 g Greek yogurt", "80 g pitted cherries", "1 tsp cocoa powder", "1 tsp maple syrup", "10 g dark chocolate shavings"] },
      { title: "Pear Walnut Overnight Oats", description: "Juicy pear and walnuts add gentle sweetness and crunch.", time: 10, rating: 4.6, ingredients: ["100 g rolled oats", "120 ml milk", "100 g Greek yogurt", "1 small pear, diced", "10 g chopped walnuts", "1/4 tsp cinnamon", "1 tsp honey"] },
      { title: "Blueberry Lemon Overnight Oats", description: "Blueberries and lemon zest keep this jar fresh and tangy.", time: 10, rating: 4.8, ingredients: ["100 g rolled oats", "120 ml milk", "100 g Greek yogurt", "80 g blueberries", "1 tsp lemon zest", "10 g chia seeds", "1 tsp maple syrup"] },
      { title: "Banana Peanut Butter Overnight Oats", description: "Banana and peanut butter make a filling, creamy breakfast.", time: 10, rating: 4.9, ingredients: ["100 g rolled oats", "120 ml milk", "100 g Greek yogurt", "1 small banana, mashed", "1 tbsp peanut butter", "1 tsp chia seeds", "Pinch of cinnamon"] },
      { title: "Raspberry Pistachio Overnight Oats", description: "Raspberries bring tartness and pistachios add crunch.", time: 10, rating: 4.7, ingredients: ["100 g rolled oats", "120 ml milk", "100 g Greek yogurt", "80 g raspberries", "15 g chopped pistachios", "1 tsp honey", "1 tsp chia seeds"] },
      { title: "Mocha Hazelnut Overnight Oats", description: "Coffee and cocoa give oats a mellow mocha flavor.", time: 10, rating: 4.8, ingredients: ["100 g rolled oats", "100 ml milk", "20 ml cooled espresso", "100 g Greek yogurt", "1 tsp cocoa powder", "15 g chopped hazelnuts", "1 tsp maple syrup"] },
    ],
  },
  {
    category: "Breakfast",
    instructions: [
      "Whisk the dry ingredients together. In another bowl whisk the milk, egg, and melted butter, then fold into the dry mix just until combined.",
      "Rest the batter for 5 minutes while a lightly buttered skillet heats over medium-low.",
      "Cook small pancakes until bubbles appear and the edges look set, about 2 minutes. Flip and cook until the centers are cooked through.",
      "Serve warm with the fruit or toppings listed.",
    ],
    tip: "A few small lumps are fine; overmixing makes pancakes dense.",
    variations: [
      { title: "Lemon Ricotta Pancakes", description: "Soft ricotta pancakes with a fresh lemon aroma.", time: 25, rating: 4.9, ingredients: ["150 g all-purpose flour", "100 g ricotta", "1 large egg", "150 ml milk", "1 tsp lemon zest", "1 tbsp sugar", "1 tsp baking powder"] },
      { title: "Banana Oat Pancakes", description: "Banana and oats make a hearty, tender stack.", time: 20, rating: 4.8, ingredients: ["100 g rolled oats", "50 g all-purpose flour", "1 ripe banana, mashed", "1 large egg", "150 ml milk", "1/2 tsp cinnamon", "1 tsp baking powder"] },
      { title: "Blueberry Cornmeal Pancakes", description: "Cornmeal gives these blueberry pancakes a delicate crunch.", time: 25, rating: 4.7, ingredients: ["100 g all-purpose flour", "50 g fine cornmeal", "1 large egg", "180 ml buttermilk", "80 g blueberries", "1 tbsp sugar", "1 tsp baking powder"] },
      { title: "Apple Whole-Wheat Pancakes", description: "Grated apple and whole-wheat flour make a warmly spiced breakfast.", time: 25, rating: 4.6, ingredients: ["100 g whole-wheat flour", "50 g all-purpose flour", "1 small apple, grated", "1 large egg", "170 ml milk", "1/2 tsp cinnamon", "1 tsp baking powder"] },
      { title: "Pumpkin Spice Pancakes", description: "Pumpkin puree keeps this spiced stack soft and golden.", time: 25, rating: 4.8, ingredients: ["150 g all-purpose flour", "80 g pumpkin puree", "1 large egg", "170 ml milk", "1/2 tsp pumpkin spice", "1 tbsp brown sugar", "1 tsp baking powder"] },
      { title: "Dark Chocolate Chip Pancakes", description: "A classic fluffy stack dotted with dark chocolate.", time: 20, rating: 4.8, ingredients: ["150 g all-purpose flour", "1 large egg", "180 ml milk", "25 g dark chocolate chips", "1 tbsp sugar", "1 tsp vanilla extract", "1 tsp baking powder"] },
      { title: "Cottage Cheese Pancakes", description: "Cottage cheese adds protein and a soft, custardy middle.", time: 20, rating: 4.7, ingredients: ["120 g cottage cheese", "2 large eggs", "60 g all-purpose flour", "1 tbsp milk", "1 tsp vanilla extract", "1/2 tsp baking powder", "100 g strawberries, to serve"] },
      { title: "Buckwheat Banana Pancakes", description: "Nutty buckwheat and ripe banana make a satisfying stack.", time: 25, rating: 4.6, ingredients: ["100 g buckwheat flour", "50 g all-purpose flour", "1 small banana, mashed", "1 large egg", "180 ml milk", "1 tsp maple syrup", "1 tsp baking powder"] },
      { title: "Strawberry Yogurt Pancakes", description: "Yogurt adds tang and strawberries make a bright topping.", time: 25, rating: 4.8, ingredients: ["150 g all-purpose flour", "100 g plain yogurt", "1 large egg", "120 ml milk", "100 g strawberries, chopped", "1 tbsp sugar", "1 tsp baking powder"] },
    ],
  },
  {
    category: "Breakfast",
    instructions: [
      "Whisk the eggs with the milk, salt, and pepper. Prepare the vegetables and cheese before heating the pan.",
      "Warm the oil in a nonstick skillet over medium heat. Cook firmer vegetables until tender, adding delicate greens near the end.",
      "Lower the heat and pour in the eggs. Stir gently until fully set, folding in the listed cheese or ready-to-eat toppings.",
      "Serve hot with toast or fruit.",
    ],
    tip: "Keep the pan at medium-low once the eggs go in so they stay soft without leaving wet spots.",
    variations: [
      { title: "Spinach Feta Breakfast Scramble", description: "Wilted spinach and salty feta folded through soft eggs.", time: 15, rating: 4.8, ingredients: ["4 large eggs", "60 g baby spinach", "35 g feta, crumbled", "1 tbsp milk", "1 tsp olive oil", "1 green onion, sliced", "Black pepper"] },
      { title: "Mushroom Cheddar Egg Skillet", description: "Browned mushrooms and cheddar make a savory skillet breakfast.", time: 18, rating: 4.7, ingredients: ["4 large eggs", "120 g mushrooms, sliced", "35 g cheddar, grated", "1 tbsp milk", "1 tsp butter", "1 tbsp chopped chives", "Black pepper"] },
      { title: "Tomato Basil Scrambled Eggs", description: "Sweet tomatoes and fresh basil brighten buttery eggs.", time: 15, rating: 4.8, ingredients: ["4 large eggs", "100 g cherry tomatoes, halved", "6 fresh basil leaves", "1 tbsp milk", "1 tsp olive oil", "20 g parmesan, grated", "Salt and black pepper"] },
      { title: "Sweet Potato and Black Bean Egg Skillet", description: "Sweet potato and black beans make a hearty one-pan breakfast.", time: 25, rating: 4.9, ingredients: ["4 large eggs", "150 g sweet potato, diced small", "80 g cooked black beans", "1/2 tsp smoked paprika", "1 tbsp olive oil", "2 tbsp salsa", "2 tbsp chopped cilantro"] },
      { title: "Asparagus Goat Cheese Scramble", description: "Tender asparagus and tangy goat cheese pair with soft eggs.", time: 18, rating: 4.7, ingredients: ["4 large eggs", "100 g asparagus, sliced", "30 g goat cheese", "1 tbsp milk", "1 tsp butter", "1 tbsp chopped parsley", "Black pepper"] },
      { title: "Smoked Salmon Dill Scramble", description: "Smoked salmon and dill turn a simple scramble into brunch.", time: 15, rating: 4.8, ingredients: ["4 large eggs", "60 g smoked salmon, torn", "1 tbsp milk", "1 tsp butter", "1 tbsp chopped dill", "30 g cream cheese", "Black pepper"] },
      { title: "Pepper Jack Breakfast Scramble", description: "Sweet peppers and pepper jack bring a gentle kick.", time: 18, rating: 4.7, ingredients: ["4 large eggs", "1/2 red bell pepper, diced", "35 g pepper jack, grated", "1 tbsp milk", "1 tsp olive oil", "1 green onion, sliced", "Pinch of cumin"] },
      { title: "Broccoli Cheddar Breakfast Scramble", description: "Broccoli florets and sharp cheddar make this extra comforting.", time: 20, rating: 4.6, ingredients: ["4 large eggs", "100 g broccoli florets, chopped small", "35 g cheddar, grated", "1 tbsp milk", "1 tsp butter", "1 tbsp water", "Black pepper"] },
      { title: "Pesto Mozzarella Egg Skillet", description: "Basil pesto and melting mozzarella add a fragrant finish.", time: 15, rating: 4.8, ingredients: ["4 large eggs", "1 tbsp basil pesto", "40 g mozzarella, diced", "1 tbsp milk", "1 tsp olive oil", "50 g baby spinach", "Black pepper"] },
    ],
  },
  {
    category: "Breakfast",
    instructions: [
      "Toast the bread until crisp and golden. Prepare the fruit or vegetables while it toasts.",
      "Spread the ricotta, hummus, cottage cheese, or nut butter evenly over each slice.",
      "Arrange the remaining toppings on the toast and finish with the herbs, seasoning, or drizzle listed.",
    ],
    tip: "Use sturdy bread and add juicy toppings just before serving to keep each slice crisp.",
    variations: [
      { title: "Whipped Ricotta Peach Toast", description: "Creamy ricotta and ripe peach over crisp sourdough.", time: 10, rating: 4.8, ingredients: ["2 thick sourdough slices", "100 g ricotta", "1 ripe peach, thinly sliced", "1 tsp honey", "10 g chopped pistachios", "Pinch of flaky salt"] },
      { title: "Hummus Cucumber Breakfast Toast", description: "Cool cucumber, hummus, and dill make a fresh savory toast.", time: 10, rating: 4.6, ingredients: ["2 thick whole-grain bread slices", "80 g hummus", "1/2 cucumber, thinly sliced", "1 tsp lemon juice", "1 tbsp chopped dill", "1 tsp sesame seeds"] },
      { title: "Cottage Cheese Tomato Toast", description: "Cottage cheese and juicy tomatoes with cracked pepper.", time: 10, rating: 4.7, ingredients: ["2 thick sourdough slices", "100 g cottage cheese", "1 ripe tomato, sliced", "1 tsp olive oil", "1 tbsp chopped chives", "Black pepper"] },
      { title: "Peanut Butter Pear Toast", description: "Pear slices, peanut butter, and cinnamon on warm toast.", time: 8, rating: 4.8, ingredients: ["2 slices whole-grain bread", "2 tbsp peanut butter", "1 small pear, thinly sliced", "1 tsp honey", "1/4 tsp cinnamon", "10 g pumpkin seeds"] },
      { title: "Smoked Salmon Cucumber Toast", description: "Smoked salmon, cucumber, and lemony cream cheese.", time: 10, rating: 4.9, ingredients: ["2 slices rye bread", "50 g smoked salmon", "50 g cream cheese", "1/2 cucumber, ribboned", "1 tsp lemon juice", "1 tbsp chopped dill"] },
    ],
  },
  {
    category: "Breakfast",
    instructions: [
      "Spoon the yogurt into two bowls and stir in the honey or maple syrup.",
      "Prepare the fruit and nuts listed, cutting larger fruit into bite-size pieces.",
      "Arrange the toppings over the yogurt and add granola just before serving.",
    ],
    tip: "For meal prep, store the fruit and granola separately and assemble when ready to eat.",
    variations: [
      { title: "Cherry Almond Yogurt Bowl", description: "Cherries, almonds, and honey over thick Greek yogurt.", time: 8, rating: 4.8, ingredients: ["300 g Greek yogurt", "100 g pitted cherries", "15 g sliced almonds", "1 tsp honey", "30 g granola", "1/4 tsp almond extract"] },
      { title: "Mango Coconut Yogurt Bowl", description: "Mango and toasted coconut make a sunny, creamy bowl.", time: 8, rating: 4.9, ingredients: ["300 g Greek yogurt", "120 g diced mango", "15 g toasted coconut", "1 tsp lime zest", "30 g granola", "1 tsp maple syrup"] },
      { title: "Strawberry Pistachio Yogurt Bowl", description: "Sweet strawberries and pistachios over tangy yogurt.", time: 8, rating: 4.7, ingredients: ["300 g Greek yogurt", "120 g strawberries, sliced", "15 g chopped pistachios", "1 tsp honey", "30 g granola", "1 tsp chia seeds"] },
      { title: "Honey Fig Granola Yogurt Bowl", description: "Fresh figs and crunchy granola with a little honey.", time: 8, rating: 4.6, ingredients: ["300 g Greek yogurt", "2 fresh figs, quartered", "35 g granola", "1 tsp honey", "10 g chopped walnuts", "Pinch of cinnamon"] },
    ],
  },
  {
    category: "Lunch",
    instructions: [
      "Rinse and dry the greens. Drain and rinse canned beans or lentils, then prepare the remaining vegetables and toppings.",
      "Whisk the oil, acid, and seasonings listed into a quick dressing.",
      "Combine the ingredients in a large bowl, add the dressing, and toss just before serving.",
    ],
    tip: "Dry greens thoroughly and dress the salad at the last moment so it stays crisp.",
    variations: [
      { title: "Mediterranean Chickpea Chopped Salad", description: "Chickpeas, cucumber, tomato, and feta with lemon dressing.", time: 15, rating: 4.8, ingredients: ["240 g drained chickpeas", "1 cucumber, diced", "2 tomatoes, diced", "50 g feta, crumbled", "30 g Kalamata olives", "1 tbsp lemon juice", "1 tbsp olive oil"] },
      { title: "Thai Peanut Crunch Salad", description: "Cabbage, carrots, edamame, and a creamy peanut-lime dressing.", time: 20, rating: 4.9, ingredients: ["150 g shredded red cabbage", "1 carrot, grated", "100 g shelled edamame, cooked", "1 red bell pepper, sliced", "1 tbsp peanut butter", "1 tbsp lime juice", "1 tsp soy sauce"] },
      { title: "Apple Walnut Kale Salad", description: "Massaged kale with crisp apple, walnuts, and sharp cheddar.", time: 15, rating: 4.7, ingredients: ["100 g kale, stems removed", "1 crisp apple, sliced", "20 g walnuts", "30 g aged cheddar, shaved", "1 tbsp lemon juice", "1 tbsp olive oil", "1 tsp Dijon mustard"] },
      { title: "Lentil Feta Herb Salad", description: "Green lentils, fresh herbs, and feta in a bright vinaigrette.", time: 15, rating: 4.8, ingredients: ["240 g cooked green lentils", "50 g feta, crumbled", "1 small cucumber, diced", "2 tbsp chopped parsley", "1 tbsp red wine vinegar", "1 tbsp olive oil", "1 green onion, sliced"] },
      { title: "Panzanella with White Beans", description: "Tomatoes, toasted bread, and white beans in a rustic salad.", time: 20, rating: 4.7, ingredients: ["200 g ripe tomatoes, chopped", "120 g drained cannellini beans", "100 g crusty bread, cubed", "1/2 cucumber, chopped", "1 tbsp red wine vinegar", "1 tbsp olive oil", "6 basil leaves"] },
      { title: "Tex-Mex Black Bean Salad", description: "Black beans, corn, avocado, and lime with fresh cilantro.", time: 15, rating: 4.8, ingredients: ["240 g drained black beans", "100 g sweet corn", "1 avocado, diced", "1 tomato, diced", "1 tbsp lime juice", "1 tbsp chopped cilantro", "1/4 tsp ground cumin"] },
      { title: "Tuna and Potato Nicoise-Style Salad", description: "Tuna, tender potatoes, green beans, and mustard dressing.", time: 25, rating: 4.8, ingredients: ["160 g drained tuna", "250 g baby potatoes, cooked", "100 g green beans, blanched", "2 large eggs, hard-boiled", "1 tbsp Dijon mustard", "1 tbsp lemon juice", "1 tbsp olive oil"] },
      { title: "Roasted Beet Goat Cheese Salad", description: "Earthy beets, peppery greens, and creamy goat cheese.", time: 15, rating: 4.7, ingredients: ["200 g cooked beetroot, cubed", "80 g baby spinach", "40 g goat cheese", "20 g pecans", "1 tbsp balsamic vinegar", "1 tbsp olive oil", "1 small pear, sliced"] },
      { title: "Sesame Edamame Slaw", description: "Crunchy cabbage and edamame with ginger-sesame dressing.", time: 15, rating: 4.6, ingredients: ["160 g shredded green cabbage", "100 g cooked edamame", "1 carrot, julienned", "1 tbsp rice vinegar", "1 tsp toasted sesame oil", "1 tsp grated ginger", "1 tsp sesame seeds"] },
    ],
  },
  {
    category: "Lunch",
    instructions: [
      "Prepare the listed fillings and spread the hummus, pesto, yogurt sauce, or dressing over the bread or wrap.",
      "Layer the protein, vegetables, and cheese evenly, keeping the edges clear so the wrap can close.",
      "Fold in the sides and roll firmly, or close the sandwich. Toast in a dry skillet if the recipe calls for a warm finish.",
    ],
    tip: "Pat wet vegetables dry and place greens between bread and moist fillings to prevent sogginess.",
    variations: [
      { title: "Lemon Herb Chicken Hummus Wrap", description: "Cooked chicken, crunchy vegetables, and lemony hummus.", time: 15, rating: 4.8, ingredients: ["2 large whole-wheat wraps", "180 g cooked chicken breast, sliced", "60 g hummus", "1/2 cucumber, sliced", "40 g baby spinach", "1 tbsp lemon juice", "1 tbsp chopped parsley"] },
      { title: "Roasted Vegetable Hummus Wrap", description: "Roasted peppers, zucchini, and hummus in a soft wrap.", time: 15, rating: 4.7, ingredients: ["2 large wraps", "150 g cooked roasted peppers and zucchini", "70 g hummus", "40 g arugula", "30 g feta, crumbled", "1 tsp balsamic vinegar", "Black pepper"] },
      { title: "Tuna White Bean Pita", description: "Tuna and creamy white beans with lemon and parsley.", time: 12, rating: 4.8, ingredients: ["2 whole-wheat pitas", "120 g drained tuna", "80 g cannellini beans, rinsed", "1 tbsp Greek yogurt", "1 tsp lemon juice", "1 tbsp chopped parsley", "1 celery stalk, diced"] },
      { title: "Black Bean Avocado Wrap", description: "Black beans, avocado, corn, and salsa in a quick lunch wrap.", time: 12, rating: 4.8, ingredients: ["2 large flour tortillas", "160 g drained black beans", "1/2 avocado, sliced", "50 g sweet corn", "2 tbsp salsa", "30 g shredded cheddar", "1 tbsp chopped cilantro"] },
      { title: "Turkey Cranberry Spinach Wrap", description: "Savory turkey and tart cranberry with spinach and cream cheese.", time: 10, rating: 4.6, ingredients: ["2 large wraps", "120 g sliced cooked turkey", "40 g baby spinach", "40 g cream cheese", "1 tbsp dried cranberries", "1 tsp Dijon mustard", "1 small carrot, grated"] },
      { title: "Caprese Pesto Panini", description: "Mozzarella, tomato, and basil pesto pressed until golden.", time: 15, rating: 4.9, ingredients: ["4 slices sourdough bread", "100 g mozzarella, sliced", "1 ripe tomato, sliced", "1 tbsp basil pesto", "6 fresh basil leaves", "1 tsp olive oil", "Black pepper"] },
      { title: "Falafel Yogurt Wrap", description: "Warm falafel and cucumber with a herby yogurt sauce.", time: 15, rating: 4.7, ingredients: ["2 large flatbreads", "160 g cooked falafel", "80 g plain Greek yogurt", "1/2 cucumber, diced", "1 tbsp lemon juice", "1 tbsp chopped mint", "40 g shredded lettuce"] },
      { title: "Buffalo Cauliflower Wrap", description: "Roasted cauliflower, buffalo sauce, and cool yogurt dressing.", time: 15, rating: 4.8, ingredients: ["2 large wraps", "180 g cooked roasted cauliflower", "1 tbsp mild hot sauce", "50 g Greek yogurt", "40 g shredded cabbage", "1 celery stalk, sliced", "1 tsp lemon juice"] },
      { title: "Egg Salad Rye Sandwich", description: "Chopped hard-boiled eggs with mustard and fresh chives.", time: 12, rating: 4.7, ingredients: ["4 slices rye bread", "3 large eggs, hard-boiled", "1 tbsp Greek yogurt", "1 tsp Dijon mustard", "1 tbsp chopped chives", "1 celery stalk, finely diced", "40 g baby lettuce"] },
    ],
  },
  {
    category: "Lunch",
    instructions: [
      "Warm the oil in a saucepan over medium heat. Cook the onion and aromatics listed for 3 to 4 minutes until softened.",
      "Add the vegetables, beans or lentils, and stock. Bring to a boil, then lower the heat and simmer until the vegetables are tender.",
      "Blend part or all of the soup if a smooth texture is desired. Stir in the listed greens, dairy, or citrus and season to taste.",
    ],
    tip: "Keep the soup at a gentle simmer; a hard boil can break up beans and make creamy soups grainy.",
    variations: [
      { title: "Red Lentil Coconut Soup", description: "Red lentils simmered with coconut milk, ginger, and lime.", time: 35, rating: 4.9, ingredients: ["150 g red lentils, rinsed", "1 small onion, diced", "200 ml coconut milk", "400 ml vegetable stock", "1 tsp grated ginger", "1/2 tsp ground turmeric", "1 tbsp lime juice"] },
      { title: "Garden Minestrone", description: "A tomato broth with beans, small pasta, and seasonal vegetables.", time: 35, rating: 4.8, ingredients: ["100 g small pasta", "120 g cannellini beans, drained", "1 carrot, diced", "1 celery stalk, diced", "400 ml vegetable stock", "200 g canned tomatoes", "1 tbsp chopped parsley"] },
      { title: "Black Bean Lime Soup", description: "Black beans and tomatoes with cumin and a fresh lime finish.", time: 25, rating: 4.7, ingredients: ["240 g drained black beans", "200 g canned tomatoes", "1 small onion, diced", "450 ml vegetable stock", "1/2 tsp ground cumin", "1 tbsp lime juice", "2 tbsp Greek yogurt, to serve"] },
      { title: "Chicken Noodle Soup", description: "A light broth with tender vegetables, noodles, and cooked chicken.", time: 25, rating: 4.8, ingredients: ["150 g cooked chicken, shredded", "100 g egg noodles", "1 carrot, sliced", "1 celery stalk, sliced", "600 ml chicken stock", "1 tbsp chopped dill", "1 tsp lemon juice"] },
      { title: "Cauliflower Cheddar Soup", description: "A smooth cauliflower soup with sharp cheddar.", time: 35, rating: 4.7, ingredients: ["350 g cauliflower florets", "1 small potato, diced", "1 small onion, diced", "500 ml vegetable stock", "60 ml milk", "50 g cheddar, grated", "1/4 tsp mustard powder"] },
      { title: "Sweet Potato Ginger Soup", description: "Sweet potatoes and ginger blended into a silky bowl.", time: 35, rating: 4.8, ingredients: ["350 g sweet potato, cubed", "1 small onion, diced", "1 tsp grated ginger", "500 ml vegetable stock", "100 ml coconut milk", "1 tsp lime juice", "10 g pumpkin seeds"] },
      { title: "White Bean Kale Soup", description: "Cannellini beans, kale, and herbs in a savory broth.", time: 30, rating: 4.8, ingredients: ["240 g cannellini beans, drained", "80 g kale, chopped", "1 carrot, diced", "1 garlic clove, minced", "500 ml vegetable stock", "1 tsp olive oil", "1 tbsp lemon juice"] },
      { title: "Thai Coconut Mushroom Soup", description: "Mushrooms and coconut milk with lime and gentle ginger heat.", time: 25, rating: 4.7, ingredients: ["180 g mushrooms, sliced", "200 ml coconut milk", "350 ml vegetable stock", "1 tsp grated ginger", "1 tbsp lime juice", "1 tsp soy sauce", "1 green onion, sliced"] },
      { title: "Tomato Chickpea Soup", description: "Chickpeas and tomatoes with paprika and fresh parsley.", time: 25, rating: 4.6, ingredients: ["240 g drained chickpeas", "300 g canned tomatoes", "1 small onion, diced", "400 ml vegetable stock", "1/2 tsp smoked paprika", "1 tsp olive oil", "1 tbsp chopped parsley"] },
    ],
  },
  {
    category: "Lunch",
    instructions: [
      "Rinse and cook the grain in water or stock according to its package directions. Let it stand covered for 5 minutes, then fluff.",
      "Prepare the vegetables and cook or warm the listed protein with its seasonings. Whisk the dressing ingredients together.",
      "Divide the grain between bowls, arrange the toppings, and finish with the dressing just before serving.",
    ],
    tip: "Cook grains ahead and chill them quickly for an easy lunch; reheat only the portions you plan to eat warm.",
    variations: [
      { title: "Mediterranean Quinoa Chickpea Bowl", description: "Quinoa, chickpeas, crunchy vegetables, and lemon tahini.", time: 25, rating: 4.9, ingredients: ["120 g dry quinoa", "160 g drained chickpeas", "1/2 cucumber, diced", "1 tomato, diced", "1 tbsp tahini", "1 tbsp lemon juice", "1 tbsp chopped parsley"] },
      { title: "Teriyaki Tofu Brown Rice Bowl", description: "Crisp tofu and broccoli over brown rice with a quick teriyaki glaze.", time: 35, rating: 4.8, ingredients: ["120 g brown rice", "200 g firm tofu, cubed", "150 g broccoli florets", "1 tbsp soy sauce", "1 tsp honey", "1 tsp sesame oil", "1 tsp sesame seeds"] },
      { title: "Lemon Orzo Salmon Bowl", description: "Flaky cooked salmon, lemony orzo, and crisp greens.", time: 25, rating: 4.8, ingredients: ["120 g orzo", "150 g cooked salmon, flaked", "50 g baby spinach", "1 tbsp lemon juice", "1 tbsp olive oil", "1/2 cucumber, diced", "1 tbsp chopped dill"] },
      { title: "Shawarma Chickpea Couscous Bowl", description: "Spiced chickpeas and couscous with a cool yogurt sauce.", time: 20, rating: 4.7, ingredients: ["120 g couscous", "200 g drained chickpeas", "1/2 tsp ground cumin", "1/2 tsp paprika", "80 g Greek yogurt", "1 tbsp lemon juice", "1 tomato, diced"] },
      { title: "Avocado Edamame Sushi Bowl", description: "Rice, edamame, avocado, and cucumber with sesame dressing.", time: 25, rating: 4.8, ingredients: ["120 g sushi rice", "100 g shelled edamame, cooked", "1/2 avocado, sliced", "1/2 cucumber, diced", "1 tbsp rice vinegar", "1 tsp soy sauce", "1 tsp sesame seeds"] },
      { title: "Roasted Vegetable Farro Bowl", description: "Chewy farro with roasted vegetables and balsamic.", time: 35, rating: 4.7, ingredients: ["120 g farro", "1 small zucchini, diced", "1 red bell pepper, diced", "1 tbsp olive oil", "30 g feta, crumbled", "1 tsp balsamic vinegar", "1 tbsp chopped basil"] },
      { title: "Coconut Black Bean Rice Bowl", description: "Black beans and rice with lime, corn, and creamy coconut.", time: 25, rating: 4.6, ingredients: ["120 g basmati rice", "180 g drained black beans", "80 ml coconut milk", "50 g sweet corn", "1 tbsp lime juice", "1/2 avocado, sliced", "1 tbsp chopped cilantro"] },
      { title: "Harissa Lentil Bulgur Bowl", description: "Warm lentils and bulgur with a spicy yogurt drizzle.", time: 25, rating: 4.8, ingredients: ["100 g bulgur wheat", "160 g cooked green lentils", "1 tsp mild harissa", "80 g Greek yogurt", "1/2 cucumber, diced", "1 tbsp lemon juice", "1 tbsp chopped mint"] },
      { title: "Pesto Chicken Barley Bowl", description: "Cooked chicken and barley tossed with pesto and vegetables.", time: 30, rating: 4.7, ingredients: ["120 g pearl barley", "150 g cooked chicken, sliced", "1 tbsp basil pesto", "80 g cherry tomatoes, halved", "30 g baby spinach", "20 g parmesan, shaved", "1 tsp lemon juice"] },
    ],
  },
  {
    category: "Lunch",
    instructions: [
      "Cook the noodles according to the package. Drain and rinse under cold water for a chilled salad, or keep warm for a hot bowl.",
      "Whisk the sauce ingredients together, adding a spoonful of water if needed to make it pourable.",
      "Toss the noodles with the vegetables and protein listed. Finish with herbs, seeds, or lime and serve.",
    ],
    tip: "Rinse cold noodles thoroughly and drain well so the dressing clings instead of becoming watery.",
    variations: [
      { title: "Sesame Soba Edamame Bowl", description: "Buckwheat noodles, edamame, and cucumber with sesame dressing.", time: 20, rating: 4.8, ingredients: ["160 g soba noodles", "100 g cooked edamame", "1/2 cucumber, julienned", "1 tbsp soy sauce", "1 tsp sesame oil", "1 tsp rice vinegar", "1 tsp sesame seeds"] },
      { title: "Peanut Lime Rice Noodles", description: "Rice noodles coated in a creamy peanut and lime sauce.", time: 20, rating: 4.9, ingredients: ["160 g rice noodles", "1 carrot, julienned", "1 red bell pepper, sliced", "1 tbsp peanut butter", "1 tbsp lime juice", "1 tsp soy sauce", "1 tbsp chopped cilantro"] },
      { title: "Ginger Soy Chicken Noodles", description: "Cooked chicken and crisp vegetables with ginger-soy dressing.", time: 20, rating: 4.7, ingredients: ["160 g wheat noodles", "120 g cooked chicken, shredded", "1/2 cucumber, sliced", "1 tsp grated ginger", "1 tbsp soy sauce", "1 tsp honey", "1 tsp rice vinegar"] },
      { title: "Cold Sesame Cucumber Noodles", description: "Cool cucumber ribbons and sesame noodles with a little chili.", time: 18, rating: 4.6, ingredients: ["160 g wheat noodles", "1 large cucumber, ribboned", "1 tbsp tahini", "1 tsp sesame oil", "1 tbsp rice vinegar", "1 tsp soy sauce", "Pinch of chili flakes"] },
      { title: "Miso Mushroom Udon Bowl", description: "Udon and browned mushrooms tossed in a light miso broth glaze.", time: 20, rating: 4.8, ingredients: ["200 g udon noodles", "150 g mushrooms, sliced", "1 tbsp white miso", "200 ml vegetable stock", "1 tsp soy sauce", "1 green onion, sliced", "1 tsp sesame oil"] },
      { title: "Orzo Pesto Pea Salad", description: "Orzo, peas, and basil pesto with lemon and parmesan.", time: 20, rating: 4.7, ingredients: ["160 g orzo", "80 g peas", "1 tbsp basil pesto", "20 g parmesan, grated", "1 tbsp lemon juice", "50 g baby spinach", "Black pepper"] },
      { title: "Vietnamese Vermicelli Tofu Bowl", description: "Rice vermicelli, crisp tofu, herbs, and a tangy lime dressing.", time: 25, rating: 4.8, ingredients: ["160 g rice vermicelli", "180 g firm tofu, cubed", "1 carrot, grated", "1/2 cucumber, sliced", "1 tbsp lime juice", "1 tsp soy sauce", "1 tbsp chopped mint"] },
      { title: "Chili Crisp Egg Noodles", description: "Warm noodles with soft-set egg, greens, and chili crisp.", time: 15, rating: 4.7, ingredients: ["160 g wheat noodles", "2 large eggs", "50 g baby bok choy, sliced", "1 tsp chili crisp", "1 tbsp soy sauce", "1 tsp rice vinegar", "1 green onion, sliced"] },
    ],
  },
  {
    category: "Dinner",
    instructions: [
      "Bring a large pot of salted water to a boil. Cook the pasta until al dente, reserving 120 ml of pasta water before draining.",
      "While it cooks, warm the oil in a wide pan. Cook the vegetables and aromatics listed until tender, then add the sauce ingredients.",
      "Add the drained pasta and toss with the sauce. Loosen with reserved pasta water a splash at a time, then finish with cheese or herbs.",
    ],
    tip: "Finish the pasta in its sauce and use the starchy cooking water to help it cling.",
    variations: [
      { title: "Lemon Spinach Orzo", description: "Orzo with wilted spinach, lemon, and parmesan.", time: 25, rating: 4.8, ingredients: ["180 g orzo", "80 g baby spinach", "1 garlic clove, minced", "1 tbsp lemon juice", "30 g parmesan, grated", "1 tbsp olive oil", "400 ml vegetable stock"] },
      { title: "Roasted Red Pepper Penne", description: "Penne tossed in a smooth roasted pepper and tomato sauce.", time: 30, rating: 4.8, ingredients: ["180 g penne", "150 g jarred roasted red peppers, drained", "150 g canned tomatoes", "1 garlic clove, minced", "40 ml cream", "20 g parmesan", "1 tbsp olive oil"] },
      { title: "Mushroom Pea Parmesan Pasta", description: "Golden mushrooms, sweet peas, and parmesan in a light sauce.", time: 25, rating: 4.7, ingredients: ["180 g fusilli", "150 g mushrooms, sliced", "80 g peas", "1 garlic clove, minced", "40 ml cream", "25 g parmesan", "1 tbsp olive oil"] },
      { title: "Broccoli Garlic Orecchiette", description: "Orecchiette with broccoli, garlic, and a pinch of chili.", time: 25, rating: 4.8, ingredients: ["180 g orecchiette", "180 g broccoli florets", "2 garlic cloves, sliced", "1/4 tsp chili flakes", "1 tbsp olive oil", "25 g parmesan", "1 tbsp lemon juice"] },
      { title: "Sun-Dried Tomato Pesto Fusilli", description: "Pesto and sun-dried tomatoes coat every twist of fusilli.", time: 20, rating: 4.7, ingredients: ["180 g fusilli", "2 tbsp basil pesto", "50 g sun-dried tomatoes, sliced", "50 g baby spinach", "20 g pine nuts", "20 g parmesan", "1 tbsp pasta water"] },
      { title: "Butternut Squash Rigatoni", description: "Roasted squash blended into a mellow sage cream sauce.", time: 40, rating: 4.9, ingredients: ["180 g rigatoni", "250 g butternut squash, cubed", "50 ml cream", "1 tbsp olive oil", "4 fresh sage leaves", "25 g parmesan", "1/4 tsp nutmeg"] },
      { title: "Spicy Arrabbiata Linguine", description: "A bright tomato sauce with garlic and warming chili.", time: 25, rating: 4.8, ingredients: ["180 g linguine", "300 g canned tomatoes", "2 garlic cloves, minced", "1/2 tsp chili flakes", "1 tbsp olive oil", "1 tbsp chopped parsley", "20 g parmesan"] },
      { title: "Lentil Bolognese Spaghetti", description: "A hearty tomato and lentil sauce over spaghetti.", time: 35, rating: 4.9, ingredients: ["180 g spaghetti", "160 g cooked brown lentils", "250 g canned tomatoes", "1 small carrot, finely diced", "1 small onion, diced", "1 tbsp olive oil", "20 g parmesan"] },
      { title: "Caprese Tomato Basil Pasta", description: "Cherry tomatoes, mozzarella, and basil folded through pasta.", time: 25, rating: 4.8, ingredients: ["180 g penne", "150 g cherry tomatoes, halved", "80 g mozzarella pearls", "6 fresh basil leaves", "1 tbsp olive oil", "1 garlic clove, minced", "Black pepper"] },
    ],
  },
  {
    category: "Dinner",
    instructions: [
      "Heat the oven to 220°C. Toss the vegetables with half the oil and seasonings in a roasting pan.",
      "Coat the chicken with the remaining oil and seasonings. Arrange it in a single layer with the vegetables.",
      "Roast, turning the vegetables once, until the chicken reaches 74°C at the thickest part and the vegetables are tender and browned.",
      "Rest the chicken for 5 minutes, then serve with the pan juices.",
    ],
    tip: "Cut vegetables to a similar size and check the chicken with a thermometer in its thickest part.",
    variations: [
      { title: "Greek Lemon Oregano Chicken Tray", description: "Lemon, oregano, chicken, and potatoes roast together.", time: 45, rating: 4.9, ingredients: ["350 g boneless chicken thighs", "300 g baby potatoes, halved", "1 lemon, sliced", "1 tsp dried oregano", "2 garlic cloves, crushed", "1 tbsp olive oil", "100 g cherry tomatoes"] },
      { title: "Honey Mustard Chicken and Carrots", description: "Sweet carrots and tangy mustard glaze make an easy tray dinner.", time: 40, rating: 4.8, ingredients: ["350 g boneless chicken breasts", "250 g carrots, cut into batons", "1 tbsp Dijon mustard", "1 tbsp honey", "1 tbsp olive oil", "1 tsp thyme leaves", "1/2 red onion, wedged"] },
      { title: "Paprika Chicken with Chickpeas", description: "Smoky paprika chicken roasts with chickpeas and peppers.", time: 40, rating: 4.8, ingredients: ["350 g boneless chicken thighs", "160 g drained chickpeas", "1 red bell pepper, sliced", "1 tsp smoked paprika", "1/2 tsp ground cumin", "1 tbsp olive oil", "1 lemon, wedged"] },
      { title: "Rosemary Chicken and Sweet Potato", description: "Rosemary-scented chicken with tender sweet potato.", time: 45, rating: 4.7, ingredients: ["350 g boneless chicken breasts", "300 g sweet potato, cubed", "2 sprigs fresh rosemary", "2 garlic cloves, minced", "1 tbsp olive oil", "1 red onion, wedged", "Black pepper"] },
      { title: "Balsamic Chicken and Brussels Sprouts", description: "Brussels sprouts caramelize beside balsamic-glazed chicken.", time: 40, rating: 4.8, ingredients: ["350 g boneless chicken thighs", "250 g Brussels sprouts, halved", "1 tbsp balsamic vinegar", "1 tsp Dijon mustard", "1 tbsp olive oil", "1 small red onion, wedged", "1 tsp honey"] },
      { title: "Harissa Chicken and Cauliflower", description: "Mild harissa and lemon add warmth to roasted chicken.", time: 40, rating: 4.8, ingredients: ["350 g boneless chicken breasts", "250 g cauliflower florets", "1 tbsp mild harissa", "1 tbsp olive oil", "1 lemon, juiced", "100 g Greek yogurt", "1 tbsp chopped parsley"] },
      { title: "Garlic Parmesan Chicken and Broccoli", description: "Chicken and broccoli roast with garlic and a parmesan finish.", time: 40, rating: 4.7, ingredients: ["350 g boneless chicken thighs", "250 g broccoli florets", "2 garlic cloves, minced", "1 tbsp olive oil", "25 g parmesan, grated", "1/2 tsp dried oregano", "1 lemon, wedged"] },
      { title: "Cider Sage Chicken with Apples", description: "Apples, sage, and chicken make a sweet-savory autumn tray.", time: 45, rating: 4.6, ingredients: ["350 g boneless chicken breasts", "1 crisp apple, wedged", "250 g parsnips, cubed", "1 tsp chopped fresh sage", "80 ml apple cider", "1 tbsp olive oil", "1/2 red onion, wedged"] },
      { title: "Smoky Chicken Fajita Tray", description: "Peppers and onions roast with smoky chicken strips.", time: 35, rating: 4.9, ingredients: ["350 g boneless chicken breasts, sliced", "1 red bell pepper, sliced", "1 yellow bell pepper, sliced", "1 red onion, sliced", "1 tsp smoked paprika", "1/2 tsp ground cumin", "1 tbsp olive oil"] },
    ],
  },
  {
    category: "Dinner",
    instructions: [
      "Heat the oven to 200°C and line a small roasting tray. Pat the seafood dry and arrange it with the vegetables listed.",
      "Whisk the sauce or seasoning ingredients together and spoon them over the seafood.",
      "Bake until fish reaches 63°C at the thickest part and flakes easily; shrimp should be opaque and reach 63°C. Serve with the tray juices.",
    ],
    tip: "Seafood cooks quickly; begin checking near the lower end of the time range to keep it moist.",
    variations: [
      { title: "Miso Maple Salmon", description: "Salmon glazed with white miso, maple, and a little ginger.", time: 25, rating: 4.9, ingredients: ["2 salmon fillets, 150 g each", "1 tbsp white miso", "1 tbsp maple syrup", "1 tsp grated ginger", "1 tsp rice vinegar", "150 g green beans", "1 tsp sesame seeds"] },
      { title: "Pesto Cod with Cherry Tomatoes", description: "Mild cod bakes with basil pesto and bursting tomatoes.", time: 25, rating: 4.8, ingredients: ["2 cod fillets, 150 g each", "2 tbsp basil pesto", "150 g cherry tomatoes", "1 tbsp olive oil", "1 lemon, sliced", "100 g baby spinach", "Black pepper"] },
      { title: "Lemon Dill Salmon and Asparagus", description: "Salmon and asparagus roast with lemon and fresh dill.", time: 25, rating: 4.8, ingredients: ["2 salmon fillets, 150 g each", "180 g asparagus", "1 lemon, sliced", "1 tbsp olive oil", "1 tbsp chopped dill", "1 garlic clove, minced", "Black pepper"] },
      { title: "Mediterranean Baked Haddock", description: "Haddock with olives, tomatoes, capers, and oregano.", time: 25, rating: 4.7, ingredients: ["2 haddock fillets, 150 g each", "150 g canned chopped tomatoes", "25 g Kalamata olives", "1 tsp capers", "1/2 tsp dried oregano", "1 tbsp olive oil", "1 tbsp chopped parsley"] },
      { title: "Cajun Shrimp and Tomato Tray", description: "Shrimp, tomatoes, and peppers roast with mild Cajun spice.", time: 20, rating: 4.8, ingredients: ["250 g peeled shrimp", "150 g cherry tomatoes", "1 red bell pepper, sliced", "1 tsp Cajun seasoning", "1 tbsp olive oil", "1 lime, wedged", "1 tbsp chopped cilantro"] },
      { title: "Coconut Lime Salmon", description: "Salmon bakes in a light coconut-lime sauce with green beans.", time: 25, rating: 4.8, ingredients: ["2 salmon fillets, 150 g each", "100 ml coconut milk", "1 tbsp lime juice", "1 tsp grated ginger", "150 g green beans", "1 green onion, sliced", "1 tsp soy sauce"] },
      { title: "Mustard Crumb Trout", description: "Trout with a crisp mustard breadcrumb topping and green beans.", time: 25, rating: 4.7, ingredients: ["2 trout fillets, 150 g each", "30 g breadcrumbs", "1 tsp Dijon mustard", "1 tbsp olive oil", "1 lemon, zested", "150 g green beans", "1 tbsp chopped parsley"] },
      { title: "Garlic Butter Shrimp and Zucchini", description: "Shrimp and zucchini bake with garlic, butter, and lemon.", time: 20, rating: 4.8, ingredients: ["250 g peeled shrimp", "1 medium zucchini, sliced", "20 g butter, melted", "2 garlic cloves, minced", "1 tbsp lemon juice", "1 tbsp chopped parsley", "Pinch of chili flakes"] },
    ],
  },
  {
    category: "Dinner",
    instructions: [
      "Warm the oil in a heavy saucepan. Cook the onion until soft, then stir in the garlic, ginger, and spices for 30 seconds.",
      "Add the vegetables, beans or lentils, and liquid listed. Bring to a simmer and cook until everything is tender, stirring occasionally.",
      "Stir in the coconut milk, greens, or herbs near the end. Adjust salt and finish with lemon or lime before serving.",
    ],
    tip: "Let the spices bloom briefly in oil before adding liquid to bring out their aroma without scorching them.",
    variations: [
      { title: "Coconut Chickpea Spinach Curry", description: "Chickpeas and spinach simmer in a creamy tomato-coconut sauce.", time: 30, rating: 4.9, ingredients: ["240 g drained chickpeas", "80 g baby spinach", "200 ml coconut milk", "200 g canned tomatoes", "1 small onion, diced", "1 tsp curry powder", "1 tsp grated ginger"] },
      { title: "Red Lentil Tomato Dal", description: "Red lentils soften into a warmly spiced tomato dal.", time: 35, rating: 4.8, ingredients: ["160 g red lentils, rinsed", "250 g canned tomatoes", "1 small onion, diced", "500 ml vegetable stock", "1 tsp ground cumin", "1/2 tsp turmeric", "1 tbsp lemon juice"] },
      { title: "Sweet Potato Peanut Stew", description: "Sweet potato and chickpeas in a rich peanut-tomato broth.", time: 35, rating: 4.8, ingredients: ["250 g sweet potato, cubed", "160 g drained chickpeas", "1 tbsp peanut butter", "250 g canned tomatoes", "350 ml vegetable stock", "1 tsp grated ginger", "1 tbsp chopped cilantro"] },
      { title: "Thai Pumpkin Tofu Curry", description: "Pumpkin and tofu simmer with coconut milk and gentle curry paste.", time: 30, rating: 4.7, ingredients: ["200 g firm tofu, cubed", "250 g pumpkin, cubed", "200 ml coconut milk", "1 tbsp mild red curry paste", "100 ml vegetable stock", "1 red bell pepper, sliced", "1 tbsp lime juice"] },
      { title: "White Bean Rosemary Stew", description: "Cannellini beans and vegetables in a rosemary-scented broth.", time: 30, rating: 4.6, ingredients: ["240 g cannellini beans, drained", "1 carrot, diced", "1 celery stalk, diced", "400 ml vegetable stock", "1 garlic clove, minced", "1 sprig fresh rosemary", "1 tsp olive oil"] },
      { title: "Eggplant Chickpea Curry", description: "Soft eggplant and chickpeas with tomato and warm spices.", time: 35, rating: 4.8, ingredients: ["1 medium eggplant, cubed", "160 g drained chickpeas", "250 g canned tomatoes", "1 small onion, diced", "1 tsp ground cumin", "1/2 tsp garam masala", "1 tbsp olive oil"] },
      { title: "Black Bean Sweet Potato Chili", description: "Black beans and sweet potato simmer in a smoky tomato chili.", time: 35, rating: 4.9, ingredients: ["240 g drained black beans", "200 g sweet potato, cubed", "250 g canned tomatoes", "1 red bell pepper, diced", "1 tsp smoked paprika", "1/2 tsp ground cumin", "350 ml vegetable stock"] },
      { title: "Green Pea Coconut Curry", description: "Green peas and potatoes in a fragrant coconut curry sauce.", time: 30, rating: 4.7, ingredients: ["200 g green peas", "200 g baby potatoes, halved", "200 ml coconut milk", "1 small onion, diced", "1 tsp mild curry powder", "150 ml vegetable stock", "1 tbsp chopped mint"] },
      { title: "Moroccan Lentil Apricot Stew", description: "Lentils, tomatoes, and dried apricots with warming spices.", time: 35, rating: 4.8, ingredients: ["150 g brown lentils, rinsed", "30 g dried apricots, chopped", "250 g canned tomatoes", "450 ml vegetable stock", "1/2 tsp ground cumin", "1/2 tsp cinnamon", "1 tbsp lemon juice"] },
    ],
  },
  {
    category: "Dinner",
    instructions: [
      "Warm the oil in a skillet over medium heat. Cook the vegetables or beans with the spices listed until tender and lightly browned, adding a splash of water if needed.",
      "Warm the tortillas in a dry skillet until pliable. Stir the lime juice or sauce into the filling and season to taste.",
      "Fill the tortillas and add the listed fresh toppings. Serve straight away with extra lime.",
    ],
    tip: "Warm tortillas in batches and wrap them in a clean towel so they stay soft while you assemble the tacos.",
    variations: [
      { title: "Crispy Cauliflower Lime Tacos", description: "Spiced cauliflower with cool lime crema and crunchy cabbage.", time: 30, rating: 4.8, ingredients: ["6 small corn tortillas", "250 g cauliflower florets, finely chopped", "1/2 tsp smoked paprika", "1/2 tsp ground cumin", "80 g Greek yogurt", "1 tbsp lime juice", "80 g shredded red cabbage"] },
      { title: "Black Bean Corn Tacos", description: "Black beans, sweet corn, and avocado in warm corn tortillas.", time: 20, rating: 4.8, ingredients: ["6 small corn tortillas", "200 g drained black beans", "80 g sweet corn", "1/2 tsp ground cumin", "1/2 avocado, diced", "2 tbsp salsa", "1 tbsp chopped cilantro"] },
      { title: "Smoky Lentil Tacos", description: "Lentils seasoned with smoked paprika and topped with crisp slaw.", time: 20, rating: 4.7, ingredients: ["6 small corn tortillas", "200 g cooked brown lentils", "1/2 tsp smoked paprika", "1/4 tsp ground cumin", "80 g shredded cabbage", "1 tbsp lime juice", "2 tbsp Greek yogurt"] },
      { title: "Sweet Potato Poblano Tacos", description: "Sweet potato and poblano peppers with lime and cotija.", time: 25, rating: 4.8, ingredients: ["6 small flour tortillas", "250 g sweet potato, diced small", "1 poblano pepper, diced", "1/2 tsp ground cumin", "30 g cotija or feta", "1 tbsp lime juice", "1 tbsp chopped cilantro"] },
      { title: "Mushroom Walnut Tacos", description: "Chopped mushrooms and walnuts make a savory taco filling.", time: 20, rating: 4.9, ingredients: ["6 small corn tortillas", "180 g mushrooms, finely chopped", "30 g walnuts, finely chopped", "1/2 tsp smoked paprika", "1 tbsp soy sauce", "1/2 avocado, sliced", "1 green onion, sliced"] },
      { title: "Crispy Chickpea Tacos", description: "Spiced chickpeas and crunchy lettuce with a yogurt drizzle.", time: 20, rating: 4.8, ingredients: ["6 small corn tortillas", "200 g drained chickpeas", "1/2 tsp ground cumin", "1/2 tsp paprika", "80 g shredded lettuce", "60 g Greek yogurt", "1 tbsp lemon juice"] },
      { title: "Chipotle Jackfruit Tacos", description: "Shredded jackfruit simmered with smoky chipotle and tomato.", time: 25, rating: 4.7, ingredients: ["6 small corn tortillas", "200 g young jackfruit, drained and shredded", "150 g canned tomatoes", "1 tsp mild chipotle paste", "1/2 tsp ground cumin", "80 g shredded cabbage", "1 tbsp lime juice"] },
      { title: "Tofu Cabbage Tacos", description: "Crisp tofu, red cabbage, and lime-sesame dressing.", time: 25, rating: 4.8, ingredients: ["6 small flour tortillas", "200 g firm tofu, crumbled", "100 g shredded red cabbage", "1 tsp soy sauce", "1 tsp sesame oil", "1 tbsp lime juice", "1 tsp sesame seeds"] },
      { title: "Refried Pinto Bean Avocado Tacos", description: "Creamy pinto beans and avocado with fresh tomato salsa.", time: 20, rating: 4.8, ingredients: ["6 small corn tortillas", "240 g drained pinto beans", "1/2 tsp ground cumin", "1 ripe tomato, diced", "1/2 avocado, sliced", "1 tbsp lime juice", "1 tbsp chopped cilantro"] },
    ],
  },
];

let nextRecipeId = 19;

export const additionalRecipes: Recipe[] = groups.flatMap((group) =>
  group.variations.map((variation) => {
    const id = nextRecipeId++;
    const photo = additionalRecipeImages[id];
    if (!photo) {
      throw new Error(`Missing photo assignment for recipe ${id}`);
    }

    return {
      ...variation,
      id,
      category: group.category,
      servings: 2,
      image: photo.image,
      imageCredit: photo.imageCredit,
      instructions: group.instructions,
      tip: group.tip,
    };
  }),
);
