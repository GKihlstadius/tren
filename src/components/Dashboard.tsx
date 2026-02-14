import { useEffect, useState } from 'react';
import {
  Flame,
  Droplets,
  Target,
  TrendingUp,
  Calendar,
  ChevronRight,
  Plus,
  Timer,
  Bot,
  Camera,
  Link2,
  Trophy,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { allWorkoutPrograms } from '@/data/workoutPrograms';
import { useAuth } from '@/contexts/AuthContext';
import { WorkoutLog } from './WorkoutLog';
import { TodaysWorkout } from './TodaysWorkout';
import { getMealLogs, getWorkoutLogs } from '@/lib/firebase';

interface DashboardProps {
  onTabChange: (tab: string) => void;
}

function CircularProgress({ 
  value, 
  max, 
  size = 100, 
  strokeWidth = 8, 
  color = '#3b82f6',
  icon: Icon,
  label,
  sublabel
}: { 
  value: number; 
  max: number; 
  size?: number; 
  strokeWidth?: number;
  color?: string;
  icon?: React.ElementType;
  label: string;
  sublabel: string;
}) {
  const percentage = Math.min((value / max) * 100, 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#e2e8f0"
            strokeWidth={strokeWidth}
            fill="none"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {Icon && <Icon className="w-5 h-5 mb-1" style={{ color }} />}
          <span className="text-xl font-bold text-slate-900 dark:text-slate-100">{Math.round(percentage)}%</span>
        </div>
      </div>
      <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">{label}</p>
      <p className="text-xs text-slate-500">{sublabel}</p>
    </div>
  );
}

export function Dashboard({ onTabChange }: DashboardProps) {
  const [greeting, setGreeting] = useState('');
  const [mounted, setMounted] = useState(false);
  const [showWorkoutLog, setShowWorkoutLog] = useState(false);
  const { user, userProfile, isAuthenticated } = useAuth();
  const [todayNutrition, setTodayNutrition] = useState({ calories: 0, protein: 0, carbs: 0, fat: 0 });
  const [weeklyWorkouts, setWeeklyWorkouts] = useState(0);

  const selectedProgram = userProfile?.activeProgram?.programId || '5';

  useEffect(() => {
    setMounted(true);
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('God morgon');
    else if (hour < 18) setGreeting('God eftermiddag');
    else setGreeting('God kväll');
  }, []);

  // Fetch today's nutrition and this week's workouts
  useEffect(() => {
    if (!user) return;
    const fetchDashboardData = async () => {
      // Today's meals
      const { meals } = await getMealLogs(user.uid, new Date());
      if (meals.length > 0) {
        const totals = meals.reduce((acc, meal) => ({
          calories: acc.calories + (meal.calories || 0),
          protein: acc.protein + (meal.protein || 0),
          carbs: acc.carbs + (meal.carbs || 0),
          fat: acc.fat + (meal.fat || 0),
        }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
        setTodayNutrition(totals);
      }
      // This week's workouts
      const startOfWeek = new Date();
      startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay() + 1);
      startOfWeek.setHours(0, 0, 0, 0);
      const { logs } = await getWorkoutLogs(user.uid, 20);
      const weekLogs = logs.filter(log => {
        const logDate = log.date?.toDate?.() || new Date(0);
        return logDate >= startOfWeek;
      });
      setWeeklyWorkouts(weekLogs.length);
    };
    fetchDashboardData();
  }, [user]);

  const today = new Date();
  const dayName = today.toLocaleDateString('sv-SE', { weekday: 'long' });
  const dateString = today.toLocaleDateString('sv-SE', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  // Get today's workout from selected program
  const activeProgram = allWorkoutPrograms.find(p => p.id === selectedProgram);
  const todayWorkout = activeProgram?.weeklyPlan.find(
    d => d.day.toLowerCase().includes(dayName.toLowerCase())
  );

  const quickActions = [
    { 
      icon: Plus, 
      title: 'Logga måltid', 
      subtitle: 'Spåra ditt intag',
      color: 'bg-gradient-to-br from-green-500 to-emerald-600',
      onClick: () => onTabChange('nutrition')
    },
    { 
      icon: Timer, 
      title: 'Vila-timer', 
      subtitle: 'Starta nedräkning',
      color: 'bg-gradient-to-br from-orange-500 to-red-500',
      onClick: () => onTabChange('timer')
    },
    { 
      icon: Bot, 
      title: 'Fråga AI Coach', 
      subtitle: 'Få personlig hjälp',
      color: 'bg-gradient-to-br from-purple-500 to-violet-600',
      onClick: () => onTabChange('coach')
    },
    { 
      icon: Camera, 
      title: 'Progress', 
      subtitle: 'Foton & mätningar',
      color: 'bg-gradient-to-br from-pink-500 to-rose-500',
      onClick: () => onTabChange('progress')
    },
    { 
      icon: Link2, 
      title: 'Integrationer', 
      subtitle: 'Anslut appar',
      color: 'bg-gradient-to-br from-slate-500 to-slate-600',
      onClick: () => onTabChange('integrations')
    },
  ];

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Welcome Section */}
        <div className={`transition-all duration-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                {greeting}! {isAuthenticated && user?.displayName ? `${user.displayName.split(' ')[0]}` : ''}
              </h1>
              <p className="text-slate-500 capitalize">
                {dayName}, {dateString}
              </p>
            </div>
            {isAuthenticated && userProfile && (
              <div className="hidden sm:flex items-center gap-3 bg-white dark:bg-slate-800 rounded-2xl px-4 py-2 shadow-sm border border-slate-100 dark:border-slate-700">
                <Trophy className="w-5 h-5 text-yellow-500" />
                <div className="text-right">
                  <p className="text-xs text-slate-500">Totala pass</p>
                  <p className="font-bold text-slate-900 dark:text-slate-100">{userProfile.stats?.totalWorkouts || 0}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-500 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700">
            <CircularProgress
              value={todayNutrition.calories}
              max={2500}
              icon={Flame}
              label="Kalorier"
              sublabel={`${todayNutrition.calories.toLocaleString()} / 2,500`}
              color="#3b82f6"
            />
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700">
            <CircularProgress
              value={todayNutrition.protein}
              max={180}
              icon={Target}
              label="Protein"
              sublabel={`${Math.round(todayNutrition.protein)}g / 180g`}
              color="#10b981"
            />
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700">
            <CircularProgress
              value={todayNutrition.carbs}
              max={300}
              icon={Droplets}
              label="Kolhydrater"
              sublabel={`${Math.round(todayNutrition.carbs)}g / 300g`}
              color="#06b6d4"
            />
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700">
            <CircularProgress
              value={todayNutrition.fat}
              max={80}
              icon={Flame}
              label="Fett"
              sublabel={`${Math.round(todayNutrition.fat)}g / 80g`}
              color="#8b5cf6"
            />
          </div>
        </div>

        {/* Today's Workout */}
        <div className={`transition-all duration-500 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <TodaysWorkout 
            onStartWorkout={() => setShowWorkoutLog(true)}
            onTabChange={onTabChange}
          />
        </div>

        {/* Quick Actions */}
        <div className={`transition-all duration-500 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Snabbåtkomst</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.title}
                  onClick={action.onClick}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 text-left"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center mb-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">{action.title}</h3>
                  <p className="text-sm text-slate-500">{action.subtitle}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Weekly Progress */}
        <div className={`transition-all duration-500 delay-400 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Veckans framsteg</h2>
            <Button variant="ghost" size="sm" onClick={() => onTabChange('calendar')}>
              Se kalender <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-slate-500">Träningspass denna vecka</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {weeklyWorkouts} / 5
                </p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-teal-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <Progress
              value={Math.min((weeklyWorkouts / 5) * 100, 100)}
              className="h-2"
            />
            <p className="text-sm text-slate-500 mt-3">
              {userProfile?.stats?.currentStreak ? (
                `Du har en streak på ${userProfile.stats.currentStreak} dagar!`
              ) : (
                'Börja bygga din streak idag!'
              )}
            </p>
          </div>
        </div>

        {/* Programs Preview */}
        <div className={`transition-all duration-500 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Populära program</h2>
            <Button variant="ghost" size="sm" onClick={() => onTabChange('workouts')}>
              Se alla <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {allWorkoutPrograms.slice(0, 3).map((program) => (
              <button
                key={program.id}
                onClick={() => onTabChange('workouts')}
                className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 text-left"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    program.difficulty === 'BEGINNER' ? 'bg-green-100 text-green-700' :
                    program.difficulty === 'INTERMEDIATE' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {program.difficulty}
                  </span>
                  <span className="text-xs text-slate-500">{program.frequency}</span>
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">{program.name}</h3>
                <p className="text-sm text-slate-500 line-clamp-2">{program.description}</p>
                <div className="flex items-center gap-2 mt-3 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" />
                  {program.duration}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Workout Log Modal */}
      <WorkoutLog
        isOpen={showWorkoutLog}
        onClose={() => setShowWorkoutLog(false)}
        programId={activeProgram?.id}
        programName={activeProgram?.name}
        dayName={todayWorkout?.focus}
        exercises={todayWorkout?.exercises}
      />
    </div>
  );
}

export default Dashboard;
