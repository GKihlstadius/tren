import { useState, useRef, useEffect } from 'react';
import { 
  Camera, 
  Plus, 
  Calendar,
  TrendingDown,
  TrendingUp,
  Scale,
  Ruler,
  Download,
  Share2,
  Trash2,
  BarChart3,
  LineChart as LineChartIcon,
  Activity
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useAuth } from '@/contexts/AuthContext';
import { getWorkoutLogs, type WorkoutLog } from '@/lib/firebase';

interface ProgressPhoto {
  id: string;
  date: string;
  type: 'front' | 'side' | 'back' | 'pose';
  url: string;
  weight?: number;
  notes?: string;
}

interface Measurement {
  date: string;
  weight: number;
  chest: number;
  waist: number;
  hips: number;
  arms: number;
  thighs: number;
}

// Mock data
const mockPhotos: ProgressPhoto[] = [
  { id: '1', date: '2026-02-13', type: 'front', url: '', weight: 78.5, notes: 'Vecka 12' },
  { id: '2', date: '2026-02-13', type: 'side', url: '', weight: 78.5 },
  { id: '3', date: '2026-02-13', type: 'back', url: '', weight: 78.5 },
  { id: '4', date: '2026-01-01', type: 'front', url: '', weight: 82.0, notes: 'Start' },
  { id: '5', date: '2026-01-01', type: 'side', url: '', weight: 82.0 },
  { id: '6', date: '2026-01-01', type: 'back', url: '', weight: 82.0 },
];

const mockMeasurements: Measurement[] = [
  { date: '2026-02-13', weight: 78.5, chest: 102, waist: 82, hips: 95, arms: 38, thighs: 58 },
  { date: '2026-01-01', weight: 82.0, chest: 104, waist: 86, hips: 98, arms: 37, thighs: 59 },
];

const PHOTO_TYPES = [
  { id: 'front', name: 'Framifrån', icon: 'F' },
  { id: 'side', name: 'Sida', icon: 'S' },
  { id: 'back', name: 'Bakifrån', icon: 'B' },
  { id: 'pose', name: 'Posering', icon: 'P' },
];

interface ExerciseProgress {
  exerciseName: string;
  data: { date: string; weight: number; reps: number }[];
}



export function ProgressPhotos() {
  const { user } = useAuth();
  const [photos, setPhotos] = useState<ProgressPhoto[]>(mockPhotos);
  const [measurements, setMeasurements] = useState<Measurement[]>(mockMeasurements);
  const [selectedPhoto, setSelectedPhoto] = useState<ProgressPhoto | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showMeasurementDialog, setShowMeasurementDialog] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedType, setSelectedType] = useState<'front' | 'side' | 'back' | 'pose'>('front');
  const [newMeasurement, setNewMeasurement] = useState<Partial<Measurement>>({});
  const [, setWorkoutLogs] = useState<WorkoutLog[]>([]);
  const [exerciseProgress, setExerciseProgress] = useState<ExerciseProgress[]>([]);
  const [activeTab, setActiveTab] = useState<'photos' | 'strength' | 'weight'>('photos');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load workout data for strength charts
  useEffect(() => {
    const loadWorkoutData = async () => {
      if (!user) return;
      
      try {
        const { logs } = await getWorkoutLogs(user.uid, 100);
        setWorkoutLogs(logs);
        
        // Calculate exercise progress
        const progressMap = new Map<string, ExerciseProgress>();
        
        logs.forEach(log => {
          const date = log.date?.toDate?.() || new Date();
          const dateStr = date.toISOString().split('T')[0];
          
          log.exercises?.forEach(exercise => {
            if (!progressMap.has(exercise.name)) {
              progressMap.set(exercise.name, { exerciseName: exercise.name, data: [] });
            }
            
            const exerciseData = progressMap.get(exercise.name)!;
            // weight and reps are arrays in WorkoutLog
            const maxWeight = Math.max(...(exercise.weight || [0]));
            const avgReps = Math.round((exercise.reps?.reduce((acc: number, r: number) => acc + r, 0) || 0) / (exercise.reps?.length || 1));
            
            if (maxWeight > 0) {
              exerciseData.data.push({
                date: dateStr,
                weight: maxWeight,
                reps: avgReps
              });
            }
          });
        });
        
        // Sort by date and filter exercises with multiple entries
        const sortedProgress = Array.from(progressMap.values())
          .map(ep => ({
            ...ep,
            data: ep.data.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
          }))
          .filter(ep => ep.data.length >= 2)
          .slice(0, 6); // Top 6 exercises
        
        setExerciseProgress(sortedProgress);
      } catch (error) {
        console.error('Error loading workout logs:', error);
      }
    };
    
    loadWorkoutData();
  }, [user]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const newPhoto: ProgressPhoto = {
        id: Date.now().toString(),
        date: selectedDate,
        type: selectedType,
        url,
        weight: newMeasurement.weight,
        notes: ''
      };
      setPhotos([newPhoto, ...photos]);
      setShowAddDialog(false);
    }
  };

  const handleAddMeasurement = () => {
    if (newMeasurement.weight) {
      const measurement: Measurement = {
        date: selectedDate,
        weight: newMeasurement.weight || 0,
        chest: newMeasurement.chest || 0,
        waist: newMeasurement.waist || 0,
        hips: newMeasurement.hips || 0,
        arms: newMeasurement.arms || 0,
        thighs: newMeasurement.thighs || 0,
      };
      setMeasurements([measurement, ...measurements]);
      setShowMeasurementDialog(false);
      setNewMeasurement({});
    }
  };

  const getPhotosByDate = (date: string) => {
    return photos.filter(p => p.date === date);
  };

  const uniqueDates = [...new Set(photos.map(p => p.date))].sort().reverse();
  const latestMeasurement = measurements[0];
  const previousMeasurement = measurements[1];

  const calculateChange = (current: number, previous?: number) => {
    if (!previous) return null;
    const change = current - previous;
    return { value: Math.abs(change).toFixed(1), direction: change < 0 ? 'down' : 'up' };
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1 flex items-center gap-2">
              <Camera className="w-8 h-8 text-orange-500" />
              Progress
            </h1>
            <p className="text-gray-500">Dokumentera din utveckling</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowMeasurementDialog(true)}>
              <Scale className="w-4 h-4 mr-2" />
              Mätningar
            </Button>
            <Button className="btn-primary" onClick={() => setShowAddDialog(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Lägg till foto
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('photos')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
              activeTab === 'photos' 
                ? 'bg-orange-500 text-white' 
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Camera className="w-4 h-4" />
            Foton
          </button>
          <button
            onClick={() => setActiveTab('strength')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
              activeTab === 'strength' 
                ? 'bg-orange-500 text-white' 
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Styrka
          </button>
          <button
            onClick={() => setActiveTab('weight')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
              activeTab === 'weight' 
                ? 'bg-orange-500 text-white' 
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            <LineChartIcon className="w-4 h-4" />
            Vikt
          </button>
        </div>

        {/* Current Measurements - Show in all tabs */}
        {latestMeasurement && (
          <div className={`bg-white rounded-2xl p-5 border border-gray-100 mb-6 ${activeTab !== 'photos' ? 'hidden' : ''}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <Ruler className="w-5 h-5 text-orange-500" />
                Senaste mätningar
              </h3>
              <span className="text-sm text-gray-500">
                {new Date(latestMeasurement.date).toLocaleDateString('sv-SE')}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: 'Vikt', value: latestMeasurement.weight, unit: 'kg', key: 'weight' },
                { label: 'Bröst', value: latestMeasurement.chest, unit: 'cm', key: 'chest' },
                { label: 'Midja', value: latestMeasurement.waist, unit: 'cm', key: 'waist' },
                { label: 'Höfter', value: latestMeasurement.hips, unit: 'cm', key: 'hips' },
                { label: 'Armar', value: latestMeasurement.arms, unit: 'cm', key: 'arms' },
                { label: 'Lår', value: latestMeasurement.thighs, unit: 'cm', key: 'thighs' },
              ].map((item) => {
                const change = calculateChange(
                  item.value, 
                  previousMeasurement?.[item.key as keyof Measurement] as number
                );
                return (
                  <div key={item.key} className="text-center p-3 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                    <p className="text-xl font-bold text-gray-900">{item.value}{item.unit}</p>
                    {change && (
                      <div className={`flex items-center justify-center gap-1 text-xs ${
                        change.direction === 'down' && item.key === 'weight' ? 'text-green-500' :
                        change.direction === 'down' ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {change.direction === 'down' ? (
                          <TrendingDown className="w-3 h-3" />
                        ) : (
                          <TrendingUp className="w-3 h-3" />
                        )}
                        {change.value}{item.unit}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Photo Gallery */}
        <div className={`space-y-6 ${activeTab !== 'photos' ? 'hidden' : ''}`}>
          {uniqueDates.map((date) => {
            const datePhotos = getPhotosByDate(date);
            return (
              <div key={date} className="bg-white rounded-2xl p-5 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    {new Date(date).toLocaleDateString('sv-SE', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </h3>
                  {datePhotos[0]?.weight && (
                    <span className="text-sm text-gray-500">{datePhotos[0].weight} kg</span>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {PHOTO_TYPES.map((type) => {
                    const photo = datePhotos.find(p => p.type === type.id);
                    return (
                      <button
                        key={type.id}
                        onClick={() => photo && setSelectedPhoto(photo)}
                        className={`aspect-[3/4] rounded-xl border-2 transition-all ${
                          photo 
                            ? 'border-orange-200 hover:border-orange-400' 
                            : 'border-dashed border-gray-200 bg-gray-50'
                        } flex flex-col items-center justify-center`}
                      >
                        {photo ? (
                          <div className="w-full h-full bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center">
                            <Camera className="w-8 h-8 text-orange-400" />
                          </div>
                        ) : (
                          <>
                            <span className="text-3xl mb-2">{type.icon}</span>
                            <span className="text-sm text-gray-400">{type.name}</span>
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>

                {datePhotos[0]?.notes && (
                  <p className="mt-3 text-sm text-gray-500">{datePhotos[0].notes}</p>
                )}
              </div>
            );
          })}
        </div>

        {/* Comparison Feature */}
        {uniqueDates.length >= 2 && activeTab === 'photos' && (
          <div className="mt-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white">
            <h3 className="font-bold text-lg mb-2">Jämför dina framsteg</h3>
            <p className="text-orange-100 mb-4">Se hur din kropp har förändrats över tid</p>
            <div className="flex gap-4">
              <div className="flex-1">
                <p className="text-sm text-orange-200 mb-1">Startvikt</p>
                <p className="text-2xl font-bold">{mockMeasurements[mockMeasurements.length - 1]?.weight} kg</p>
              </div>
              <div className="flex-1">
                <p className="text-sm text-orange-200 mb-1">Nuvarande</p>
                <p className="text-2xl font-bold">{latestMeasurement?.weight} kg</p>
              </div>
              <div className="flex-1">
                <p className="text-sm text-orange-200 mb-1">Förändring</p>
                <p className="text-2xl font-bold text-green-300">
                  -{(mockMeasurements[mockMeasurements.length - 1]?.weight - latestMeasurement?.weight).toFixed(1)} kg
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Strength Charts Tab */}
        {activeTab === 'strength' && (
          <div className="space-y-6">
            {exerciseProgress.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center border border-gray-100">
                <Activity className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Ingen styrkedata än</h3>
                <p className="text-gray-500">Börja logga dina träningspass för att se dina styrkeframsteg här!</p>
              </div>
            ) : (
              <>
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-4">Styrkeprogress - Översikt</h3>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis 
                          dataKey="date" 
                          type="category"
                          allowDuplicatedCategory={false}
                          tickFormatter={(date) => new Date(date).toLocaleDateString('sv-SE', { month: 'short', day: 'numeric' })}
                        />
                        <YAxis stroke="#9ca3af" />
                        <Tooltip 
                          contentStyle={{ background: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb' }}
                          labelFormatter={(date) => new Date(date).toLocaleDateString('sv-SE')}
                        />
                        {exerciseProgress.slice(0, 3).map((exercise, index) => (
                          <Line
                            key={exercise.exerciseName}
                            data={exercise.data}
                            type="monotone"
                            dataKey="weight"
                            name={exercise.exerciseName}
                            stroke={['#f97316', '#3b82f6', '#10b981'][index]}
                            strokeWidth={2}
                            dot={false}
                          />
                        ))}
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {exerciseProgress.map((exercise, index) => (
                  <div key={exercise.exerciseName} className="bg-white rounded-2xl p-6 border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-900">{exercise.exerciseName}</h3>
                      <span className="text-sm text-gray-500">
                        +{((exercise.data[exercise.data.length - 1].weight - exercise.data[0].weight) / exercise.data[0].weight * 100).toFixed(1)}% sedan start
                      </span>
                    </div>
                    <div className="h-[200px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={exercise.data}>
                          <defs>
                            <linearGradient id={`gradient-${index}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={['#f97316', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899', '#06b6d4'][index % 6]} stopOpacity={0.3}/>
                              <stop offset="95%" stopColor={['#f97316', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899', '#06b6d4'][index % 6]} stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                          <XAxis 
                            dataKey="date" 
                            tickFormatter={(date) => new Date(date).toLocaleDateString('sv-SE', { month: 'short', day: 'numeric' })}
                            stroke="#9ca3af"
                          />
                          <YAxis stroke="#9ca3af" />
                          <Tooltip 
                            contentStyle={{ background: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb' }}
                            formatter={(value: number) => [`${value} kg`, 'Vikt']}
                            labelFormatter={(date) => new Date(date).toLocaleDateString('sv-SE')}
                          />
                          <Area
                            type="monotone"
                            dataKey="weight"
                            stroke={['#f97316', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899', '#06b6d4'][index % 6]}
                            fill={`url(#gradient-${index})`}
                            strokeWidth={2}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}

        {/* Weight Chart Tab */}
        {activeTab === 'weight' && (
          <div className="space-y-6">
            {measurements.length < 2 ? (
              <div className="bg-white rounded-2xl p-8 text-center border border-gray-100">
                <Scale className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Inga viktmätningar än</h3>
                <p className="text-gray-500">Lägg till viktmätningar för att se din viktförändring över tid!</p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-4">Viktförändring</h3>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[...measurements].reverse()}>
                      <defs>
                        <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis 
                        dataKey="date" 
                        tickFormatter={(date) => new Date(date).toLocaleDateString('sv-SE', { month: 'short', day: 'numeric' })}
                        stroke="#9ca3af"
                      />
                      <YAxis 
                        domain={['dataMin - 2', 'dataMax + 2']}
                        stroke="#9ca3af"
                      />
                      <Tooltip 
                        contentStyle={{ background: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb' }}
                        formatter={(value: number) => [`${value} kg`, 'Vikt']}
                        labelFormatter={(date) => new Date(date).toLocaleDateString('sv-SE')}
                      />
                      <Area
                        type="monotone"
                        dataKey="weight"
                        stroke="#f97316"
                        fill="url(#weightGradient)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Add Photo Dialog */}
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Lägg till progress-foto</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Datum</label>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Typ av foto</label>
                <div className="grid grid-cols-2 gap-2">
                  {PHOTO_TYPES.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id as 'front' | 'side' | 'back' | 'pose')}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        selectedType === type.id
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <span className="text-2xl block mb-1">{type.icon}</span>
                      <span className="text-sm">{type.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Vikt (valfritt)</label>
                <Input
                  type="number"
                  step="0.1"
                  placeholder="T.ex. 78.5"
                  value={newMeasurement.weight || ''}
                  onChange={(e) => setNewMeasurement({ ...newMeasurement, weight: parseFloat(e.target.value) })}
                />
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />

              <Button 
                className="w-full btn-primary" 
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera className="w-4 h-4 mr-2" />
                Välj bild
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add Measurement Dialog */}
        <Dialog open={showMeasurementDialog} onOpenChange={setShowMeasurementDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Lägg till mätningar</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Datum</label>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Vikt (kg)</label>
                  <Input
                    type="number"
                    step="0.1"
                    value={newMeasurement.weight || ''}
                    onChange={(e) => setNewMeasurement({ ...newMeasurement, weight: parseFloat(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Bröst (cm)</label>
                  <Input
                    type="number"
                    value={newMeasurement.chest || ''}
                    onChange={(e) => setNewMeasurement({ ...newMeasurement, chest: parseFloat(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Midja (cm)</label>
                  <Input
                    type="number"
                    value={newMeasurement.waist || ''}
                    onChange={(e) => setNewMeasurement({ ...newMeasurement, waist: parseFloat(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Höfter (cm)</label>
                  <Input
                    type="number"
                    value={newMeasurement.hips || ''}
                    onChange={(e) => setNewMeasurement({ ...newMeasurement, hips: parseFloat(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Armar (cm)</label>
                  <Input
                    type="number"
                    value={newMeasurement.arms || ''}
                    onChange={(e) => setNewMeasurement({ ...newMeasurement, arms: parseFloat(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Lår (cm)</label>
                  <Input
                    type="number"
                    value={newMeasurement.thighs || ''}
                    onChange={(e) => setNewMeasurement({ ...newMeasurement, thighs: parseFloat(e.target.value) })}
                  />
                </div>
              </div>

              <Button 
                className="w-full btn-primary" 
                onClick={handleAddMeasurement}
                disabled={!newMeasurement.weight}
              >
                Spara mätningar
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Photo Viewer Dialog */}
        <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {selectedPhoto && PHOTO_TYPES.find(t => t.id === selectedPhoto.type)?.name} - {' '}
                {selectedPhoto && new Date(selectedPhoto.date).toLocaleDateString('sv-SE')}
              </DialogTitle>
            </DialogHeader>
            <div className="aspect-[3/4] bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center">
              <Camera className="w-16 h-16 text-orange-400" />
            </div>
            {selectedPhoto?.weight && (
              <p className="text-center text-gray-600">Vikt: {selectedPhoto.weight} kg</p>
            )}
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                <Share2 className="w-4 h-4 mr-2" />
                Dela
              </Button>
              <Button variant="outline" className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Ladda ner
              </Button>
              <Button variant="destructive" className="flex-1">
                <Trash2 className="w-4 h-4 mr-2" />
                Ta bort
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
