export const MOCK_SUGGESTIONS = {
  breakfast: {
    hero: {
      title: "Melissa's Skillet Scramble",
      description: "Red and gold potatoes, green and red peppers, three eggs, a big handful of spinach. Your signature.",
      emoji: '🥚',
      estimated_cook_time: 15,
      match_type: 'full',
      missing_ingredients: [],
      ingredients_needed: [
        { name: 'red potato', status: 'have' },
        { name: 'gold potato', status: 'have' },
        { name: 'eggs', status: 'have' },
        { name: 'spinach', status: 'low' },
        { name: 'peppers', status: 'have' },
      ],
    },
    alts: [
      { title: 'Overnight Oats with Frozen Peaches', emoji: '🥣', estimated_cook_time: 5, match_type: 'full', missing_ingredients: [] },
      { title: 'Soft Boiled Eggs + Broccolini Bowl', emoji: '🍳', estimated_cook_time: 20, match_type: 'full', missing_ingredients: [] },
      { title: 'Overnight Oats with Strawberries', emoji: '🫐', estimated_cook_time: 5, match_type: 'full', missing_ingredients: [] },
    ],
  },
  lunch: {
    hero: {
      title: "Marinated Za'atar Bean Salad",
      description: "White beans, chickpeas, Castelvetrano olives, artichoke hearts, red onion, za'atar, olive oil.",
      emoji: '🫘',
      estimated_cook_time: 10,
      match_type: 'full',
      missing_ingredients: [],
      ingredients_needed: [
        { name: 'white beans', status: 'have' },
        { name: 'chickpeas', status: 'have' },
        { name: "za'atar", status: 'have' },
        { name: 'olives', status: 'have' },
        { name: 'artichokes', status: 'have' },
      ],
    },
    alts: [
      { title: 'Tuna Salad Situation', emoji: '🐟', estimated_cook_time: 10, match_type: 'full', missing_ingredients: [] },
      { title: 'Chickpea, Feta & Avocado', emoji: '🥑', estimated_cook_time: 10, match_type: 'partial', missing_ingredients: ['avocado'] },
      { title: 'Asian Noodle Salad', emoji: '🥗', estimated_cook_time: 15, match_type: 'full', missing_ingredients: [] },
    ],
  },
  dinner: {
    hero: {
      title: 'Shell Pasta with Peas & Ricotta',
      description: 'Conchiglie, frozen peas, whole milk ricotta, fresh mint, a generous pour of good olive oil.',
      emoji: '🍝',
      estimated_cook_time: 25,
      match_type: 'full',
      missing_ingredients: [],
      ingredients_needed: [
        { name: 'shell pasta', status: 'have' },
        { name: 'frozen peas', status: 'have' },
        { name: 'ricotta', status: 'have' },
        { name: 'mint', status: 'have' },
        { name: 'olive oil', status: 'low' },
      ],
    },
    alts: [
      { title: 'Moroccan Lentil Meatballs', emoji: '🧆', estimated_cook_time: 40, match_type: 'partial', missing_ingredients: ['couscous'] },
      { title: 'Mongolian Beef + Cabbage', emoji: '🥩', estimated_cook_time: 25, match_type: 'full', missing_ingredients: [] },
      { title: 'Lemon Pepper Chicken Bowl', emoji: '🍗', estimated_cook_time: 35, match_type: 'partial', missing_ingredients: ['chicken'] },
    ],
  },
  snack: {
    hero: {
      title: 'Hummus + Crudités',
      description: "Good hummus, whatever raw veg is around. Carrots, cucumber, radish. Done in two minutes.",
      emoji: '🫙',
      estimated_cook_time: 2,
      match_type: 'full',
      missing_ingredients: [],
      ingredients_needed: [
        { name: 'hummus', status: 'have' },
        { name: 'carrots', status: 'have' },
        { name: 'cucumber', status: 'have' },
      ],
    },
    alts: [
      { title: 'Almonds + Dark Chocolate', emoji: '🥜', estimated_cook_time: 0, match_type: 'full', missing_ingredients: [] },
      { title: 'Sardines on Crackers', emoji: '🐟', estimated_cook_time: 5, match_type: 'full', missing_ingredients: [] },
    ],
  },
};
