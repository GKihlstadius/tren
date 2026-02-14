import { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Plus, 
  Minus,
  Volume2,
  VolumeX,
  Timer,
  Bell
} from 'lucide-react';


const PRESET_TIMES = [
  { label: '30s', seconds: 30, color: 'bg-blue-500' },
  { label: '45s', seconds: 45, color: 'bg-green-500' },
  { label: '60s', seconds: 60, color: 'bg-yellow-500' },
  { label: '90s', seconds: 90, color: 'bg-orange-500' },
  { label: '2m', seconds: 120, color: 'bg-red-500' },
  { label: '3m', seconds: 180, color: 'bg-purple-500' },
  { label: '5m', seconds: 300, color: 'bg-pink-500' },
];

export function RestTimer() {
  const [timeLeft, setTimeLeft] = useState(60);
  const [initialTime, setInitialTime] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showComplete, setShowComplete] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Create audio context for beep sound
    const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    
    const playBeep = () => {
      if (!soundEnabled) return;
      
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    };

    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsActive(false);
            setShowComplete(true);
            playBeep();
            return 0;
          }
          // Beep at last 3 seconds
          if (prev <= 4 && prev > 1) {
            playBeep();
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, timeLeft, soundEnabled]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = () => setIsActive(true);
  const pauseTimer = () => setIsActive(false);
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(initialTime);
    setShowComplete(false);
  };

  const setPresetTime = (seconds: number) => {
    setIsActive(false);
    setInitialTime(seconds);
    setTimeLeft(seconds);
    setShowComplete(false);
  };

  const adjustTime = (amount: number) => {
    setIsActive(false);
    setTimeLeft((prev) => Math.max(5, prev + amount));
    setInitialTime((prev) => Math.max(5, prev + amount));
    setShowComplete(false);
  };

  const progress = ((initialTime - timeLeft) / initialTime) * 100;

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Vila-timer</h1>
          <p className="text-gray-500">Håll koll på vilan mellan set</p>
        </div>

        {/* Timer Display */}
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg mb-6">
          {/* Progress Ring */}
          <div className="relative w-64 h-64 mx-auto mb-6">
            <svg className="w-full h-full transform -rotate-90">
              {/* Background circle */}
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke="#e5e7eb"
                strokeWidth="12"
                fill="none"
              />
              {/* Progress circle */}
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke={timeLeft <= 10 ? '#ef4444' : '#f97316'}
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 120}`}
                strokeDashoffset={`${2 * Math.PI * 120 * (1 - progress / 100)}`}
                className="transition-all duration-1000 ease-linear"
              />
            </svg>
            
            {/* Time Display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {showComplete ? (
                <div className="text-center">
                  <Bell className="w-12 h-12 text-green-500 mx-auto mb-2 animate-bounce" />
                  <p className="text-xl font-bold text-gray-900">Klar!</p>
                </div>
              ) : (
                <>
                  <span className={`text-6xl font-mono font-bold ${
                    timeLeft <= 10 ? 'text-red-500' : 'text-gray-900'
                  }`}>
                    {formatTime(timeLeft)}
                  </span>
                  <span className="text-sm text-gray-400 mt-2">
                    {isActive ? 'Pågår...' : 'Pausad'}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => adjustTime(-5)}
              className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <Minus className="w-5 h-5 text-gray-600" />
            </button>
            
            {isActive ? (
              <button
                onClick={pauseTimer}
                className="w-16 h-16 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center transition-colors shadow-lg shadow-orange-500/30"
              >
                <Pause className="w-8 h-8 text-white" />
              </button>
            ) : (
              <button
                onClick={startTimer}
                className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center transition-colors shadow-lg shadow-green-500/30"
              >
                <Play className="w-8 h-8 text-white ml-1" />
              </button>
            )}
            
            <button
              onClick={() => adjustTime(5)}
              className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <Plus className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Reset & Sound */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <button
              onClick={resetTimer}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Återställ
            </button>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${
                soundEnabled ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              Ljud
            </button>
          </div>
        </div>

        {/* Preset Times */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Förinställda tider</h3>
          <div className="grid grid-cols-4 gap-2">
            {PRESET_TIMES.map((preset) => (
              <button
                key={preset.seconds}
                onClick={() => setPresetTime(preset.seconds)}
                className={`py-3 px-2 rounded-xl text-sm font-medium transition-all ${
                  initialTime === preset.seconds
                    ? `${preset.color} text-white shadow-md`
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 bg-blue-50 rounded-2xl p-4 border border-blue-100">
          <div className="flex items-start gap-3">
            <Timer className="w-5 h-5 text-blue-500 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 mb-1">Tips för vilan</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• 30-60s för isolationsövningar</li>
                <li>• 60-90s för komplexa övningar</li>
                <li>• 2-3 min för tunga lyft</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
