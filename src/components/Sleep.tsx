import { useState } from 'react';
import { 
  Moon, 
  Sun, 
  Clock, 
  ChevronLeft,
  ChevronRight,
  Plus,
  Target,
  Zap,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface SleepEntry {
  id: string;
  date: string;
  bedtime: string;
  wakeTime: string;
  duration: number; // minutes
  quality: 1 | 2 | 3 | 4 | 5;
  notes: string;
}

const QUALITY_LABELS = {
  1: 'Mycket dålig',
  2: 'Dålig',
  3: 'Okej',
  4: 'Bra',
  5: 'Utmärkt'
};

const QUALITY_COLORS = {
  1: 'bg-red-500',
  2: 'bg-orange-500',
  3: 'bg-yellow-500',
  4: 'bg-green-500',
  5: 'bg-emerald-500'
};

// Mock sleep data
const mockSleepData: SleepEntry[] = [
  { id: '1', date: '2026-02-13', bedtime: '22:30', wakeTime: '06:30', duration: 480, quality: 4, notes: 'Bra sömn' },
  { id: '2', date: '2026-02-12', bedtime: '23:00', wakeTime: '06:45', duration: 405, quality: 3, notes: '' },
  { id: '3', date: '2026-02-11', bedtime: '22:00', wakeTime: '06:00', duration: 480, quality: 5, notes: 'Utmärkt!' },
  { id: '4', date: '2026-02-10', bedtime: '23:30', wakeTime: '07:00', duration: 450, quality: 3, notes: '' },
  { id: '5', date: '2026-02-09', bedtime: '22:15', wakeTime: '06:15', duration: 480, quality: 4, notes: '' },
  { id: '6', date: '2026-02-08', bedtime: '00:00', wakeTime: '07:30', duration: 450, quality: 2, notes: 'Somnade sent' },
  { id: '7', date: '2026-02-07', bedtime: '21:30', wakeTime: '06:00', duration: 510, quality: 5, notes: 'Tidigt i säng' },
];

export function Sleep() {
  const [sleepData, setSleepData] = useState<SleepEntry[]>(mockSleepData);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [newEntry, setNewEntry] = useState<Partial<SleepEntry>>({
    quality: 3,
    notes: ''
  });

  // Calculate stats
  const avgDuration = sleepData.reduce((acc, entry) => acc + entry.duration, 0) / sleepData.length;
  const avgQuality = sleepData.reduce((acc, entry) => acc + entry.quality, 0) / sleepData.length;
  const totalSleepThisWeek = sleepData.slice(0, 7).reduce((acc, entry) => acc + entry.duration, 0);

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const calculateDuration = (bedtime: string, wakeTime: string) => {
    const [bedHours, bedMins] = bedtime.split(':').map(Number);
    const [wakeHours, wakeMins] = wakeTime.split(':').map(Number);
    
    let duration = (wakeHours * 60 + wakeMins) - (bedHours * 60 + bedMins);
    if (duration < 0) duration += 24 * 60; // Crossed midnight
    
    return duration;
  };

  const handleAddEntry = () => {
    if (newEntry.bedtime && newEntry.wakeTime) {
      const duration = calculateDuration(newEntry.bedtime, newEntry.wakeTime);
      const entry: SleepEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
        bedtime: newEntry.bedtime,
        wakeTime: newEntry.wakeTime,
        duration,
        quality: (newEntry.quality || 3) as 1 | 2 | 3 | 4 | 5,
        notes: newEntry.notes || ''
      };
      setSleepData([entry, ...sleepData]);
      setShowAddDialog(false);
      setNewEntry({ quality: 3, notes: '' });
    }
  };

  const getSleepQualityForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return sleepData.find(entry => entry.date === dateStr);
  };

  // Generate calendar days
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDay = firstDay.getDay() || 7;

  const weekDays = ['Mån', 'Tis', 'Ons', 'Tor', 'Fre', 'Lör', 'Sön'];
  const monthName = selectedDate.toLocaleDateString('sv-SE', { month: 'long', year: 'numeric' });

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1 flex items-center gap-2">
              <Moon className="w-8 h-8 text-indigo-500" />
              Sömn
            </h1>
            <p className="text-gray-500">Tracka din sömn för bättre återhämtning</p>
          </div>
          <Button className="btn-primary" onClick={() => setShowAddDialog(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Logga sömn
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-indigo-500" />
              <span className="text-sm text-gray-500">Snitt sömn</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{formatDuration(Math.round(avgDuration))}</p>
            <p className="text-xs text-gray-400">Senaste 7 dagarna</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-green-500" />
              <span className="text-sm text-gray-500">Sömnkvalitet</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{avgQuality.toFixed(1)}/5</p>
            <p className="text-xs text-gray-400">Snittbetyg</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              <span className="text-sm text-gray-500">Denna vecka</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{formatDuration(totalSleepThisWeek)}</p>
            <p className="text-xs text-gray-400">Totalt</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <Sun className="w-5 h-5 text-orange-500" />
              <span className="text-sm text-gray-500">Mål</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">8h</p>
            <p className="text-xs text-gray-400">Per natt</p>
          </div>
        </div>

        {/* Sleep Quality Chart */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Sömnkvalitet (senaste 7 dagarna)</h3>
          <div className="flex items-end gap-2 h-32">
            {sleepData.slice(0, 7).reverse().map((entry) => (
              <div key={entry.id} className="flex-1 flex flex-col items-center">
                <div 
                  className={`w-full rounded-t-lg transition-all ${QUALITY_COLORS[entry.quality]}`}
                  style={{ height: `${(entry.quality / 5) * 100}%` }}
                />
                <span className="text-xs text-gray-400 mt-2">
                  {new Date(entry.date).toLocaleDateString('sv-SE', { weekday: 'narrow' })}
                </span>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-400">
            <span>Mycket dålig</span>
            <span>Utmärkt</span>
          </div>
        </div>

        {/* Calendar */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-6">
          {/* Calendar Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <button
              onClick={() => setSelectedDate(new Date(year, month - 1, 1))}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h2 className="text-lg font-semibold text-gray-900 capitalize">{monthName}</h2>
            <button
              onClick={() => setSelectedDate(new Date(year, month + 1, 1))}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Week Days */}
          <div className="grid grid-cols-7 border-b border-gray-100">
            {weekDays.map((day) => (
              <div key={day} className="py-2 text-center text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7">
            {Array.from({ length: startingDay - 1 }).map((_, i) => (
              <div key={`empty-${i}`} className="min-h-[80px] border-b border-r border-gray-100 bg-gray-50/50" />
            ))}

            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const date = new Date(year, month, day);
              const sleepEntry = getSleepQualityForDate(date);
              const isToday = date.toDateString() === new Date().toDateString();

              return (
                <div 
                  key={day}
                  className={`min-h-[80px] p-2 border-b border-r border-gray-100 ${
                    isToday ? 'bg-indigo-50' : ''
                  }`}
                >
                  <span className={`text-sm font-medium ${isToday ? 'text-indigo-600' : 'text-gray-700'}`}>
                    {day}
                  </span>
                  {sleepEntry && (
                    <div className="mt-1">
                      <div className={`w-6 h-6 rounded-full ${QUALITY_COLORS[sleepEntry.quality]} flex items-center justify-center`}>
                        <Moon className="w-3 h-3 text-white" />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{formatDuration(sleepEntry.duration)}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Sleep Entries */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Senaste sömnloggar</h3>
          <div className="space-y-3">
            {sleepData.slice(0, 5).map((entry) => (
              <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg ${QUALITY_COLORS[entry.quality]} flex items-center justify-center`}>
                    <Moon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {new Date(entry.date).toLocaleDateString('sv-SE', { 
                        weekday: 'long', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </p>
                    <p className="text-sm text-gray-500">
                      {entry.bedtime} - {entry.wakeTime} • {QUALITY_LABELS[entry.quality]}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{formatDuration(entry.duration)}</p>
                  {entry.notes && <p className="text-xs text-gray-400">{entry.notes}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sleep Tips */}
        <div className="mt-6 bg-indigo-50 rounded-2xl p-5 border border-indigo-100">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-indigo-500 mt-0.5" />
            <div>
              <h4 className="font-medium text-indigo-900 mb-2">Tips för bättre sömn</h4>
              <ul className="text-sm text-indigo-700 space-y-1">
                <li>• Sova 7-9 timmar per natt för optimal återhämtning</li>
                <li>• Undvik skärmar 1 timme innan läggdags</li>
                <li>• Håll sovrummet svalt (18-20°C)</li>
                <li>• Ha en konsekvent sömnrutin</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Add Sleep Dialog */}
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Logga sömn</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Läggdags</label>
                  <Input
                    type="time"
                    value={newEntry.bedtime || ''}
                    onChange={(e) => setNewEntry({ ...newEntry, bedtime: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Vaknar</label>
                  <Input
                    type="time"
                    value={newEntry.wakeTime || ''}
                    onChange={(e) => setNewEntry({ ...newEntry, wakeTime: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Sömnkvalitet</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((quality) => (
                    <button
                      key={quality}
                      onClick={() => setNewEntry({ ...newEntry, quality: quality as 1 | 2 | 3 | 4 | 5 })}
                      className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
                        newEntry.quality === quality
                          ? `${QUALITY_COLORS[quality as 1 | 2 | 3 | 4 | 5]} text-white`
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {quality}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  {newEntry.quality ? QUALITY_LABELS[newEntry.quality] : 'Välj kvalitet'}
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Anteckningar (valfritt)</label>
                <Input
                  placeholder="T.ex. somnade snabbt, vaknade en gång..."
                  value={newEntry.notes || ''}
                  onChange={(e) => setNewEntry({ ...newEntry, notes: e.target.value })}
                />
              </div>

              {newEntry.bedtime && newEntry.wakeTime && (
                <div className="p-3 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-600">
                    Total sömntid: <span className="font-semibold text-gray-900">
                      {formatDuration(calculateDuration(newEntry.bedtime, newEntry.wakeTime))}
                    </span>
                  </p>
                </div>
              )}

              <Button 
                className="w-full btn-primary" 
                onClick={handleAddEntry}
                disabled={!newEntry.bedtime || !newEntry.wakeTime}
              >
                Spara
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
