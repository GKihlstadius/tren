import type { FoodItem, Recipe } from '@/types';

export const foodDatabase: FoodItem[] = [
  // Proteins
  { id: '1', name: 'Kycklingbröst (kokt)', calories: 165, protein: 31, carbs: 0, fat: 3.6, serving_size: '100g', category: 'protein' },
  { id: '2', name: 'Nötfärs (10% fett)', calories: 176, protein: 26, carbs: 0, fat: 8, serving_size: '100g', category: 'protein' },
  { id: '3', name: 'Lax (bakad)', calories: 208, protein: 20, carbs: 0, fat: 13, serving_size: '100g', category: 'protein' },
  { id: '4', name: 'Ägg (kokta)', calories: 70, protein: 6, carbs: 0.6, fat: 5, serving_size: '1 st', category: 'protein' },
  { id: '5', name: 'Tonfisk (i vatten)', calories: 116, protein: 26, carbs: 0, fat: 1, serving_size: '100g', category: 'protein' },
  { id: '6', name: 'Kalkonbröst', calories: 135, protein: 30, carbs: 0, fat: 1, serving_size: '100g', category: 'protein' },
  { id: '7', name: 'Torsk (bakad)', calories: 82, protein: 18, carbs: 0, fat: 0.7, serving_size: '100g', category: 'protein' },
  { id: '8', name: 'Räkor (kokta)', calories: 99, protein: 24, carbs: 0.2, fat: 0.3, serving_size: '100g', category: 'protein' },
  { id: '9', name: 'Keso (1%)', calories: 80, protein: 13, carbs: 4, fat: 1, serving_size: '100g', category: 'protein' },
  { id: '10', name: 'Grekisk yoghurt (0%)', calories: 60, protein: 10, carbs: 4, fat: 0, serving_size: '100g', category: 'protein' },
  { id: '11', name: 'Tofu (fast)', calories: 144, protein: 17, carbs: 3, fat: 9, serving_size: '100g', category: 'protein' },
  { id: '12', name: 'Proteinpulver (whey)', calories: 120, protein: 24, carbs: 3, fat: 1, serving_size: '30g', category: 'protein' },
  
  // Carbs
  { id: '13', name: 'Ris (kokt)', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, serving_size: '100g', category: 'carbs' },
  { id: '14', name: 'Pasta (kokt)', calories: 131, protein: 5, carbs: 25, fat: 1.1, serving_size: '100g', category: 'carbs' },
  { id: '15', name: 'Potatis (kokt)', calories: 87, protein: 1.9, carbs: 20, fat: 0.1, serving_size: '100g', category: 'carbs' },
  { id: '16', name: 'Havregryn', calories: 374, protein: 13, carbs: 66, fat: 7, serving_size: '100g', category: 'carbs' },
  { id: '17', name: 'Quinoa (kokt)', calories: 120, protein: 4.4, carbs: 21, fat: 1.9, serving_size: '100g', category: 'carbs' },
  { id: '18', name: 'Sötpotatis (bakad)', calories: 90, protein: 2, carbs: 21, fat: 0.1, serving_size: '100g', category: 'carbs' },
  { id: '19', name: 'Bröd (fullkorn)', calories: 247, protein: 9, carbs: 45, fat: 3, serving_size: '100g', category: 'carbs' },
  { id: '20', name: 'Banan', calories: 89, protein: 1.1, carbs: 23, fat: 0.3, serving_size: '100g', category: 'carbs' },
  
  // Fats
  { id: '21', name: 'Avokado', calories: 160, protein: 2, carbs: 8.5, fat: 15, serving_size: '100g', category: 'fats' },
  { id: '22', name: 'Mandel', calories: 579, protein: 21, carbs: 22, fat: 50, serving_size: '100g', category: 'fats' },
  { id: '23', name: 'Valnötter', calories: 654, protein: 15, carbs: 14, fat: 65, serving_size: '100g', category: 'fats' },
  { id: '24', name: 'Olivolja', calories: 884, protein: 0, carbs: 0, fat: 100, serving_size: '100ml', category: 'fats' },
  { id: '25', name: 'Jordnötssmör', calories: 588, protein: 25, carbs: 20, fat: 50, serving_size: '100g', category: 'fats' },
  { id: '26', name: 'Chiafrön', calories: 486, protein: 17, carbs: 42, fat: 31, serving_size: '100g', category: 'fats' },
  
  // Vegetables
  { id: '27', name: 'Broccoli (kokt)', calories: 35, protein: 2.4, carbs: 7, fat: 0.4, serving_size: '100g', category: 'vegetables' },
  { id: '28', name: 'Spenat (färsk)', calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, serving_size: '100g', category: 'vegetables' },
  { id: '29', name: 'Morötter (kokta)', calories: 35, protein: 0.8, carbs: 8, fat: 0.2, serving_size: '100g', category: 'vegetables' },
  { id: '30', name: 'Paprika (rå)', calories: 31, protein: 1, carbs: 6, fat: 0.3, serving_size: '100g', category: 'vegetables' },
  { id: '31', name: 'Tomat (rå)', calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, serving_size: '100g', category: 'vegetables' },
  { id: '32', name: 'Gurka (rå)', calories: 15, protein: 0.7, carbs: 3.6, fat: 0.1, serving_size: '100g', category: 'vegetables' },
  { id: '33', name: 'Sallad (rå)', calories: 15, protein: 1.4, carbs: 2.9, fat: 0.2, serving_size: '100g', category: 'vegetables' },
  { id: '34', name: 'Ärtor (kokta)', calories: 84, protein: 5.4, carbs: 14, fat: 0.2, serving_size: '100g', category: 'vegetables' },
  { id: '35', name: 'Majs (kokt)', calories: 86, protein: 3.2, carbs: 19, fat: 1.2, serving_size: '100g', category: 'vegetables' },
  
  // Fruits
  { id: '36', name: 'Äpple', calories: 52, protein: 0.3, carbs: 14, fat: 0.2, serving_size: '100g', category: 'fruits' },
  { id: '37', name: 'Blåbär', calories: 57, protein: 0.7, carbs: 14, fat: 0.3, serving_size: '100g', category: 'fruits' },
  { id: '38', name: 'Jordgubbar', calories: 32, protein: 0.7, carbs: 7.7, fat: 0.3, serving_size: '100g', category: 'fruits' },
  { id: '39', name: 'Hallon', calories: 52, protein: 1.2, carbs: 12, fat: 0.7, serving_size: '100g', category: 'fruits' },
  { id: '40', name: 'Apelsin', calories: 47, protein: 0.9, carbs: 12, fat: 0.1, serving_size: '100g', category: 'fruits' },
  { id: '41', name: 'Vattenmelon', calories: 30, protein: 0.6, carbs: 8, fat: 0.2, serving_size: '100g', category: 'fruits' },
  
  // Dairy
  { id: '42', name: 'Mjölk (1.5%)', calories: 46, protein: 3.4, carbs: 4.9, fat: 1.5, serving_size: '100ml', category: 'dairy' },
  { id: '43', name: 'Ost (30%)', calories: 400, protein: 23, carbs: 1, fat: 33, serving_size: '100g', category: 'dairy' },
  { id: '44', name: 'Mozzarella', calories: 280, protein: 28, carbs: 3, fat: 17, serving_size: '100g', category: 'dairy' },
  { id: '45', name: 'Fetaost', calories: 264, protein: 14, carbs: 4, fat: 21, serving_size: '100g', category: 'dairy' },
  
  // Beverages
  { id: '46', name: 'Kaffe (svart)', calories: 2, protein: 0.3, carbs: 0, fat: 0, serving_size: '100ml', category: 'beverages' },
  { id: '47', name: 'Te (osötad)', calories: 1, protein: 0, carbs: 0.2, fat: 0, serving_size: '100ml', category: 'beverages' },
  { id: '48', name: 'Coca-Cola', calories: 42, protein: 0, carbs: 10.6, fat: 0, serving_size: '100ml', category: 'beverages' },
  { id: '49', name: 'Apelsinjuice', calories: 45, protein: 0.7, carbs: 10, fat: 0.2, serving_size: '100ml', category: 'beverages' }
];

export const recipes: Recipe[] = [
  {
    id: '1',
    name: 'Protein-Packed Chicken Bowl',
    description: 'En näringsrik bowl med kyckling, quinoa och grönsaker. Perfekt efter träning!',
    prep_time: 15,
    cook_time: 20,
    servings: 2,
    calories_per_serving: 450,
    protein_per_serving: 42,
    carbs_per_serving: 38,
    fat_per_serving: 14,
    ingredients: [
      { name: 'Kycklingbröst', amount: '200g' },
      { name: 'Quinoa (kokt)', amount: '150g' },
      { name: 'Broccoli', amount: '100g' },
      { name: 'Paprika', amount: '1 st' },
      { name: 'Avokado', amount: '1/2 st' },
      { name: 'Olivolja', amount: '1 msk' },
      { name: 'Citron', amount: '1/2 st' },
      { name: 'Salt & peppar', amount: 'efter smak' }
    ],
    instructions: [
      'Tillaga quinoa enligt förpackningen.',
      'Stek kycklingen i olivolja tills den är genomstekt.',
      'Ånga broccolin i 5-7 minuter.',
      'Skär paprika och avokado i bitar.',
      'Blanda allt i en bowl och pressa citron över.',
      'Krydda med salt och peppar.'
    ],
    tags: ['high-protein', 'post-workout', 'healthy']
  },
  {
    id: '2',
    name: 'Salmon & Sweet Potato',
    description: 'Lax med sötpotatis - en klassisk kombination rik på omega-3 och komplexa kolhydrater.',
    prep_time: 10,
    cook_time: 25,
    servings: 2,
    calories_per_serving: 520,
    protein_per_serving: 35,
    carbs_per_serving: 45,
    fat_per_serving: 22,
    ingredients: [
      { name: 'Laxfilé', amount: '200g' },
      { name: 'Sötpotatis', amount: '300g' },
      { name: 'Sparris', amount: '100g' },
      { name: 'Olivolja', amount: '1 msk' },
      { name: 'Citron', amount: '1/2 st' },
      { name: 'Dill', amount: '1 msk' },
      { name: 'Salt & peppar', amount: 'efter smak' }
    ],
    instructions: [
      'Sätt ugnen på 200°C.',
      'Skär sötpotatisen i klyftor och rosta i ugnen i 20 minuter.',
      'Krydda laxen med salt, peppar och dill.',
      'Stek laxen i olivolja i 4-5 minuter per sida.',
      'Ånga sparrisen i 3-4 minuter.',
      'Servera med en citronklyfta.'
    ],
    tags: ['omega-3', 'healthy-fats', 'dinner']
  },
  {
    id: '3',
    name: 'Overnight Oats with Protein',
    description: 'Enkel och näringsrik frukost som förbereds kvällen innan.',
    prep_time: 5,
    cook_time: 0,
    servings: 1,
    calories_per_serving: 380,
    protein_per_serving: 28,
    carbs_per_serving: 52,
    fat_per_serving: 8,
    ingredients: [
      { name: 'Havregryn', amount: '50g' },
      { name: 'Proteinpulver', amount: '1 skopa' },
      { name: 'Mjölk', amount: '150ml' },
      { name: 'Banan', amount: '1/2 st' },
      { name: 'Blåbär', amount: '50g' },
      { name: 'Chiafrön', amount: '1 tsk' }
    ],
    instructions: [
      'Blanda havregryn, proteinpulver och mjölk i en burk.',
      'Rör om väl och tillsätt chiafrön.',
      'Ställ i kylen över natten.',
      'Toppa med skivad banan och blåbär innan servering.'
    ],
    tags: ['breakfast', 'meal-prep', 'high-protein']
  },
  {
    id: '4',
    name: 'Beef Stir-Fry',
    description: 'Snabb och smakrik wok med nötfärs och grönsaker.',
    prep_time: 10,
    cook_time: 15,
    servings: 2,
    calories_per_serving: 420,
    protein_per_serving: 38,
    carbs_per_serving: 18,
    fat_per_serving: 22,
    ingredients: [
      { name: 'Nötfärs (10%)', amount: '250g' },
      { name: 'Paprika', amount: '2 st' },
      { name: 'Broccoli', amount: '150g' },
      { name: 'Morötter', amount: '2 st' },
      { name: 'Vitlök', amount: '2 klyftor' },
      { name: 'Ingefära', amount: '1 tsk' },
      { name: 'Sojasås', amount: '2 msk' },
      { name: 'Olivolja', amount: '1 msk' }
    ],
    instructions: [
      'Skär grönsakerna i bitar.',
      'Hetta upp olivolja i en wok.',
      'Stek nötfärsen tills den är genomstekt.',
      'Tillsätt vitlök och ingefära, fräs i 1 minut.',
      'Lägg i grönsakerna och woka i 5-7 minuter.',
      'Tillsätt sojasås och rör om.',
      'Servera varmt.'
    ],
    tags: ['quick', 'dinner', 'low-carb']
  },
  {
    id: '5',
    name: 'Greek Yogurt Parfait',
    description: 'En proteinrik dessert eller mellanmål med grekisk yoghurt och bär.',
    prep_time: 5,
    cook_time: 0,
    servings: 1,
    calories_per_serving: 280,
    protein_per_serving: 22,
    carbs_per_serving: 32,
    fat_per_serving: 6,
    ingredients: [
      { name: 'Grekisk yoghurt (0%)', amount: '200g' },
      { name: 'Hallon', amount: '50g' },
      { name: 'Blåbär', amount: '50g' },
      { name: 'Valnötter', amount: '10g' },
      { name: 'Honung', amount: '1 tsk' }
    ],
    instructions: [
      'Lägg yoghurten i en skål eller glas.',
      'Toppa med hallon och blåbär.',
      'Strö över hackade valnötter.',
      'Drizzla honung över toppen.',
      'Servera omedelbart.'
    ],
    tags: ['snack', 'dessert', 'quick']
  },
  {
    id: '6',
    name: 'Tuna Pasta Salad',
    description: 'En svalkande pastasallad med tonfisk - perfekt för sommaren.',
    prep_time: 15,
    cook_time: 10,
    servings: 2,
    calories_per_serving: 380,
    protein_per_serving: 28,
    carbs_per_serving: 48,
    fat_per_serving: 8,
    ingredients: [
      { name: 'Pasta (kokt)', amount: '150g' },
      { name: 'Tonfisk (i vatten)', amount: '150g' },
      { name: 'Tomater', amount: '100g' },
      { name: 'Gurka', amount: '100g' },
      { name: 'Rödlök', amount: '1/2 st' },
      { name: 'Olivolja', amount: '1 msk' },
      { name: 'Citron', amount: '1/2 st' },
      { name: 'Salt & peppar', amount: 'efter smak' }
    ],
    instructions: [
      'Koka pastan enligt förpackningen och låt svalna.',
      'Skär tomater, gurka och rödlök i bitar.',
      'Blanda pasta, grönsaker och tonfisk i en skål.',
      'Tillsätt olivolja och citronjuice.',
      'Krydda med salt och peppar.',
      'Blanda väl och servera sval.'
    ],
    tags: ['lunch', 'summer', 'meal-prep']
  }
];

export const searchFoods = (query: string): FoodItem[] => {
  const lowercaseQuery = query.toLowerCase();
  return foodDatabase.filter(food => 
    food.name.toLowerCase().includes(lowercaseQuery)
  );
};

export const getFoodsByCategory = (category: string): FoodItem[] => {
  return foodDatabase.filter(food => food.category === category);
};

export const getRecipesByTag = (tag: string): Recipe[] => {
  return recipes.filter(recipe => recipe.tags.includes(tag));
};
