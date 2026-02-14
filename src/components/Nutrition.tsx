import { useState, useRef } from 'react';
import { 
  Plus, 
  Minus,
  Flame, 
  Target,
  Droplets,
  Search,
  Utensils,
  ChevronRight,
  X,
  Camera,
  Scan,
  Loader2,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { foodDatabase } from '@/data/foodDatabase';
import type { FoodItem } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const CATEGORIES = [
  { id: 'all', name: 'Alla', icon: 'A' },
  { id: 'protein', name: 'Protein', icon: 'P' },
  { id: 'carbs', name: 'Kolhydrater', icon: 'K' },
  { id: 'fats', name: 'Fett', icon: 'F' },
  { id: 'vegetables', name: 'Grönsaker', icon: 'G' },
  { id: 'fruits', name: 'Frukt', icon: 'F' },
  { id: 'dairy', name: 'Mejeri', icon: 'M' },
];

function FoodItemCard({ 
  food, 
  onAdd 
}: { 
  food: FoodItem; 
  onAdd: () => void;
}) {
  return (
    <button
      onClick={onAdd}
      className="bg-white rounded-xl p-4 border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all text-left w-full"
    >
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-medium text-gray-900">{food.name}</h4>
          <p className="text-sm text-gray-500">{food.serving_size}</p>
        </div>
        <div className="text-right">
          <p className="font-semibold text-gray-900">{food.calories}</p>
          <p className="text-xs text-gray-400">kcal</p>
        </div>
      </div>
      <div className="flex gap-3 mt-2 text-xs">
        <span className="text-green-600">P: {food.protein}g</span>
        <span className="text-yellow-600">C: {food.carbs}g</span>
        <span className="text-blue-600">F: {food.fat}g</span>
      </div>
    </button>
  );
}

export function Nutrition() {
  const [waterIntake, setWaterIntake] = useState(2100);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddFood, setShowAddFood] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [todaysFoods, setTodaysFoods] = useState<FoodItem[]>([]);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [scanResult, setScanResult] = useState<FoodItem | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const waterGoal = 3000;
  const dailyGoals = {
    calories: 2500,
    protein: 180,
    carbs: 250,
    fat: 80
  };

  const todaysTotals = todaysFoods.reduce((acc, food) => ({
    calories: acc.calories + food.calories,
    protein: acc.protein + food.protein,
    carbs: acc.carbs + food.carbs,
    fat: acc.fat + food.fat
  }), { calories: 1850, protein: 145, carbs: 198, fat: 58 });

  const filteredFoods = foodDatabase.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || food.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addFood = (food: FoodItem) => {
    setTodaysFoods([...todaysFoods, food]);
    setShowAddFood(false);
  };

  const addWater = (amount: number) => {
    setWaterIntake(prev => Math.max(0, Math.min(prev + amount, waterGoal + 500)));
  };

  const handleCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCapturedImage(reader.result as string);
        analyzeImage();
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      const randomFoods = foodDatabase.slice(0, 5);
      const detectedFood = randomFoods[Math.floor(Math.random() * randomFoods.length)];
      setScanResult(detectedFood);
      setIsAnalyzing(false);
    }, 2000);
  };

  const resetScanner = () => {
    setCapturedImage(null);
    setScanResult(null);
    setIsAnalyzing(false);
  };

  const acceptScanResult = () => {
    if (scanResult) {
      setTodaysFoods([...todaysFoods, scanResult]);
      setShowScanner(false);
      resetScanner();
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Kost</h1>
            <p className="text-gray-500">Tracka ditt dagliga intag</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowScanner(true)}>
              <Scan className="w-4 h-4 mr-2" />
              AI Skanna
            </Button>
            <Button className="btn-primary" onClick={() => setShowAddFood(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Lägg till
            </Button>
          </div>
        </div>

        {/* Macros Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-500" />
              </div>
              <span className="text-sm text-gray-500">Kalorier</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{todaysTotals.calories}</p>
            <p className="text-xs text-gray-400">/ {dailyGoals.calories} kcal</p>
            <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-orange-500 rounded-full"
                style={{ width: `${Math.min((todaysTotals.calories / dailyGoals.calories) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-green-500" />
              </div>
              <span className="text-sm text-gray-500">Protein</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{todaysTotals.protein}g</p>
            <p className="text-xs text-gray-400">/ {dailyGoals.protein}g</p>
            <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-green-500 rounded-full"
                style={{ width: `${Math.min((todaysTotals.protein / dailyGoals.protein) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Utensils className="w-5 h-5 text-yellow-600" />
              </div>
              <span className="text-sm text-gray-500">Kolhydrater</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{todaysTotals.carbs}g</p>
            <p className="text-xs text-gray-400">/ {dailyGoals.carbs}g</p>
            <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-yellow-500 rounded-full"
                style={{ width: `${Math.min((todaysTotals.carbs / dailyGoals.carbs) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Droplets className="w-5 h-5 text-blue-500" />
              </div>
              <span className="text-sm text-gray-500">Fett</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{todaysTotals.fat}g</p>
            <p className="text-xs text-gray-400">/ {dailyGoals.fat}g</p>
            <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 rounded-full"
                style={{ width: `${Math.min((todaysTotals.fat / dailyGoals.fat) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Water Tracker */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Droplets className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Vattenintag</h3>
                <p className="text-sm text-gray-500">{(waterIntake / 1000).toFixed(1)}L / {(waterGoal / 1000).toFixed(1)}L</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => addWater(-250)}
                className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              >
                <Minus className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={() => addWater(250)}
                className="w-10 h-10 rounded-xl bg-blue-100 hover:bg-blue-200 flex items-center justify-center transition-colors"
              >
                <Plus className="w-5 h-5 text-blue-600" />
              </button>
            </div>
          </div>
          <Progress value={(waterIntake / waterGoal) * 100} className="h-3" />
        </div>

        {/* Today's Foods */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Dagens intag</h3>
            <Button variant="ghost" size="sm" onClick={() => setShowAddFood(true)}>
              Lägg till <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          {todaysFoods.length === 0 ? (
            <div className="text-center py-8">
              <Utensils className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Inga livsmedel tillagda än</p>
              <Button 
                variant="outline" 
                className="mt-3"
                onClick={() => setShowAddFood(true)}
              >
                Lägg till första måltiden
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              {todaysFoods.map((food, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-medium text-gray-900">{food.name}</p>
                    <p className="text-sm text-gray-500">{food.serving_size}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-900">{food.calories} kcal</span>
                    <button 
                      onClick={() => setTodaysFoods(todaysFoods.filter((_, i) => i !== index))}
                      className="p-1 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add Food Dialog */}
        <Dialog open={showAddFood} onOpenChange={setShowAddFood}>
          <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Lägg till livsmedel</DialogTitle>
            </DialogHeader>
            
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Sök livsmedel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-4 hide-scrollbar">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-xl text-sm whitespace-nowrap transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span>{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Food List */}
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {filteredFoods.map((food) => (
                <FoodItemCard 
                  key={food.id} 
                  food={food} 
                  onAdd={() => addFood(food)}
                />
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* AI Food Scanner Dialog */}
        <Dialog open={showScanner} onOpenChange={setShowScanner}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-orange-500" />
                AI Mat-skanner
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              {!capturedImage ? (
                <div className="text-center py-8">
                  <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Camera className="w-10 h-10 text-orange-500" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Ta ett foto på din måltid</h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Vår AI analyserar automatiskt maten och beräknar näringsvärden
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handleCapture}
                    ref={fileInputRef}
                    className="hidden"
                  />
                  <div className="flex gap-3 justify-center">
                    <Button
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      Kamera
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Välj bild
                    </Button>
                  </div>
                </div>
              ) : isAnalyzing ? (
                <div className="text-center py-8">
                  {capturedImage && (
                    <img 
                      src={capturedImage} 
                      alt="Captured" 
                      className="w-full h-48 object-cover rounded-xl mb-4"
                    />
                  )}
                  <div className="flex items-center justify-center gap-2 text-orange-600">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Analyserar maten...</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    AI:n identifierar ingredienser och beräknar näringsvärden
                  </p>
                </div>
              ) : scanResult ? (
                <div className="text-center py-4">
                  {capturedImage && (
                    <img 
                      src={capturedImage} 
                      alt="Captured" 
                      className="w-full h-40 object-cover rounded-xl mb-4"
                    />
                  )}
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4">
                    <p className="text-sm text-green-600 font-medium mb-1">Identifierad mat:</p>
                    <h4 className="text-lg font-bold text-gray-900">{scanResult.name}</h4>
                    <div className="flex justify-center gap-4 mt-2 text-sm">
                      <span className="text-gray-600">{scanResult.calories} kcal</span>
                      <span className="text-green-600">P: {scanResult.protein}g</span>
                      <span className="text-yellow-600">C: {scanResult.carbs}g</span>
                      <span className="text-blue-600">F: {scanResult.fat}g</span>
                    </div>
                  </div>
                  <div className="flex gap-3 justify-center">
                    <Button variant="outline" onClick={resetScanner}>
                      <Camera className="w-4 h-4 mr-2" />
                      Ny bild
                    </Button>
                    <Button onClick={acceptScanResult} className="btn-primary">
                      <Plus className="w-4 h-4 mr-2" />
                      Lägg till
                    </Button>
                  </div>
                </div>
              ) : null}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
