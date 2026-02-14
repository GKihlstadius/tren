// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  created_at?: string;
}

export interface UserProfile {
  id: string;
  user_id: string;
  name: string;
  age: number;
  weight: number;
  height: number;
  gender: 'male' | 'female';
  activity_level: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  goal: 'lose' | 'maintain' | 'gain';
  daily_calories: number;
  daily_protein: number;
  daily_carbs: number;
  daily_fat: number;
}

// Workout types
export interface Exercise {
  id: string;
  name: string;
  sets: string;
  reps: string;
  rest?: string;
  tags: string[];
  instructions?: string;
  videoUrl?: string;
  notes?: string;
}

export interface WorkoutDay {
  day: string;
  muscleGroups: string[];
  focus: string;
  exercises: Exercise[];
}

export interface WorkoutProgram {
  id: string;
  name: string;
  goal: string;
  frequency: string;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  duration: string;
  focus: string;
  description: string;
  weeklyPlan: WorkoutDay[];
  benefits: string[];
}

export interface WorkoutSession {
  id: string;
  user_id: string;
  program_id: string;
  program_name: string;
  day_focus: string;
  date: string;
  exercises: Exercise[];
  duration_minutes: number;
  completed: boolean;
  notes?: string;
}

// Nutrition types
export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  serving_size: string;
  category: string;
}

export interface Meal {
  id: string;
  user_id: string;
  name: string;
  date: string;
  time: string;
  foods: FoodItem[];
  total_calories: number;
  total_protein: number;
  total_carbs: number;
  total_fat: number;
}

export interface DailyNutrition {
  date: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  water: number;
  meals: Meal[];
}

// Recipe types
export interface Recipe {
  id: string;
  name: string;
  description: string;
  image?: string;
  prep_time: number;
  cook_time: number;
  servings: number;
  calories_per_serving: number;
  protein_per_serving: number;
  carbs_per_serving: number;
  fat_per_serving: number;
  ingredients: { name: string; amount: string }[];
  instructions: string[];
  tags: string[];
}

// Calendar types
export interface CalendarEvent {
  id: string;
  date: string;
  type: 'workout' | 'meal' | 'rest' | 'goal';
  title: string;
  description?: string;
  completed?: boolean;
}

// AI Coach types
export interface AICoachMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface AICoachSuggestion {
  type: 'workout' | 'nutrition' | 'recovery' | 'motivation';
  title: string;
  description: string;
}

// Progress types
export interface WeightEntry {
  id: string;
  user_id: string;
  date: string;
  weight: number;
  body_fat?: number;
  notes?: string;
}

export interface PersonalRecord {
  exercise_name: string;
  weight: number;
  reps: number;
  date: string;
}
