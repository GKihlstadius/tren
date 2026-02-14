import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { 
  Dumbbell, 
  Clock, 
  Calendar, 
  TrendingUp, 
  Save, 
  Plus, 
  Minus,
  CheckCircle2,
  History
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { addWorkoutLog, getWorkoutLogs, type WorkoutLog as WorkoutLogType, Timestamp } from '@/lib/firebase';
import { format } from 'date-fns';
import { sv } from 'date-fns/locale';

interface WorkoutLogProps {
  isOpen: boolean;
  onClose: () => void;
  programId?: string;
  programName?: string;
  dayName?: string;
  exercises?: { id: string; name: string; sets: string; reps: string; tags: string[] }[];
}

interface ExerciseLog {
  name: string;
  sets: { reps: number; weight: number; completed: boolean }[];
}

export const WorkoutLog: React.FC<WorkoutLogProps> = ({ 
  isOpen, 
  onClose, 
  programId, 
  programName, 
  dayName,
  exercises = [] 
}) => {
  const { user } = useAuth();
  const [exerciseLogs, setExerciseLogs] = useState<ExerciseLog[]>([]);
  const [duration, setDuration] = useState(60);
  const [notes, setNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [pastLogs, setPastLogs] = useState<WorkoutLogType[]>([]);

  useEffect(() => {
    if (exercises.length > 0) {
      setExerciseLogs(exercises.map(ex => ({
        name: ex.name,
        sets: Array(parseInt(ex.sets) || 3).fill({ reps: 0, weight: 0, completed: false })
      })));
    }
  }, [exercises]);

  useEffect(() => {
    if (user && showHistory) {
      loadWorkoutHistory();
    }
  }, [user, showHistory]);

  const loadWorkoutHistory = async () => {
    if (!user) return;
    const { logs, error } = await getWorkoutLogs(user.uid, 20);
    if (!error) {
      setPastLogs(logs);
    }
  };

  const updateSet = (exerciseIndex: number, setIndex: number, field: 'reps' | 'weight', value: number) => {
    const newLogs = [...exerciseLogs];
    newLogs[exerciseIndex].sets[setIndex] = {
      ...newLogs[exerciseIndex].sets[setIndex],
      [field]: value
    };
    setExerciseLogs(newLogs);
  };

  const toggleSetComplete = (exerciseIndex: number, setIndex: number) => {
    const newLogs = [...exerciseLogs];
    newLogs[exerciseIndex].sets[setIndex].completed = !newLogs[exerciseIndex].sets[setIndex].completed;
    setExerciseLogs(newLogs);
  };

  const addSet = (exerciseIndex: number) => {
    const newLogs = [...exerciseLogs];
    newLogs[exerciseIndex].sets.push({ reps: 0, weight: 0, completed: false });
    setExerciseLogs(newLogs);
  };

  const removeSet = (exerciseIndex: number) => {
    const newLogs = [...exerciseLogs];
    if (newLogs[exerciseIndex].sets.length > 1) {
      newLogs[exerciseIndex].sets.pop();
      setExerciseLogs(newLogs);
    }
  };

  const calculateVolume = () => {
    return exerciseLogs.reduce((total, ex) => {
      return total + ex.sets.reduce((setTotal, set) => {
        return setTotal + (set.weight * set.reps);
      }, 0);
    }, 0);
  };

  const completedSets = () => {
    return exerciseLogs.reduce((total, ex) => {
      return total + ex.sets.filter(s => s.completed).length;
    }, 0);
  };

  const totalSets = () => {
    return exerciseLogs.reduce((total, ex) => total + ex.sets.length, 0);
  };

  const saveWorkout = async () => {
    if (!user) {
      toast.error('Du måste vara inloggad för att spara träningspass');
      return;
    }

    setIsSaving(true);

    const workoutData = {
      programId: programId || 'custom',
      programName: programName || 'Eget Pass',
      dayName: dayName || 'Träningspass',
      date: Timestamp.now(),
      exercises: exerciseLogs.map(ex => ({
        name: ex.name,
        sets: ex.sets.length,
        reps: ex.sets.map(s => s.reps),
        weight: ex.sets.map(s => s.weight),
        completed: ex.sets.every(s => s.completed)
      })),
      duration,
      notes
    };

    const { error } = await addWorkoutLog(user.uid, workoutData);
    setIsSaving(false);

    if (error) {
      toast.error('Kunde inte spara träningspass', { description: error });
    } else {
      toast.success('Träningspass sparat!', { 
        description: `Volym: ${calculateVolume().toLocaleString()} kg` 
      });
      onClose();
    }
  };

  if (showHistory) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-2xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <History className="w-5 h-5" />
              Träningshistorik
            </DialogTitle>
          </DialogHeader>
          
          <Button 
            variant="outline" 
            onClick={() => setShowHistory(false)}
            className="mb-4"
          >
            Tillbaka till loggning
          </Button>

          <ScrollArea className="h-[500px]">
            <div className="space-y-4">
              {pastLogs.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  Inga sparade träningspass ännu
                </p>
              ) : (
                pastLogs.map((log) => (
                  <Card key={log.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold">{log.programName}</h4>
                          <p className="text-sm text-muted-foreground">{log.dayName}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {format(log.date.toDate(), 'd MMMM', { locale: sv })}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {log.duration} min
                            </span>
                          </div>
                        </div>
                        <Badge variant="secondary">
                          {log.exercises.length} övningar
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Dumbbell className="w-5 h-5" />
              {programName || 'Logga Träningspass'}
            </span>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setShowHistory(true)}
            >
              <History className="w-4 h-4 mr-1" />
              Historik
            </Button>
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[60vh]">
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                  <p className="text-2xl font-bold">{duration}</p>
                  <p className="text-xs text-muted-foreground">minuter</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <CheckCircle2 className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                  <p className="text-2xl font-bold">{completedSets()}/{totalSets()}</p>
                  <p className="text-xs text-muted-foreground">set klara</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                  <p className="text-2xl font-bold">{calculateVolume().toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">kg volym</p>
                </CardContent>
              </Card>
            </div>

            {/* Duration Input */}
            <div>
              <Label>Träningsduration (minuter)</Label>
              <Input
                type="number"
                value={duration}
                onChange={(e) => setDuration(parseInt(e.target.value) || 0)}
                className="mt-1"
              />
            </div>

            {/* Exercises */}
            <div className="space-y-4">
              {exerciseLogs.map((exercise, exIndex) => (
                <Card key={exIndex}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center justify-between">
                      <span>{exercise.name}</span>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => removeSet(exIndex)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="text-sm text-muted-foreground">
                          {exercise.sets.length} set
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => addSet(exIndex)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-2">
                      {exercise.sets.map((set, setIndex) => (
                        <div 
                          key={setIndex} 
                          className={`flex items-center gap-2 p-2 rounded-lg ${
                            set.completed ? 'bg-green-50' : 'bg-muted'
                          }`}
                        >
                          <span className="text-sm font-medium w-12">Set {setIndex + 1}</span>
                          <Input
                            type="number"
                            placeholder="kg"
                            value={set.weight || ''}
                            onChange={(e) => updateSet(exIndex, setIndex, 'weight', parseFloat(e.target.value) || 0)}
                            className="w-20"
                          />
                          <span className="text-muted-foreground">×</span>
                          <Input
                            type="number"
                            placeholder="reps"
                            value={set.reps || ''}
                            onChange={(e) => updateSet(exIndex, setIndex, 'reps', parseInt(e.target.value) || 0)}
                            className="w-20"
                          />
                          <Button
                            variant={set.completed ? "default" : "outline"}
                            size="sm"
                            onClick={() => toggleSetComplete(exIndex, setIndex)}
                            className="ml-auto"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Notes */}
            <div>
              <Label>Anteckningar</Label>
              <Input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Hur kändes passet?"
                className="mt-1"
              />
            </div>
          </div>
        </ScrollArea>

        <Separator />

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Avbryt
          </Button>
          <Button 
            onClick={saveWorkout}
            disabled={isSaving}
            className="bg-gradient-to-r from-blue-500 to-teal-500"
          >
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? 'Sparar...' : 'Spara Träningspass'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WorkoutLog;
