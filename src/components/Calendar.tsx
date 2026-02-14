import { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Dumbbell, 
  Utensils, 
  CheckCircle2,
  Circle,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { allWorkoutPrograms } from '@/data/workoutPrograms';
import { useAuth } from '@/contexts/AuthContext';

interface CalendarEvent {
  id: string;
  date: string;
  type: 'workout' | 'meal' | 'rest';
  title: string;
  completed: boolean;
}

export function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const { userProfile } = useAuth();

  // Get user's active program, fallback to first program
  const activeProgramId = userProfile?.activeProgram?.programId || '5';
  const activeProgram = allWorkoutPrograms.find(p => p.id === activeProgramId);

  // Generate calendar days
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  // Generate events based on workout program
  const generateEvents = (date: Date): CalendarEvent[] => {
    const dayName = date.toLocaleDateString('sv-SE', { weekday: 'long' });
    const dayWorkout = activeProgram?.weeklyPlan.find(
      d => d.day.toLowerCase() === dayName.toLowerCase()
    );

    const events: CalendarEvent[] = [];
    
    if (dayWorkout && dayWorkout.exercises.length > 0) {
      events.push({
        id: `workout-${date.toISOString()}`,
        date: date.toISOString(),
        type: 'workout',
        title: dayWorkout.focus,
        completed: Math.random() > 0.7 // Simulate some completed workouts
      });
    }

    // Add meal events
    events.push({
      id: `meals-${date.toISOString()}`,
      date: date.toISOString(),
      type: 'meal',
      title: 'Måltider loggade',
      completed: Math.random() > 0.3
    });

    return events;
  };

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(year, month + direction, 1));
    setSelectedDate(null);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  };

  const monthName = currentDate.toLocaleDateString('sv-SE', { month: 'long', year: 'numeric' });
  const weekDays = ['Mån', 'Tis', 'Ons', 'Tor', 'Fre', 'Lör', 'Sön'];

  // Calculate stats
  const today = new Date();
  const daysInCurrentMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const workoutsThisMonth = Math.floor(daysInCurrentMonth * 0.7); // Simulated
  const completedWorkouts = Math.floor(workoutsThisMonth * 0.8);

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Träningskalender</h1>
            <p className="text-gray-500">Planera och följ dina träningspass</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={goToToday}>
              Idag
            </Button>
            <Button className="btn-primary">
              <Plus className="w-4 h-4 mr-2" />
              Lägg till event
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">Pass denna månad</p>
            <p className="text-2xl font-bold text-gray-900">{workoutsThisMonth}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">Genomförda</p>
            <p className="text-2xl font-bold text-green-600">{completedWorkouts}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">Streak</p>
            <p className="text-2xl font-bold text-orange-500">12 dagar</p>
          </div>
        </div>

        {/* Calendar */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          {/* Calendar Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <button
              onClick={() => navigateMonth(-1)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h2 className="text-lg font-semibold text-gray-900 capitalize">{monthName}</h2>
            <button
              onClick={() => navigateMonth(1)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Week Days */}
          <div className="grid grid-cols-7 border-b border-gray-100">
            {weekDays.map((day) => (
              <div key={day} className="py-3 text-center text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7">
            {/* Empty cells for days before start of month */}
            {Array.from({ length: startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1 }).map((_, i) => (
              <div key={`empty-${i}`} className="min-h-[100px] border-b border-r border-gray-100 bg-gray-50/50" />
            ))}

            {/* Days */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const date = new Date(year, month, day);
              const isToday = date.toDateString() === new Date().toDateString();
              const isSelected = selectedDate?.toDateString() === date.toDateString();
              const events = generateEvents(date);
              const hasWorkout = events.some(e => e.type === 'workout');
              const hasMeal = events.some(e => e.type === 'meal');
              const workoutCompleted = events.some(e => e.type === 'workout' && e.completed);

              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(date)}
                  className={`min-h-[100px] p-2 border-b border-r border-gray-100 text-left transition-colors ${
                    isSelected ? 'bg-orange-50' : 'hover:bg-gray-50'
                  } ${isToday ? 'bg-blue-50' : ''}`}
                >
                  <div className={`text-sm font-medium mb-1 ${
                    isToday ? 'text-blue-600' : 'text-gray-700'
                  }`}>
                    {day}
                  </div>
                  <div className="space-y-1">
                    {hasWorkout && (
                      <div className={`flex items-center gap-1 text-xs ${
                        workoutCompleted ? 'text-green-600' : 'text-orange-600'
                      }`}>
                        {workoutCompleted ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <Dumbbell className="w-3 h-3" />
                        )}
                        <span className="truncate">Träning</span>
                      </div>
                    )}
                    {hasMeal && (
                      <div className="flex items-center gap-1 text-xs text-green-600">
                        <Utensils className="w-3 h-3" />
                        <span className="truncate">Måltider</span>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Events */}
        {selectedDate && (
          <div className="mt-6 bg-white rounded-2xl p-5 border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">
              {selectedDate.toLocaleDateString('sv-SE', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h3>
            <div className="space-y-3">
              {generateEvents(selectedDate).map((event) => (
                <div 
                  key={event.id}
                  className={`flex items-center gap-3 p-3 rounded-xl ${
                    event.type === 'workout' ? 'bg-orange-50' : 'bg-green-50'
                  }`}
                >
                  {event.type === 'workout' ? (
                    <Dumbbell className="w-5 h-5 text-orange-500" />
                  ) : (
                    <Utensils className="w-5 h-5 text-green-500" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{event.title}</p>
                    <p className="text-sm text-gray-500">
                      {event.type === 'workout' ? 'Träningspass' : 'Måltider'}
                    </p>
                  </div>
                  {event.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-300" />
                  )}
                </div>
              ))}
              {generateEvents(selectedDate).length === 0 && (
                <p className="text-gray-500 text-center py-4">Inga event denna dag</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
