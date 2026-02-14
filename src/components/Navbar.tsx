import { useState, useEffect } from 'react';
import { 
  Dumbbell, 
  Home, 
  Calendar, 
  Utensils, 
  ChefHat,
  Bot,
  Timer,
  User,
  Menu,
  X,
  Sun,
  Moon,
  Camera,
  Link2,
  LogIn,
  LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { logOut } from '@/lib/firebase';
import { toast } from 'sonner';

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onAuthClick: () => void;
}

export function Navbar({ activeTab, onTabChange, onAuthClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    const { error } = await logOut();
    if (error) {
      toast.error('Utloggning misslyckades');
    } else {
      toast.success('Du är utloggad');
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Hem', icon: Home },
    { id: 'workouts', label: 'Träning', icon: Dumbbell },
    { id: 'calendar', label: 'Kalender', icon: Calendar },
    { id: 'nutrition', label: 'Kost', icon: Utensils },
    { id: 'recipes', label: 'Recept', icon: ChefHat },
    { id: 'progress', label: 'Progress', icon: Camera },
    { id: 'coach', label: 'AI Coach', icon: Bot },
    { id: 'timer', label: 'Timer', icon: Timer },
    { id: 'integrations', label: 'Integrationer', icon: Link2 },
    { id: 'profile', label: 'Profil', icon: User },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl shadow-sm' 
          : 'bg-transparent'
      }`}
    >
      <div className="section-container">
        <div className="flex items-center h-16">
          {/* Desktop Navigation - Centered */}
          <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center gap-2 ml-auto">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
              title={theme === 'light' ? 'Växla till mörkt läge' : 'Växla till ljust läge'}
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5 text-yellow-400" />
              )}
            </button>

            {/* Auth Button */}
            {isAuthenticated ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-slate-600 dark:text-slate-400"
              >
                <LogOut className="w-4 h-4 mr-1" />
                {user?.displayName?.split(' ')[0] || 'Logga ut'}
              </Button>
            ) : (
              <Button
                variant="default"
                size="sm"
                onClick={onAuthClick}
                className="bg-gradient-to-r from-blue-500 to-teal-500"
              >
                <LogIn className="w-4 h-4 mr-1" />
                Logga in
              </Button>
            )}
          </div>

          {/* Mobile: Home Button */}
          <button
            onClick={() => onTabChange('dashboard')}
            className="lg:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Home className="w-6 h-6 text-slate-700 dark:text-slate-300" />
          </button>

          {/* Mobile: Menu Button - pushed to right */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ml-auto"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-slate-700 dark:text-slate-300" />
            ) : (
              <Menu className="w-6 h-6 text-slate-700 dark:text-slate-300" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 animate-slide-up">
          <div className="section-container py-4 space-y-1">
            {/* Mobile Theme Toggle */}
            <button
              onClick={() => {
                toggleTheme();
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-5 h-5" />
                  Mörkt läge
                </>
              ) : (
                <>
                  <Sun className="w-5 h-5 text-yellow-400" />
                  Ljust läge
                </>
              )}
            </button>

            <div className="border-t border-slate-100 dark:border-slate-800 my-2" />

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              );
            })}
            
            {/* Mobile Auth Button */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 mt-2">
              {isAuthenticated ? (
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30"
                >
                  <LogOut className="w-5 h-5" />
                  Logga ut
                </button>
              ) : (
                <button
                  onClick={() => {
                    onAuthClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/30"
                >
                  <LogIn className="w-5 h-5" />
                  Logga in
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
