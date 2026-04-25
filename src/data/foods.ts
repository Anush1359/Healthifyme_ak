export interface Food {
  id: string;
  name: string;
  category: string;
  servingSize: number;
  servingUnit: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
}

export const FOOD_DATABASE: Food[] = [
  // Indian Foods (~25)
  { id: 'dal-tadka', name: 'Dal Tadka', category: 'Indian', servingSize: 1, servingUnit: 'cup', calories: 154, protein: 9, carbs: 24, fats: 4, fiber: 8 },
  { id: 'roti', name: 'Roti (Whole Wheat)', category: 'Indian', servingSize: 1, servingUnit: 'piece', calories: 106, protein: 3, carbs: 18, fats: 3, fiber: 2 },
  { id: 'steamed-rice', name: 'Steamed Rice', category: 'Indian', servingSize: 1, servingUnit: 'cup', calories: 205, protein: 4, carbs: 45, fats: 0.5, fiber: 1 },
  { id: 'paneer-tikka', name: 'Paneer Tikka', category: 'Indian', servingSize: 4, servingUnit: 'pieces', calories: 280, protein: 18, carbs: 7, fats: 20, fiber: 1 },
  { id: 'chicken-curry', name: 'Chicken Curry', category: 'Indian', servingSize: 1, servingUnit: 'cup', calories: 290, protein: 28, carbs: 8, fats: 16, fiber: 2 },
  { id: 'dosa', name: 'Dosa (Plain)', category: 'Indian', servingSize: 1, servingUnit: 'medium', calories: 120, protein: 2, carbs: 24, fats: 2, fiber: 0.5 },
  { id: 'idli', name: 'Idli', category: 'Indian', servingSize: 1, servingUnit: 'piece', calories: 58, protein: 2, carbs: 12, fats: 0.5, fiber: 0.5 },
  { id: 'sambar', name: 'Sambar', category: 'Indian', servingSize: 1, servingUnit: 'cup', calories: 110, protein: 5, carbs: 18, fats: 2.5, fiber: 4 },
  { id: 'veg-biryani', name: 'Veg Biryani', category: 'Indian', servingSize: 1, servingUnit: 'cup', calories: 230, protein: 6, carbs: 38, fats: 6, fiber: 3 },
  { id: 'chicken-biryani', name: 'Chicken Biryani', category: 'Indian', servingSize: 1, servingUnit: 'cup', calories: 340, protein: 18, carbs: 40, fats: 12, fiber: 2 },
  { id: 'aloo-paratha', name: 'Aloo Paratha', category: 'Indian', servingSize: 1, servingUnit: 'medium', calories: 280, protein: 6, carbs: 42, fats: 10, fiber: 4 },
  { id: 'chole', name: 'Chole', category: 'Indian', servingSize: 1, servingUnit: 'cup', calories: 240, protein: 10, carbs: 35, fats: 7, fiber: 12 },
  { id: 'rajma', name: 'Rajma', category: 'Indian', servingSize: 1, servingUnit: 'cup', calories: 210, protein: 12, carbs: 30, fats: 5, fiber: 11 },
  { id: 'palak-paneer', name: 'Palak Paneer', category: 'Indian', servingSize: 1, servingUnit: 'cup', calories: 220, protein: 10, carbs: 8, fats: 17, fiber: 3 },
  { id: 'poha', name: 'Poha', category: 'Indian', servingSize: 1, servingUnit: 'cup', calories: 180, protein: 4, carbs: 35, fats: 2, fiber: 1 },
  { id: 'upma', name: 'Upma', category: 'Indian', servingSize: 1, servingUnit: 'cup', calories: 190, protein: 5, carbs: 32, fats: 4, fiber: 2 },
  { id: 'khichdi', name: 'Khichdi', category: 'Indian', servingSize: 1, servingUnit: 'cup', calories: 170, protein: 6, carbs: 30, fats: 3, fiber: 3 },
  { id: 'raita', name: 'Veg Raita', category: 'Indian', servingSize: 0.5, servingUnit: 'cup', calories: 60, protein: 3, carbs: 5, fats: 3, fiber: 0.5 },
  { id: 'lassi', name: 'Lassi (Sweet)', category: 'Indian', servingSize: 1, servingUnit: 'glass', calories: 210, protein: 5, carbs: 35, fats: 6, fiber: 0 },
  { id: 'buttermilk', name: 'Buttermilk', category: 'Indian', servingSize: 1, servingUnit: 'glass', calories: 45, protein: 3, carbs: 4, fats: 1, fiber: 0 },
  { id: 'bhindi-masala', name: 'Bhindi Masala', category: 'Indian', servingSize: 1, servingUnit: 'cup', calories: 140, protein: 3, carbs: 12, fats: 9, fiber: 4 },
  { id: 'chana-masala', name: 'Chana Masala', category: 'Indian', servingSize: 1, servingUnit: 'cup', calories: 230, protein: 8, carbs: 32, fats: 8, fiber: 9 },
  { id: 'dhokla', name: 'Dhokla', category: 'Indian', servingSize: 2, servingUnit: 'pieces', calories: 160, protein: 6, carbs: 24, fats: 4, fiber: 2 },
  { id: 'vada', name: 'Vada', category: 'Indian', servingSize: 1, servingUnit: 'piece', calories: 110, protein: 2, carbs: 12, fats: 6, fiber: 1 },
  { id: 'misal-pav', name: 'Misal Pav', category: 'Indian', servingSize: 1, servingUnit: 'plate', calories: 450, protein: 12, carbs: 55, fats: 20, fiber: 8 },

  // Proteins
  { id: 'chicken-breast', name: 'Chicken Breast (Grilled)', category: 'Protein', servingSize: 100, servingUnit: 'g', calories: 165, protein: 31, carbs: 0, fats: 3.6, fiber: 0 },
  { id: 'egg-large', name: 'Boiled Egg', category: 'Protein', servingSize: 1, servingUnit: 'large', calories: 78, protein: 6, carbs: 0.6, fats: 5, fiber: 0 },
  { id: 'scrambled-eggs', name: 'Scrambled Eggs', category: 'Protein', servingSize: 2, servingUnit: 'eggs', calories: 180, protein: 12, carbs: 2, fats: 14, fiber: 0 },
  { id: 'salmon', name: 'Salmon (Grilled)', category: 'Protein', servingSize: 100, servingUnit: 'g', calories: 208, protein: 20, carbs: 0, fats: 13, fiber: 0 },
  { id: 'paneer-raw', name: 'Paneer (Raw)', category: 'Protein', servingSize: 100, servingUnit: 'g', calories: 265, protein: 18, carbs: 1, fats: 20, fiber: 0 },
  { id: 'greek-yogurt', name: 'Greek Yogurt (Plain)', category: 'Protein', servingSize: 170, servingUnit: 'g', calories: 100, protein: 18, carbs: 6, fats: 0.7, fiber: 0 },
  { id: 'tofu-firm', name: 'Tofu (Firm)', category: 'Protein', servingSize: 100, servingUnit: 'g', calories: 83, protein: 10, carbs: 1.5, fats: 5, fiber: 1 },
  { id: 'whey-protein', name: 'Whey Protein', category: 'Protein', servingSize: 1, servingUnit: 'scoop', calories: 120, protein: 24, carbs: 3, fats: 1.5, fiber: 0 },
  { id: 'lentils-boiled', name: 'Lentils (Boiled)', category: 'Protein', servingSize: 1, servingUnit: 'cup', calories: 230, protein: 18, carbs: 40, fats: 0.8, fiber: 16 },
  { id: 'peanut-butter-2', name: 'Peanut Butter', category: 'Protein', servingSize: 1, servingUnit: 'tbsp', calories: 95, protein: 4, carbs: 3, fats: 8, fiber: 1 },

  // Grains
  { id: 'oats-raw', name: 'Oats (Raw)', category: 'Grains', servingSize: 0.5, servingUnit: 'cup', calories: 150, protein: 5, carbs: 27, fats: 3, fiber: 4 },
  { id: 'brown-rice-cooked', name: 'Brown Rice (Cooked)', category: 'Grains', servingSize: 1, servingUnit: 'cup', calories: 216, protein: 5, carbs: 45, fats: 1.8, fiber: 3.5 },
  { id: 'quinoa-cooked', name: 'Quinoa (Cooked)', category: 'Grains', servingSize: 1, servingUnit: 'cup', calories: 222, protein: 8, carbs: 39, fats: 3.6, fiber: 5 },
  { id: 'whole-wheat-bread', name: 'Whole Wheat Bread', category: 'Grains', servingSize: 1, servingUnit: 'slice', calories: 69, protein: 3.6, carbs: 12, fats: 0.9, fiber: 1.9 },
  { id: 'muesli', name: 'Muesli', category: 'Grains', servingSize: 0.5, servingUnit: 'cup', calories: 145, protein: 4, carbs: 26, fats: 2.5, fiber: 3.5 },
  { id: 'cornflakes', name: 'Cornflakes', category: 'Grains', servingSize: 1, servingUnit: 'cup', calories: 110, protein: 2, carbs: 24, fats: 0.1, fiber: 1 },

  // Fruits
  { id: 'banana', name: 'Banana', category: 'Fruits', servingSize: 1, servingUnit: 'medium', calories: 105, protein: 1.3, carbs: 27, fats: 0.4, fiber: 3.1 },
  { id: 'apple', name: 'Apple', category: 'Fruits', servingSize: 1, servingUnit: 'medium', calories: 95, protein: 0.5, carbs: 25, fats: 0.3, fiber: 4.5 },
  { id: 'mango', name: 'Mango', category: 'Fruits', servingSize: 1, servingUnit: 'cup slices', calories: 99, protein: 1.4, carbs: 25, fats: 0.6, fiber: 2.6 },
  { id: 'orange', name: 'Orange', category: 'Fruits', servingSize: 1, servingUnit: 'medium', calories: 62, protein: 1.2, carbs: 15, fats: 0.2, fiber: 3.1 },
  { id: 'papaya', name: 'Papaya', category: 'Fruits', servingSize: 1, servingUnit: 'cup', calories: 60, protein: 0.6, carbs: 15, fats: 0.4, fiber: 2.5 },
  { id: 'watermelon', name: 'Watermelon', category: 'Fruits', servingSize: 1, servingUnit: 'cup', calories: 46, protein: 0.9, carbs: 12, fats: 0.2, fiber: 0.6 },
  { id: 'grapes', name: 'Grapes', category: 'Fruits', servingSize: 1, servingUnit: 'cup', calories: 104, protein: 1.1, carbs: 27, fats: 0.2, fiber: 1.4 },
  { id: 'guava', name: 'Guava', category: 'Fruits', servingSize: 1, servingUnit: 'medium', calories: 37, protein: 1.4, carbs: 8, fats: 0.5, fiber: 3 },

  // Vegetables
  { id: 'broccoli', name: 'Broccoli', category: 'Vegetables', servingSize: 1, servingUnit: 'cup', calories: 31, protein: 2.5, carbs: 6, fats: 0.3, fiber: 2.4 },
  { id: 'sweet-potato', name: 'Sweet Potato (Baked)', category: 'Vegetables', servingSize: 1, servingUnit: 'medium', calories: 103, protein: 2, carbs: 24, fats: 0.2, fiber: 3.8 },
  { id: 'spinach-cooked', name: 'Spinach (Cooked)', category: 'Vegetables', servingSize: 0.5, servingUnit: 'cup', calories: 21, protein: 2.7, carbs: 3.4, fats: 0.2, fiber: 2.2 },
  { id: 'cucumber', name: 'Cucumber', category: 'Vegetables', servingSize: 1, servingUnit: 'cup sliced', calories: 16, protein: 0.7, carbs: 3.7, fats: 0.1, fiber: 0.5 },
  { id: 'tomato', name: 'Tomato', category: 'Vegetables', servingSize: 1, servingUnit: 'medium', calories: 22, protein: 1.1, carbs: 4.8, fats: 0.2, fiber: 1.5 },
  { id: 'carrot', name: 'Carrot', category: 'Vegetables', servingSize: 1, servingUnit: 'medium', calories: 25, protein: 0.6, carbs: 6, fats: 0.1, fiber: 1.7 },
  { id: 'cauliflower', name: 'Cauliflower', category: 'Vegetables', servingSize: 1, servingUnit: 'cup', calories: 25, protein: 2, carbs: 5, fats: 0.3, fiber: 2 },

  // Beverages
  { id: 'water-glass', name: 'Water', category: 'Beverages', servingSize: 250, servingUnit: 'ml', calories: 0, protein: 0, carbs: 0, fats: 0, fiber: 0 },
  { id: 'green-tea', name: 'Green Tea', category: 'Beverages', servingSize: 1, servingUnit: 'cup', calories: 2, protein: 0, carbs: 0, fats: 0, fiber: 0 },
  { id: 'black-coffee', name: 'Black Coffee', category: 'Beverages', servingSize: 1, servingUnit: 'cup', calories: 2, protein: 0, carbs: 0, fats: 0, fiber: 0 },
  { id: 'milk-full-fat', name: 'Milk (Full Fat)', category: 'Beverages', servingSize: 1, servingUnit: 'cup', calories: 150, protein: 8, carbs: 12, fats: 8, fiber: 0 },
  { id: 'orange-juice', name: 'Orange Juice', category: 'Beverages', servingSize: 1, servingUnit: 'cup', calories: 110, protein: 2, carbs: 26, fats: 0.2, fiber: 0.5 },
  { id: 'coconut-water', name: 'Coconut Water', category: 'Beverages', servingSize: 1, servingUnit: 'cup', calories: 45, protein: 2, carbs: 9, fats: 0.5, fiber: 2.6 },
  { id: 'tea-with-milk', name: 'Tea with Milk & Sugar', category: 'Beverages', servingSize: 1, servingUnit: 'cup', calories: 90, protein: 3, carbs: 15, fats: 3, fiber: 0 },

  // Snacks
  { id: 'makhana-roasted', name: 'Makhana (Roasted)', category: 'Snacks', servingSize: 1, servingUnit: 'cup', calories: 100, protein: 3, carbs: 20, fats: 1, fiber: 2 },
  { id: 'almonds', name: 'Almonds', category: 'Snacks', servingSize: 10, servingUnit: 'pieces', calories: 70, protein: 2.5, carbs: 2.5, fats: 6, fiber: 1.5 },
  { id: 'walnuts', name: 'Walnuts', category: 'Snacks', servingSize: 4, servingUnit: 'pieces', calories: 105, protein: 2.5, carbs: 2, fats: 10, fiber: 1 },
  { id: 'granola-bar', name: 'Granola Bar', category: 'Snacks', servingSize: 1, servingUnit: 'bar', calories: 150, protein: 3, carbs: 20, fats: 7, fiber: 2 },
  { id: 'dark-chocolate', name: 'Dark Chocolate (70%)', category: 'Snacks', servingSize: 20, servingUnit: 'g', calories: 110, protein: 1.5, carbs: 9, fats: 8, fiber: 2 },
  { id: 'popcorn-air-popped', name: 'Popcorn (Air Popped)', category: 'Snacks', servingSize: 1, servingUnit: 'cup', calories: 31, protein: 1, carbs: 6, fats: 0.4, fiber: 1 },
  { id: 'dates', name: 'Dates', category: 'Snacks', servingSize: 2, servingUnit: 'pieces', calories: 130, protein: 1, carbs: 36, fats: 0.1, fiber: 3 },
  { id: 'roasted-chana', name: 'Roasted Chana', category: 'Snacks', servingSize: 1, servingUnit: 'handful', calories: 100, protein: 5, carbs: 15, fats: 1.5, fiber: 4 }
];
