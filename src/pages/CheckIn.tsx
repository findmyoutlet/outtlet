import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Heart, 
  Target, 
  TrendingUp, 
  Calendar, 
  Plus, 
  CheckCircle2, 
  Star,
  Smile,
  Frown,
  Meh,
  Zap,
  Brain,
  Users,
  Award,
  BarChart3
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CheckInProps {
  user: any;
}

interface MoodEntry {
  id: string;
  date: string;
  mood: 'happy' | 'neutral' | 'sad' | 'anxious' | 'stressed';
  energy: number; // 1-10
  focus: number; // 1-10
  stress: number; // 1-10
  notes: string;
}

interface Goal {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  progress: number;
  status: 'active' | 'completed' | 'paused';
  category: 'wellness' | 'activity' | 'social' | 'personal';
  createdAt: string;
}

export default function CheckIn({ user }: CheckInProps) {
  const [activeTab, setActiveTab] = useState('checkin');
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [currentMood, setCurrentMood] = useState<MoodEntry>({
    id: '',
    date: new Date().toISOString().split('T')[0],
    mood: 'neutral',
    energy: 5,
    focus: 5,
    stress: 5,
    notes: ''
  });
  const { toast } = useToast();

  // Mock data
  useEffect(() => {
    // Mock mood entries
    const mockMoodEntries: MoodEntry[] = [
      {
        id: '1',
        date: '2024-12-20',
        mood: 'happy',
        energy: 8,
        focus: 7,
        stress: 3,
        notes: 'Had a great yoga session this morning!'
      },
      {
        id: '2',
        date: '2024-12-19',
        mood: 'neutral',
        energy: 6,
        focus: 6,
        stress: 5,
        notes: 'Feeling balanced today.'
      },
      {
        id: '3',
        date: '2024-12-18',
        mood: 'stressed',
        energy: 4,
        focus: 5,
        stress: 8,
        notes: 'Work was challenging, but I managed to stay calm.'
      }
    ];

    // Mock goals
    const mockGoals: Goal[] = [
      {
        id: '1',
        title: 'Daily Meditation',
        description: 'Practice 10 minutes of meditation every day',
        targetDate: '2024-12-31',
        progress: 75,
        status: 'active',
        category: 'wellness',
        createdAt: '2024-12-01'
      },
      {
        id: '2',
        title: 'Join 3 Activities',
        description: 'Try 3 different wellness activities this month',
        targetDate: '2024-12-31',
        progress: 66,
        status: 'active',
        category: 'activity',
        createdAt: '2024-12-01'
      },
      {
        id: '3',
        title: 'Reduce Stress',
        description: 'Lower my stress levels through regular activities',
        targetDate: '2025-01-31',
        progress: 40,
        status: 'active',
        category: 'wellness',
        createdAt: '2024-12-01'
      }
    ];

    setMoodEntries(mockMoodEntries);
    setGoals(mockGoals);
  }, []);

  const handleMoodSubmit = () => {
    const newEntry: MoodEntry = {
      ...currentMood,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0]
    };
    
    setMoodEntries(prev => [newEntry, ...prev]);
    setCurrentMood({
      id: '',
      date: new Date().toISOString().split('T')[0],
      mood: 'neutral',
      energy: 5,
      focus: 5,
      stress: 5,
      notes: ''
    });
    
    toast({
      title: "Check-in Complete! 💚",
      description: "Your mood and wellness data has been recorded.",
    });
  };

  const getMoodIcon = (mood: string) => {
    switch (mood) {
      case 'happy': return <Smile className="h-6 w-6 text-green-500" />;
      case 'neutral': return <Meh className="h-6 w-6 text-yellow-500" />;
      case 'sad': return <Frown className="h-6 w-6 text-blue-500" />;
      case 'anxious': return <Zap className="h-6 w-6 text-orange-500" />;
      case 'stressed': return <Brain className="h-6 w-6 text-red-500" />;
      default: return <Meh className="h-6 w-6 text-gray-500" />;
    }
  };

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'happy': return 'bg-green-100 text-green-800 border-green-200';
      case 'neutral': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'sad': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'anxious': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'stressed': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getGoalIcon = (category: string) => {
    switch (category) {
      case 'wellness': return <Heart className="h-5 w-5 text-pink-500" />;
      case 'activity': return <Target className="h-5 w-5 text-blue-500" />;
      case 'social': return <Users className="h-5 w-5 text-green-500" />;
      case 'personal': return <Award className="h-5 w-5 text-purple-500" />;
      default: return <Target className="h-5 w-5 text-gray-500" />;
    }
  };

  const getGoalColor = (category: string) => {
    switch (category) {
      case 'wellness': return 'bg-pink-100 text-pink-800 border-pink-200';
      case 'activity': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'social': return 'bg-green-100 text-green-800 border-green-200';
      case 'personal': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getAverageMood = () => {
    if (moodEntries.length === 0) return 0;
    const moodValues = { happy: 5, neutral: 3, sad: 1, anxious: 2, stressed: 1 };
    const total = moodEntries.reduce((sum, entry) => sum + moodValues[entry.mood], 0);
    return total / moodEntries.length;
  };

  const getStreakDays = () => {
    // Calculate consecutive days with check-ins
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      if (moodEntries.some(entry => entry.date === dateStr)) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Wellness Check-in</h1>
              <p className="text-muted-foreground">Track your mood, goals, and progress</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{getStreakDays()}</p>
                <p className="text-sm text-muted-foreground">Day Streak</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{moodEntries.length}</p>
                <p className="text-sm text-muted-foreground">Check-ins</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="checkin">Check-in</TabsTrigger>
            <TabsTrigger value="goals">Goals</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
          </TabsList>

          <TabsContent value="checkin" className="space-y-6">
            {/* Quick Stats */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Heart className="h-5 w-5 text-pink-500" />
                    <div>
                      <p className="text-sm text-muted-foreground">Average Mood</p>
                      <p className="text-lg font-bold">
                        {getAverageMood().toFixed(1)}/5
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="text-sm text-muted-foreground">This Week</p>
                      <p className="text-lg font-bold">
                        {moodEntries.filter(entry => {
                          const entryDate = new Date(entry.date);
                          const weekAgo = new Date();
                          weekAgo.setDate(weekAgo.getDate() - 7);
                          return entryDate >= weekAgo;
                        }).length} check-ins
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <div>
                      <p className="text-sm text-muted-foreground">Best Day</p>
                      <p className="text-lg font-bold">
                        {moodEntries.length > 0 ? 
                          moodEntries.reduce((best, entry) => 
                            entry.energy > best.energy ? entry : best
                          ).date : 'N/A'
                        }
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Today's Check-in */}
            <Card>
              <CardHeader>
                <CardTitle>How are you feeling today?</CardTitle>
                <CardDescription>
                  Take a moment to check in with yourself and track your wellness journey.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Mood Selection */}
                <div className="space-y-3">
                  <Label>Current Mood</Label>
                  <div className="flex space-x-4">
                    {[
                      { value: 'happy', label: 'Happy', icon: <Smile className="h-6 w-6" /> },
                      { value: 'neutral', label: 'Neutral', icon: <Meh className="h-6 w-6" /> },
                      { value: 'sad', label: 'Sad', icon: <Frown className="h-6 w-6" /> },
                      { value: 'anxious', label: 'Anxious', icon: <Zap className="h-6 w-6" /> },
                      { value: 'stressed', label: 'Stressed', icon: <Brain className="h-6 w-6" /> }
                    ].map((mood) => (
                      <button
                        key={mood.value}
                        onClick={() => setCurrentMood(prev => ({ ...prev, mood: mood.value as any }))}
                        className={`flex flex-col items-center space-y-2 p-4 rounded-lg border-2 transition-colors ${
                          currentMood.mood === mood.value 
                            ? 'border-primary bg-primary/10' 
                            : 'border-muted hover:border-primary/50'
                        }`}
                      >
                        {mood.icon}
                        <span className="text-sm font-medium">{mood.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Energy Level */}
                <div className="space-y-3">
                  <Label>Energy Level: {currentMood.energy}/10</Label>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-muted-foreground">Low</span>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={currentMood.energy}
                      onChange={(e) => setCurrentMood(prev => ({ ...prev, energy: parseInt(e.target.value) }))}
                      className="flex-1"
                    />
                    <span className="text-sm text-muted-foreground">High</span>
                  </div>
                </div>

                {/* Focus Level */}
                <div className="space-y-3">
                  <Label>Focus Level: {currentMood.focus}/10</Label>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-muted-foreground">Distracted</span>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={currentMood.focus}
                      onChange={(e) => setCurrentMood(prev => ({ ...prev, focus: parseInt(e.target.value) }))}
                      className="flex-1"
                    />
                    <span className="text-sm text-muted-foreground">Focused</span>
                  </div>
                </div>

                {/* Stress Level */}
                <div className="space-y-3">
                  <Label>Stress Level: {currentMood.stress}/10</Label>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-muted-foreground">Calm</span>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={currentMood.stress}
                      onChange={(e) => setCurrentMood(prev => ({ ...prev, stress: parseInt(e.target.value) }))}
                      className="flex-1"
                    />
                    <span className="text-sm text-muted-foreground">Stressed</span>
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-3">
                  <Label>Notes (Optional)</Label>
                  <textarea
                    placeholder="How are you feeling? What's on your mind?"
                    value={currentMood.notes}
                    onChange={(e) => setCurrentMood(prev => ({ ...prev, notes: e.target.value }))}
                    className="w-full p-3 border rounded-lg resize-none"
                    rows={3}
                  />
                </div>

                <Button onClick={handleMoodSubmit} className="w-full">
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Complete Check-in
                </Button>
              </CardContent>
            </Card>

            {/* Recent Check-ins */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Check-ins</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {moodEntries.slice(0, 5).map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        {getMoodIcon(entry.mood)}
                        <div>
                          <p className="font-medium">
                            {new Date(entry.date).toLocaleDateString()}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Energy: {entry.energy}/10 • Focus: {entry.focus}/10 • Stress: {entry.stress}/10
                          </p>
                          {entry.notes && (
                            <p className="text-sm text-muted-foreground mt-1">
                              "{entry.notes}"
                            </p>
                          )}
                        </div>
                      </div>
                      <Badge className={getMoodColor(entry.mood)}>
                        {entry.mood}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="goals" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Your Wellness Goals</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Goal
              </Button>
            </div>

            <div className="grid gap-4">
              {goals.map((goal) => (
                <Card key={goal.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        {getGoalIcon(goal.category)}
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold">{goal.title}</h3>
                            <Badge className={getGoalColor(goal.category)}>
                              {goal.category}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-3">{goal.description}</p>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Progress</span>
                              <span>{goal.progress}%</span>
                            </div>
                            <Progress value={goal.progress} className="h-2" />
                          </div>
                          <p className="text-sm text-muted-foreground mt-2">
                            Target: {new Date(goal.targetDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline">
                        {goal.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Wellness Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4" />
                  <p>Detailed analytics and progress charts will appear here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}



