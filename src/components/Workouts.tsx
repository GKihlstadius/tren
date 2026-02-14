import { useState, useEffect } from 'react';
import {
  Clock,
  Calendar,
  ChevronLeft,
  Target,
  Play,
  CheckCircle2,
  Circle,
  Info,
  Timer,
  Flame,
  RotateCcw,
  Pause,
  Video,
  Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { allWorkoutPrograms } from '@/data/workoutPrograms';
import type { Exercise, WorkoutProgram } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useAuth } from '@/contexts/AuthContext';
import { setActiveProgram, Timestamp } from '@/lib/firebase';
import { toast } from 'sonner';

interface WorkoutsProps {
  onProgramSelected?: () => void;
}

function ExerciseCard({ 
  exercise, 
  index,
  isCompleted,
  onToggle,
  onStartRest
}: { 
  exercise: Exercise; 
  index: number;
  isCompleted: boolean;
  onToggle: () => void;
  onStartRest: () => void;
}) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className={`bg-white rounded-xl border p-4 transition-all ${
      isCompleted ? 'border-green-200 bg-green-50/50' : 'border-gray-100 hover:border-orange-200'
    }`}>
      <div className="flex items-start gap-3">
        <button
          onClick={onToggle}
          className={`mt-0.5 flex-shrink-0 transition-colors ${
            isCompleted ? 'text-green-500' : 'text-gray-300 hover:text-orange-500'
          }`}
        >
          {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h4 className={`font-semibold text-gray-900 ${isCompleted ? 'line-through text-gray-400' : ''}`}>
                {index + 1}. {exercise.name}
              </h4>
              <div className="flex items-center gap-3 mt-1 text-sm">
                <span className="text-orange-600 font-medium">{exercise.sets} set</span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-600">{exercise.reps}</span>
                {exercise.rest && (
                  <>
                    <span className="text-gray-400">•</span>
                    <button 
                      onClick={onStartRest}
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-700"
                    >
                      <Timer className="w-3 h-3" />
                      {exercise.rest}
                    </button>
                  </>
                )}
              </div>
            </div>
            {exercise.instructions && (
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Info className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {exercise.tags.map((tag) => (
              <span 
                key={tag} 
                className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md text-xs"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Details */}
          {showDetails && exercise.instructions && (
            <div className="mt-3 p-3 bg-gray-50 rounded-lg text-sm text-gray-600">
              {exercise.instructions}
            </div>
          )}

          {/* Notes */}
          {exercise.notes && (
            <div className="mt-2 text-xs text-orange-600">
              Notis: {exercise.notes}
            </div>
          )}

          {/* Video Link */}
          {exercise.videoUrl && (
            <a
              href={exercise.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-2 text-sm text-blue-600 hover:text-blue-700"
            >
              <Video className="w-4 h-4" />
              Se video
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function ProgramCard({
  program,
  onSelect,
  isActive
}: {
  program: WorkoutProgram;
  onSelect: () => void;
  isActive: boolean;
}) {
  return (
    <button
      onClick={onSelect}
      className={`bg-white rounded-2xl border overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all text-left ${
        isActive ? 'border-blue-300 ring-2 ring-blue-100' : 'border-gray-100'
      }`}
    >
      <div className={`h-2 ${isActive ? 'bg-gradient-to-r from-blue-500 to-teal-500' : 'bg-gradient-to-r from-orange-400 to-orange-600'}`} />
      <div className="p-5 dark:text-gray-100">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              program.difficulty === 'BEGINNER' ? 'bg-green-100 text-green-700' :
              program.difficulty === 'INTERMEDIATE' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {program.difficulty}
            </span>
            {isActive && (
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 flex items-center gap-1">
                <Star className="w-3 h-3" /> Aktivt
              </span>
            )}
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
            <Flame className="w-3 h-3" />
            {program.frequency}
          </span>
        </div>
        <h3 className="font-bold text-gray-900 mb-2">{program.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{program.description}</p>
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {program.duration}
          </span>
          <span className="flex items-center gap-1">
            <Target className="w-3 h-3" />
            {program.focus}
          </span>
        </div>
      </div>
    </button>
  );
}

export function Workouts({ onProgramSelected }: WorkoutsProps = {}) {
  const { user, userProfile, refreshUserProfile } = useAuth();
  const [selectedProgram, setSelectedProgram] = useState<WorkoutProgram | null>(null);
  const [selectedDay, setSelectedDay] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set());
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [workoutTimer, setWorkoutTimer] = useState(0);
  const [showRestTimer, setShowRestTimer] = useState(false);
  const [restTime, setRestTime] = useState(60);
  const [restTimerActive, setRestTimerActive] = useState(false);

  const activeProgramId = userProfile?.activeProgram?.programId;

  // Spara program och gå tillbaka
  const selectProgram = async (program: WorkoutProgram) => {
    if (!user) {
      toast.error('Du måste vara inloggad');
      return;
    }
    
    // Om redan aktivt, visa bara detaljer
    if (activeProgramId === program.id) {
      setSelectedProgram(program);
      setSelectedDay(0);
      return;
    }
    
    // Spara som aktivt
    const { error } = await setActiveProgram(user.uid, {
      programId: program.id,
      programName: program.name,
      startDate: Timestamp.now(),
      currentWeek: 1,
      completedDays: []
    });
    
    if (error) {
      toast.error('Kunde inte spara: ' + error);
    } else {
      toast.success(program.name + ' valt!');
      await refreshUserProfile();
      // Gå tillbaka till dashboard
      if (onProgramSelected) {
        setTimeout(() => {
          onProgramSelected();
        }, 500);
      }
    }
  };

  // Workout timer
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isWorkoutActive) {
      interval = setInterval(() => {
        setWorkoutTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isWorkoutActive]);

  // Rest timer
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (restTimerActive && restTime > 0) {
      interval = setInterval(() => {
        setRestTime(prev => prev - 1);
      }, 1000);
    } else if (restTime === 0) {
      setRestTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [restTimerActive, restTime]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleExercise = (exerciseId: string) => {
    setCompletedExercises(prev => {
      const next = new Set(prev);
      if (next.has(exerciseId)) {
        next.delete(exerciseId);
      } else {
        next.add(exerciseId);
      }
      return next;
    });
  };

  if (selectedProgram) {
    const currentDay = selectedProgram.weeklyPlan[selectedDay];
    const isRestDay = currentDay.exercises.length === 0 || 
      currentDay.exercises[0]?.name?.toLowerCase().includes('vila');

    return (
      <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedProgram(null)}
                className="p-2 rounded-xl hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{selectedProgram.name}</h1>
                <p className="text-sm text-gray-500">{currentDay.day} - {currentDay.focus}</p>
              </div>
            </div>
            {isWorkoutActive && (
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border">
                <Timer className="w-5 h-5 text-orange-500" />
                <span className="font-mono font-bold">{formatTime(workoutTimer)}</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => { setIsWorkoutActive(false); setWorkoutTimer(0); }}
                  className="text-red-500"
                >
                  Avsluta
                </Button>
              </div>
            )}
          </div>

          {/* Day Selector */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
            {selectedProgram.weeklyPlan.map((day, index) => (
              <button
                key={day.day}
                onClick={() => setSelectedDay(index)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  selectedDay === index
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100 dark:bg-slate-800 dark:text-gray-300'
                }`}
              >
                {day.day.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Workout Content */}
          {isRestDay ? (
            <div className="bg-green-50 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Vilodag</h2>
              <p className="text-gray-600">Ta en välförtjänt vila idag!</p>
            </div>
          ) : (
            <>
              {/* Start Button */}
              {!isWorkoutActive && (
                <Button 
                  onClick={() => setIsWorkoutActive(true)}
                  className="w-full mb-6 btn-primary"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Starta pass
                </Button>
              )}

              {/* Exercises */}
              <div className="space-y-3">
                {currentDay.exercises.map((exercise, index) => (
                  <ExerciseCard
                    key={exercise.id}
                    exercise={exercise}
                    index={index}
                    isCompleted={completedExercises.has(exercise.id)}
                    onToggle={() => toggleExercise(exercise.id)}
                    onStartRest={() => {
                      setRestTime(90);
                      setRestTimerActive(true);
                      setShowRestTimer(true);
                    }}
                  />
                ))}
              </div>

              {/* Finish Button */}
              {isWorkoutActive && (
                <Button 
                  onClick={() => { setIsWorkoutActive(false); setWorkoutTimer(0); }}
                  className="w-full mt-6 bg-green-500 hover:bg-green-600"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Avsluta pass
                </Button>
              )}
            </>
          )}
        </div>

        {/* Rest Timer Dialog */}
        <Dialog open={showRestTimer} onOpenChange={setShowRestTimer}>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Vila</DialogTitle>
            </DialogHeader>
            <div className="text-center py-8">
              <div className="text-6xl font-mono font-bold text-orange-500 mb-4">
                {formatTime(restTime)}
              </div>
              <div className="flex justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setRestTimerActive(!restTimerActive)}
                >
                  {restTimerActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setRestTime(90)}
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Program List
  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-1">Träningsprogram</h1>
          <p className="text-gray-500">Klicka på ett program för att välja det</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allWorkoutPrograms.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              isActive={activeProgramId === program.id}
              onSelect={() => selectProgram(program)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
