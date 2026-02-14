import { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Dumbbell, 
  Apple, 
  TrendingUp,
  Lightbulb,
  ChevronRight,
  RefreshCw,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { getWorkoutLogs, type WorkoutLog } from '@/lib/firebase';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface Suggestion {
  icon: React.ElementType;
  title: string;
  description: string;
  prompt: string;
}

const SUGGESTIONS: Suggestion[] = [
  {
    icon: Dumbbell,
    title: 'Träningsplan',
    description: 'Få en personlig plan för idag',
    prompt: 'Vilket träningspass ska jag göra idag baserat på mina mål?'
  },
  {
    icon: Apple,
    title: 'Måltidsförslag',
    description: 'Högt protein, lågt fett',
    prompt: 'Ge mig ett förslag på en måltid med högt protein och lågt fett'
  },
  {
    icon: TrendingUp,
    title: 'Progressanalys',
    description: 'Se hur du utvecklas',
    prompt: 'Hur går det med min träningsprogress?'
  },
  {
    icon: Lightbulb,
    title: 'Träningstips',
    description: 'Förbättra din teknik',
    prompt: 'Ge mig tips på hur jag kan förbättra min bänkpress'
  }
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    role: 'assistant',
    content: 'Hej! Jag är din AI Coach. Jag kan hjälpa dig med träningsplaner, kostråd, tekniktips och mycket mer. Vad kan jag hjälpa dig med idag?',
    timestamp: new Date()
  }
];

// Generate personalized AI responses based on user data
function generateAIResponse(input: string, userProfile: any, workoutLogs: WorkoutLog[]): string {
  const lowerInput = input.toLowerCase();
  const totalWorkouts = workoutLogs.length;
  const activeProgram = userProfile?.activeProgram;
  
  // Get stats from recent workouts
  const recentLogs = workoutLogs.slice(0, 7);
  const thisWeekWorkouts = recentLogs.filter(log => {
    const logDate = log.date?.toDate?.() || new Date(0);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return logDate >= weekAgo;
  }).length;
  
  // Personalize responses based on actual data
  if (lowerInput.includes('träning') || lowerInput.includes('pass') || lowerInput.includes('workout')) {
    if (activeProgram) {
      const weekText = thisWeekWorkouts > 0 ? 'Du har tränat ' + thisWeekWorkouts + ' pass denna vecka. ' : '';
      return 'Du har ' + activeProgram.programName + ' som aktivt program just nu! ' + weekText + 'Följ schemat och fokusera på progressiv överbelastning - öka vikten eller repsen gradvis!';
    }
    return 'Jag ser att du inte har valt ett aktivt program än. Gå till Träningsprogram och välj ett program som passar dina mål. Du har tränat ' + totalWorkouts + ' pass totalt hittills!';
  }
  
  if (lowerInput.includes('progress') || lowerInput.includes('framsteg') || lowerInput.includes('resultat')) {
    if (totalWorkouts === 0) {
      return 'Välkommen! Jag ser att du är ny här. Börja med att välja ett träningsprogram och logga dina pass för att se din progress över tid.';
    }
    if (thisWeekWorkouts >= 3) {
      return 'Fantastiskt jobbat! Du har tränat ' + thisWeekWorkouts + ' pass denna vecka och totalt ' + totalWorkouts + ' pass. Håll i denna rutin så kommer du se resultat!';
    }
    return 'Du har tränat ' + totalWorkouts + ' pass totalt. Denna vecka har du ' + thisWeekWorkouts + ' pass - försök komma upp i 3-5 pass per vecka för bästa resultat!';
  }
  
  if (lowerInput.includes('måltid') || lowerInput.includes('mat') || lowerInput.includes('kost') || lowerInput.includes('protein')) {
    return 'Här är ett förslag på en proteinrik måltid:\n\nKycklingbröst (200g) - 62g protein\nRis (150g) - 195 kcal\nBroccoli (100g) - 35 kcal\nAvocado (50g) - 80 kcal\n\nTotalt: ~530 kcal, 65g protein\n\nLogga måltiden i Nutrition-fliken för att hålla koll på dina makron!';
  }
  
  if (lowerInput.includes('bänk') || lowerInput.includes('teknik') || lowerInput.includes('form')) {
    return 'Här är några tips för bänkpress:\n\n1. Fotplacering - Fötterna stadigt i golvet\n2. Bålkontakt - Skuldror ned och bakåt, bröstkorg upp\n3. Grepp - Axelbrett eller något bredare\n4. Bana - Låt stången landa på nedre bröstet/övre magen\n5. Andning - Dra in luft innan du sänker stången, håll andan under pressen\n\nVill du se instruktionsvideor? Gå till ditt träningsprogram!';
  }
  
  if (lowerInput.includes('vila') || lowerInput.includes('återhämtning')) {
    return 'Vilodagar är lika viktiga som träningsdagar! Använd dagen till:\n\n- Aktiv återhämtning (promenad, lätt stretching)\n- Sova 7-9 timmar\n- Äta tillräckligt med protein\n- Dricka 2-3 liter vatten\n- Hantera stress\n\nDina muskler växer när du vilar, inte när du tränar!';
  }
  
  const programText = activeProgram ? ' med ' + activeProgram.programName : '';
  return 'Det är en bra fråga! Baserat på din data har du tränat ' + totalWorkouts + ' pass' + programText + '. Fokusera på att vara konsekvent och öka vikterna gradvis. Vill du ha mer specifika råd om träning eller kost?';
}

export function AICoach() {
  const { user, userProfile } = useAuth();
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load user's workout data
  useEffect(() => {
    const loadUserData = async () => {
      if (!user) {
        setIsLoading(false);
        return;
      }
      
      try {
        const { logs } = await getWorkoutLogs(user.uid, 20);
        setWorkoutLogs(logs);
      } catch (error) {
        console.error('Error loading workout logs:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadUserData();
  }, [user]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (messageText?: string) => {
    const text = messageText || input;
    if (!text.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking and generate personalized response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(text, userProfile, workoutLogs),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 800 + Math.random() * 600);
  };

  const clearChat = () => {
    setMessages(INITIAL_MESSAGES);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1 flex items-center gap-2 dark:text-gray-100">
              <Sparkles className="w-8 h-8 text-orange-500" />
              AI Coach
            </h1>
            <p className="text-gray-500 dark:text-gray-400">Din personliga tränings- och kostrådgivare</p>
          </div>
          <Button variant="outline" size="sm" onClick={clearChat}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Ny chatt
          </Button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-8 text-gray-500">
            <Loader2 className="w-6 h-6 animate-spin mr-2" />
            Laddar din träningsdata...
          </div>
        )}
        
        {/* Suggestions */}
        {!isLoading && messages.length <= 1 && (
          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            {SUGGESTIONS.map((suggestion) => {
              const Icon = suggestion.icon;
              return (
                <button
                  key={suggestion.title}
                  onClick={() => handleSend(suggestion.prompt)}
                  className="bg-white rounded-xl p-4 border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all text-left dark:bg-slate-800 dark:border-slate-700"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-orange-500" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1 dark:text-gray-100">{suggestion.title}</h3>
                      <p className="text-sm text-gray-500">{suggestion.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Chat Messages */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden dark:bg-slate-800 dark:border-slate-700">
          <div className="h-[500px] overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.role === 'user' ? 'bg-gray-200' : 'bg-orange-100'
                }`}>
                  {message.role === 'user' ? (
                    <User className="w-4 h-4 text-gray-600" />
                  ) : (
                    <Bot className="w-4 h-4 text-orange-500" />
                  )}
                </div>
                <div className={`max-w-[80%] ${
                  message.role === 'user' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-800'
                } rounded-2xl px-4 py-3 dark:bg-slate-700`}>
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                  <p className={`text-xs mt-1 ${
                    message.role === 'user' ? 'text-orange-100' : 'text-gray-400'
                  }`}>
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-orange-500" />
                </div>
                <div className="bg-gray-100 rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-100 p-4 dark:border-slate-700">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ställ en fråga om träning, kost eller återhämtning..."
                className="flex-1"
              />
              <Button 
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                className="btn-primary"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 bg-blue-50 rounded-2xl p-4 border border-blue-100 dark:bg-blue-900/20 dark:border-blue-800">
          <h4 className="font-medium text-blue-900 mb-2 dark:text-blue-300">Tips på frågor</h4>
          <ul className="text-sm text-blue-700 space-y-1 dark:text-blue-400">
            <li>- Vilket pass ska jag göra idag?</li>
            <li>- Ge mig ett proteinrikt recept</li>
            <li>- Hur förbättrar jag min bänkpress?</li>
            <li>- Vad ska jag äta på vilodagar?</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
