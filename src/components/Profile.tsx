import { useState } from 'react';
import { 
  User, 
  Bell, 
  Moon, 
  Globe, 
  Ruler, 
  Weight,
  Target,
  ChevronRight,
  LogOut,
  Shield,
  HelpCircle,
  Dumbbell
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

function SettingItem({ 
  icon: Icon, 
  label, 
  value, 
  onClick,
  hasSwitch = false,
  switchValue = false,
  onSwitchChange
}: { 
  icon: React.ElementType; 
  label: string; 
  value?: string;
  onClick?: () => void;
  hasSwitch?: boolean;
  switchValue?: boolean;
  onSwitchChange?: (value: boolean) => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 rounded-xl bg-white border border-gray-100 hover:border-gray-200 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
          <Icon className="w-5 h-5 text-gray-600" />
        </div>
        <span className="font-medium text-gray-900">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {value && <span className="text-sm text-gray-500">{value}</span>}
        {hasSwitch ? (
          <Switch 
            checked={switchValue} 
            onCheckedChange={onSwitchChange}
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <ChevronRight className="w-5 h-5 text-gray-400" />
        )}
      </div>
    </button>
  );
}

export function Profile() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [metric, setMetric] = useState(true);

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Profil</h1>
          <p className="text-gray-500">Hantera dina inställningar</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900">Användare</h2>
              <p className="text-gray-500">user@example.com</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Weight className="w-4 h-4" />
                  78 kg
                </span>
                <span className="flex items-center gap-1">
                  <Ruler className="w-4 h-4" />
                  180 cm
                </span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Redigera
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-4 border border-gray-100 text-center">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Dumbbell className="w-5 h-5 text-orange-500" />
            </div>
            <p className="text-2xl font-bold text-gray-900">156</p>
            <p className="text-xs text-gray-500">Träningspass</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-gray-100 text-center">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Weight className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-2xl font-bold text-gray-900">-3.5</p>
            <p className="text-xs text-gray-500">kg sedan start</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-gray-100 text-center">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Target className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-2xl font-bold text-gray-900">12</p>
            <p className="text-xs text-gray-500">Dagar i rad</p>
          </div>
        </div>

        {/* Settings */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900 px-1">Inställningar</h3>
          
          <SettingItem
            icon={Bell}
            label="Notifikationer"
            hasSwitch
            switchValue={notifications}
            onSwitchChange={setNotifications}
          />
          
          <SettingItem
            icon={Moon}
            label="Mörkt läge"
            hasSwitch
            switchValue={darkMode}
            onSwitchChange={setDarkMode}
          />
          
          <SettingItem
            icon={Globe}
            label="Språk"
            value="Svenska"
          />
          
          <SettingItem
            icon={Ruler}
            label="Enheter"
            value={metric ? 'Metriska (kg, cm)' : 'Imperiala (lbs, ft)'}
            hasSwitch
            switchValue={metric}
            onSwitchChange={setMetric}
          />
          
          <SettingItem
            icon={Target}
            label="Dagliga mål"
            value="2,500 kcal"
          />
          
          <SettingItem
            icon={Shield}
            label="Integritet & säkerhet"
          />
          
          <SettingItem
            icon={HelpCircle}
            label="Hjälp & support"
          />
        </div>

        {/* Logout */}
        <Button 
          variant="outline" 
          className="w-full mt-6 text-red-600 border-red-200 hover:bg-red-50"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logga ut
        </Button>
      </div>
    </div>
  );
}
