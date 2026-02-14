import { useState } from 'react';
import { 
  Search, 
  Clock, 
  Flame, 
  Users,
  ChefHat,
  X,
  Check,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { recipes } from '@/data/foodDatabase';
import type { Recipe } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const TAGS = ['Alla', 'high-protein', 'low-carb', 'breakfast', 'lunch', 'dinner', 'snack', 'dessert', 'post-workout', 'quick', 'healthy'];

function RecipeCard({ 
  recipe, 
  onClick 
}: { 
  recipe: Recipe; 
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all text-left"
    >
      {/* Image Placeholder */}
      <div className="h-40 bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
        <ChefHat className="w-12 h-12 text-orange-400" />
      </div>
      
      <div className="p-4">
        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-2">
          {recipe.tags.slice(0, 2).map((tag) => (
            <span 
              key={tag} 
              className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{recipe.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{recipe.description}</p>
        
        {/* Stats */}
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {recipe.prep_time + recipe.cook_time} min
          </span>
          <span className="flex items-center gap-1">
            <Flame className="w-3 h-3" />
            {recipe.calories_per_serving} kcal
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {recipe.servings}
          </span>
        </div>
        
        {/* Macros */}
        <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-100">
          <span className="text-xs text-green-600 font-medium">P: {recipe.protein_per_serving}g</span>
          <span className="text-xs text-yellow-600 font-medium">C: {recipe.carbs_per_serving}g</span>
          <span className="text-xs text-blue-600 font-medium">F: {recipe.fat_per_serving}g</span>
        </div>
      </div>
    </button>
  );
}

function RecipeDetail({ 
  recipe, 
  onClose 
}: { 
  recipe: Recipe; 
  onClose: () => void;
}) {
  const [servings, setServings] = useState(recipe.servings);
  const multiplier = servings / recipe.servings;

  const scaleAmount = (amount: number) => Math.round(amount * multiplier);

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{recipe.name}</DialogTitle>
        </DialogHeader>
        
        {/* Image */}
        <div className="h-48 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center">
          <ChefHat className="w-16 h-16 text-orange-400" />
        </div>
        
        {/* Description */}
        <p className="text-gray-600">{recipe.description}</p>
        
        {/* Stats */}
        <div className="flex flex-wrap gap-4 py-4 border-y border-gray-100">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-sm">
              <span className="font-medium">{recipe.prep_time}</span> min prep
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-gray-400" />
            <span className="text-sm">
              <span className="font-medium">{recipe.cook_time}</span> min tillagning
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-400" />
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setServings(Math.max(1, servings - 1))}
                className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
              >
                <X className="w-3 h-3" />
              </button>
              <span className="text-sm font-medium">{servings} portioner</span>
              <button 
                onClick={() => setServings(servings + 1)}
                className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Macros */}
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center p-3 bg-gray-50 rounded-xl">
            <p className="text-lg font-bold text-gray-900">{scaleAmount(recipe.calories_per_serving)}</p>
            <p className="text-xs text-gray-500">kcal</p>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-xl">
            <p className="text-lg font-bold text-green-600">{scaleAmount(recipe.protein_per_serving)}g</p>
            <p className="text-xs text-green-600">protein</p>
          </div>
          <div className="text-center p-3 bg-yellow-50 rounded-xl">
            <p className="text-lg font-bold text-yellow-600">{scaleAmount(recipe.carbs_per_serving)}g</p>
            <p className="text-xs text-yellow-600">kolhydrater</p>
          </div>
          <div className="text-center p-3 bg-blue-50 rounded-xl">
            <p className="text-lg font-bold text-blue-600">{scaleAmount(recipe.fat_per_serving)}g</p>
            <p className="text-xs text-blue-600">fett</p>
          </div>
        </div>
        
        {/* Ingredients */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Ingredienser</h3>
          <ul className="space-y-2">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">{ingredient.amount} {ingredient.name}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Instructions */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Instruktioner</h3>
          <ol className="space-y-3">
            {recipe.instructions.map((instruction, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                  {index + 1}
                </span>
                <span className="text-gray-700">{instruction}</span>
              </li>
            ))}
          </ol>
        </div>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {recipe.tags.map((tag) => (
            <span 
              key={tag} 
              className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
        
        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button className="flex-1 btn-primary">
            Lägg till dagens logg
          </Button>
          <Button variant="outline">
            Spara recept
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function Recipes() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('Alla');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === 'Alla' || recipe.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Recept</h1>
            <p className="text-gray-500">Hitta näringsrika recept för dina mål</p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Sök recept..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          {/* Tags */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2 hide-scrollbar">
            {TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedTag === tag
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tag === 'Alla' ? 'Alla' : tag}
              </button>
            ))}
          </div>
        </div>

        {/* Recipe Grid */}
        {filteredRecipes.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onClick={() => setSelectedRecipe(recipe)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <ChefHat className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">Inga recept hittades</h3>
            <p className="text-gray-500">Prova att söka efter något annat</p>
          </div>
        )}

        {/* Recipe Detail Modal */}
        {selectedRecipe && (
          <RecipeDetail 
            recipe={selectedRecipe} 
            onClose={() => setSelectedRecipe(null)} 
          />
        )}
      </div>
    </div>
  );
}
