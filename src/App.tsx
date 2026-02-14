import { useState, useEffect } from 'react';
import { Dumbbell } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Dashboard } from '@/components/Dashboard';
import { Workouts } from '@/components/Workouts';
import { Calendar } from '@/components/Calendar';
import { Nutrition } from '@/components/Nutrition';
import { Recipes } from '@/components/Recipes';
import { AICoach } from '@/components/AICoach';
import { RestTimer } from '@/components/Timer';
import { Profile } from '@/components/Profile';
import { ProgressPhotos } from '@/components/ProgressPhotos';
import { Integrations } from '@/components/Integrations';
import { Auth } from '@/components/Auth';
import { Toaster } from '@/components/ui/sonner';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-16 h-16 mx-auto mb-4">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl opacity-20 animate-pulse" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Dumbbell className="w-8 h-8 text-blue-500 animate-bounce" />
            </div>
          </div>
          <p className="text-slate-500 dark:text-slate-400">Laddar...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navbar 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        onAuthClick={() => setShowAuth(true)}
      />
      
      <main className="transition-opacity duration-300 pb-20 md:pb-0">
        {activeTab === 'dashboard' && <Dashboard onTabChange={setActiveTab} />}
        {activeTab === 'workouts' && <Workouts onProgramSelected={() => setActiveTab('dashboard')} />}
        {activeTab === 'calendar' && <Calendar />}
        {activeTab === 'nutrition' && <Nutrition />}
        {activeTab === 'recipes' && <Recipes />}
        {activeTab === 'coach' && <AICoach />}
        {activeTab === 'timer' && <RestTimer />}
        {activeTab === 'profile' && <Profile />}
        {activeTab === 'progress' && <ProgressPhotos />}
        {activeTab === 'integrations' && <Integrations />}
      </main>

      <Auth isOpen={showAuth} onClose={() => setShowAuth(false)} />

      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#fff',
            color: '#1f2937',
            border: '1px solid #e5e7eb',
          },
        }}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
