import { useState } from 'react';
import { 
  Link, 
  Smartphone, 
  Watch, 
  Activity,
  Check,
  RefreshCw,
  Settings,
  Info,
  Calendar,
  Heart,
  Footprints,
  Flame
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface Integration {
  id: string;
  name: string;
  icon: React.ElementType;
  iconColor: string;
  bgColor: string;
  description: string;
  isConnected: boolean;
  lastSync?: string;
  dataTypes: string[];
}

interface SyncSetting {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  icon: React.ElementType;
}

const INITIAL_INTEGRATIONS: Integration[] = [
  {
    id: 'apple-health',
    name: 'Apple Health',
    icon: Heart,
    iconColor: 'text-red-500',
    bgColor: 'bg-red-100',
    description: 'Synka träningsdata, steg, hjärtfrekvens och mer',
    isConnected: false,
    dataTypes: ['Träningspass', 'Steg', 'Kalorier', 'Hjärtfrekvens']
  },
  {
    id: 'google-fit',
    name: 'Google Fit',
    icon: Activity,
    iconColor: 'text-blue-500',
    bgColor: 'bg-blue-100',
    description: 'Synka aktiviteter, steg och träningsdata',
    isConnected: true,
    lastSync: '2 minuter sedan',
    dataTypes: ['Träningspass', 'Steg', 'Kalorier']
  },
  {
    id: 'apple-watch',
    name: 'Apple Watch',
    icon: Watch,
    iconColor: 'text-gray-700',
    bgColor: 'bg-gray-100',
    description: 'Synka träningspass och aktiviteter från klockan',
    isConnected: false,
    dataTypes: ['Träningspass', 'Steg', 'Kalorier', 'Hjärtfrekvens']
  },
  {
    id: 'garmin',
    name: 'Garmin Connect',
    icon: Activity,
    iconColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    description: 'Synka löpning, cykling och andra aktiviteter',
    isConnected: false,
    dataTypes: ['Träningspass', 'GPS-rutter', 'Hjärtfrekvens']
  },
  {
    id: 'fitbit',
    name: 'Fitbit',
    icon: Activity,
    iconColor: 'text-teal-500',
    bgColor: 'bg-teal-100',
    description: 'Synka steg, sömn och träningsdata',
    isConnected: false,
    dataTypes: ['Steg', 'Sömn', 'Kalorier', 'Hjärtfrekvens']
  },
  {
    id: 'myfitnesspal',
    name: 'MyFitnessPal',
    icon: Flame,
    iconColor: 'text-blue-400',
    bgColor: 'bg-blue-50',
    description: 'Synka kaloriintag och näringsdata',
    isConnected: false,
    dataTypes: ['Kalorier', 'Makronutrienter']
  },
];

const INITIAL_SYNC_SETTINGS: SyncSetting[] = [
  {
    id: 'workouts',
    name: 'Träningspass',
    description: 'Synka alla träningspass automatiskt',
    enabled: true,
    icon: Activity
  },
  {
    id: 'steps',
    name: 'Steg',
    description: 'Synka dagligt stegantal',
    enabled: true,
    icon: Footprints
  },
  {
    id: 'calories',
    name: 'Kalorier',
    description: 'Synka förbrukade kalorier',
    enabled: true,
    icon: Flame
  },
  {
    id: 'heart-rate',
    name: 'Hjärtfrekvens',
    description: 'Synka hjärtfrekvensdata under träning',
    enabled: false,
    icon: Heart
  },
];

export function Integrations() {
  const [integrations, setIntegrations] = useState<Integration[]>(INITIAL_INTEGRATIONS);
  const [syncSettings, setSyncSettings] = useState<SyncSetting[]>(INITIAL_SYNC_SETTINGS);
  const [showSettings, setShowSettings] = useState(false);
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
  const [showConnectDialog, setShowConnectDialog] = useState(false);

  const handleToggleConnection = (id: string) => {
    setIntegrations(integrations.map(int => {
      if (int.id === id) {
        if (!int.isConnected) {
          setSelectedIntegration(int);
          setShowConnectDialog(true);
        }
        return { ...int, isConnected: !int.isConnected, lastSync: int.isConnected ? undefined : 'Just nu' };
      }
      return int;
    }));
  };

  const handleToggleSyncSetting = (id: string) => {
    setSyncSettings(syncSettings.map(setting => 
      setting.id === id ? { ...setting, enabled: !setting.enabled } : setting
    ));
  };

  const handleSyncAll = () => {
    setIntegrations(integrations.map(int => 
      int.isConnected ? { ...int, lastSync: 'Just nu' } : int
    ));
  };

  const connectedCount = integrations.filter(i => i.isConnected).length;

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1 flex items-center gap-2">
              <Link className="w-8 h-8 text-orange-500" />
              Integrationer
            </h1>
            <p className="text-gray-500">Synka med dina favoritappar</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSyncAll}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Synka allt
            </Button>
            <Button variant="outline" onClick={() => setShowSettings(true)}>
              <Settings className="w-4 h-4 mr-2" />
              Inställningar
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm mb-1">Anslutna appar</p>
              <p className="text-3xl font-bold">{connectedCount} / {integrations.length}</p>
            </div>
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <Smartphone className="w-8 h-8 text-white" />
            </div>
          </div>
          <div className="mt-4 flex gap-4 text-sm text-orange-100">
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4" />
              Senaste synk: 2 minuter sedan
            </span>
          </div>
        </div>

        {/* Calendar Sync Section */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Calendar className="w-6 h-6 text-blue-500" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">Kalendersynkning</h3>
                <Switch checked={true} />
              </div>
              <p className="text-sm text-gray-500 mb-3">
                Synka dina träningspass automatiskt till din telefons kalender
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
                  iPhone Kalender
                </span>
                <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-medium">
                  Google Kalender
                </span>
                <span className="px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-xs font-medium">
                  Outlook
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Health Apps */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900 px-1">Hälsa & Fitness</h3>
          {integrations.map((integration) => {
            const Icon = integration.icon;
            return (
              <div 
                key={integration.id}
                className={`bg-white rounded-2xl p-5 border transition-all ${
                  integration.isConnected ? 'border-green-200' : 'border-gray-100'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${integration.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${integration.iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-gray-900">{integration.name}</h4>
                      <Switch 
                        checked={integration.isConnected}
                        onCheckedChange={() => handleToggleConnection(integration.id)}
                      />
                    </div>
                    <p className="text-sm text-gray-500 mb-2">{integration.description}</p>
                    
                    {integration.isConnected && (
                      <>
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {integration.dataTypes.map((type) => (
                            <span 
                              key={type}
                              className="px-2 py-0.5 bg-green-50 text-green-600 rounded-md text-xs"
                            >
                              {type}
                            </span>
                          ))}
                        </div>
                        <p className="text-xs text-gray-400">
                          Senaste synk: {integration.lastSync}
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-blue-50 rounded-2xl p-5 border border-blue-100">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-500 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 mb-1">Om integrationer</h4>
              <p className="text-sm text-blue-700">
                När du ansluter en app synkas din data automatiskt. Du kan när som helst 
                välja vilken data som ska synkas i inställningarna.
              </p>
            </div>
          </div>
        </div>

        {/* Sync Settings Dialog */}
        <Dialog open={showSettings} onOpenChange={setShowSettings}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Synkroniseringsinställningar</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-sm text-gray-500">
                Välj vilken data som ska synkas automatiskt
              </p>
              <div className="space-y-3">
                {syncSettings.map((setting) => {
                  const Icon = setting.icon;
                  return (
                    <div 
                      key={setting.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{setting.name}</p>
                          <p className="text-xs text-gray-500">{setting.description}</p>
                        </div>
                      </div>
                      <Switch 
                        checked={setting.enabled}
                        onCheckedChange={() => handleToggleSyncSetting(setting.id)}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Connect Dialog */}
        <Dialog open={showConnectDialog} onOpenChange={setShowConnectDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Anslut {selectedIntegration?.name}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="text-center py-4">
                {selectedIntegration && (
                  <div className={`w-20 h-20 ${selectedIntegration.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                    <selectedIntegration.icon className={`w-10 h-10 ${selectedIntegration.iconColor}`} />
                  </div>
                )}
                <p className="text-gray-600">
                  Gym Janne vill komma åt följande data från {selectedIntegration?.name}:
                </p>
              </div>
              
              <div className="space-y-2">
                {selectedIntegration?.dataTypes.map((type) => (
                  <div key={type} className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">{type}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setShowConnectDialog(false)}
                >
                  Avbryt
                </Button>
                <Button 
                  className="flex-1 btn-primary"
                  onClick={() => setShowConnectDialog(false)}
                >
                  <Check className="w-4 h-4 mr-2" />
                  Tillåt
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
