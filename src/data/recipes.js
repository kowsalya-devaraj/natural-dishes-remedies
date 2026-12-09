// Sample data: check every recipe and safety note before publishing.
export const recipes = [
  {
    id: 1, name: "Ragi Porridge", emoji: "🥣", category: "Breakfast", time: 20, difficulty: "Easy",
    description: "A warm porridge made with finger millet flour.",
    ingredients: ["3 tbsp ragi flour", "2 cups water", "1/2 cup buttermilk", "A pinch of salt"],
    steps: ["Mix the flour with 1/2 cup water until smooth.", "Boil the remaining water and stir in the mixture.", "Cook on low heat, stirring, until thick and glossy.", "Cool slightly, then add buttermilk and salt."],
    safety: "Contains dairy (buttermilk).",
  },
  {
    id: 2, name: "Lemon Ginger Drink", emoji: "🍋", category: "Drinks", time: 10, difficulty: "Easy",
    description: "A fragrant warm drink with lemon and ginger.",
    ingredients: ["1 cup water", "1 tsp grated ginger", "1 tbsp lemon juice", "1 tsp honey (optional)"],
    steps: ["Boil the water with ginger for 5 minutes.", "Strain and let it cool until warm.", "Stir in lemon juice and honey."],
    safety: "Do not give honey to babies under 1 year. Ask a doctor about ginger if you are pregnant or take blood thinners.",
  },
  {
    id: 3, name: "Pepper Rasam", emoji: "🍲", category: "Soups", time: 25, difficulty: "Medium",
    description: "A peppery South Indian soup with tamarind and tomato.",
    ingredients: ["1 tomato", "Small piece of tamarind", "1 tsp black pepper", "1 tsp cumin", "3 garlic cloves", "3 cups water", "Salt", "1 tsp oil", "1/2 tsp mustard seeds", "Curry leaves"],
    steps: ["Soak the tamarind and squeeze out its juice.", "Crush pepper, cumin and garlic.", "Simmer tomato, tamarind juice, water, salt and the crushed spices.", "Heat oil, splutter mustard seeds and curry leaves, and add to the rasam."],
    safety: "Contains mustard. Spicy and sour foods may bother some stomachs.",
  },
  {
    id: 4, name: "Sprouted Green Gram Salad", emoji: "🥗", category: "Salads", time: 15, difficulty: "Easy",
    description: "A crunchy salad with sprouts, cucumber and carrot.",
    ingredients: ["1 cup sprouted green gram", "1/2 cucumber", "1 carrot", "1 tbsp lemon juice", "Salt"],
    steps: ["Rinse the sprouts well.", "Steam them thoroughly and let them cool.", "Chop the cucumber and grate the carrot.", "Toss everything with lemon juice and salt."],
    safety: "Raw sprouts can carry harmful bacteria, so cook them well. Avoid if allergic to legumes.",
  },
];
