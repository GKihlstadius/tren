import { 
  Play, 
  Calendar, 
  Clock, 
  Dumbbell,
  ChevronRight,
  Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { getProgramById } from '@/data/workoutPrograms';

interface TodaysWorkoutProps {
  onStartWorkout: () => void;
  onTabChange: (tab: string) => void;
}

export function TodaysWorkout({ onStartWorkout, onTabChange }: TodaysWorkoutProps) {
  const { user, userProfile } = useAuth();

  const today = new Date();
  const dayName = today.toLocaleDateString('sv-SE', { weekday: 'long' });
  const dateString = today.toLocaleDateString('sv-SE', { 
    month: 'short', 
    day: 'numeric' 
  });

  // Get active program
  const activeProgramId = userProfile?.activeProgram?.programId;
  const activeProgram = activeProgramId ? getProgramById(activeProgramId) : null;

  // Get today's workout
  const todaysWorkout = activeProgram?.weeklyPlan.find(
    day => day.day.toLowerCase().includes(dayName.toLowerCase())
  );

  const isRestDay = !todaysWorkout || todaysWorkout.exercises.length === 0 || 
    todaysWorkout.exercises[0]?.name?.toLowerCase().includes('vila');

  // Calculate total sets and estimated time
  const totalSets = todaysWorkout?.exercises.reduce((acc, ex) => {
    const sets = parseInt(ex.sets as string) || 3;
    return acc + sets;
  }, 0) || 0;

  const estimatedTime = isRestDay ? 0 : Math.max(30, totalSets * 3);

  // No program selected
  if (!activeProgram) {
    return (
      <div className="bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-blue-100 text-sm mb-1">{dayName}, {dateString}</p>
            <h2 className="text-2xl font-bold">Välj träningsprogram</h2>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Dumbbell className="w-6 h-6" />
          </div>
        </div>
        
        {!user ? (
          <>
            <p className="text-blue-100 mb-4">
              Logga in för att välja ett träningsprogram och komma igång.
            </p>
            <Button 
              onClick={() => onTabChange('profile')}
              className="bg-white text-blue-600 hover:bg-blue-50"
            >
              Logga in
            </Button>
          </>
        ) : (
          <>
            <p className="text-blue-100 mb-4">
              Du har inget aktivt program. Välj ett av våra 12 program för att se dagens pass.
            </p>
            <Button 
              onClick={() => onTabChange('workouts')}
              className="bg-white text-blue-600 hover:bg-blue-50"
            >
              <Settings className="w-4 h-4 mr-2" />
              Välj program
            </Button>
          </>
        )}
      </div>
    );
  }

  // Rest day
  if (isRestDay) {
    return (
      <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-green-100 text-sm mb-1">{dayName}, {dateString}</p>
            <h2 className="text-2xl font-bold">Vilodag</h2>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
        </div>
        
        <p className="text-green-100 mb-4">
          Idag är det återhämtning. Ta en promenad, stretcha eller vila aktivt.
        </p>

        <div className="flex gap-2">
          <Button 
            variant="outline"
            onClick={() => onTabChange('workouts')}
            className="border-white/30 text-white hover:bg-white/10"
          >
            <Settings className="w-4 h-4 mr-2" />
            Byt program
          </Button>
          <Button 
            onClick={() => onTabChange('workouts')}
            className="bg-white text-green-600 hover:bg-green-50"
          >
            Se schema
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    );
  }

  // Regular workout day
  return (
    <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-orange-100 text-sm mb-1">{dayName}, {dateString}</p>
          <h2 className="text-2xl font-bold">{todaysWorkout?.focus || 'Dagens pass'}</h2>
          <p className="text-orange-100 text-sm mt-1">{activeProgram.name}</p>
        </div>
        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
          <Dumbbell className="w-6 h-6" />
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 mb-4 text-sm">
        <div className="flex items-center gap-1">
          <Calendar className="w-4 h-4" />
          <span>{todaysWorkout?.exercises.length || 0} övningar</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>~{estimatedTime} min</span>
        </div>
        <div className="flex items-center gap-1">
          <Dumbbell className="w-4 h-4" />
          <span>{totalSets} set</span>
        </div>
      </div>

      {/* Exercise Preview */}
      <div className="bg-white/10 rounded-xl p-4 mb-4 max-h-48 overflow-y-auto">
        <h3 className="font-semibold mb-3">Dagens övningar:</h3>
        <div className="space-y-2">
          {todaysWorkout?.exercises.map((exercise, index) => (
            <div key={exercise.id} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-xs">
                  {index + 1}
                </span>
                {exercise.name}
              </span>
              <span className="text-orange-100">
                {exercise.sets} x {exercise.reps}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Button 
          onClick={onStartWorkout}
          className="flex-1 bg-white text-orange-600 hover:bg-orange-50 font-semibold"
        >
          <Play className="w-4 h-4 mr-2" />
          Starta pass
        </Button>
        <Button 
          variant="outline"
          onClick={() => onTabChange('workouts')}
          className="border-white/30 text-white hover:bg-white/10"
        >
          <Settings className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
