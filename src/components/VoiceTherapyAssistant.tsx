import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause,
  RotateCcw,
  Settings,
  Heart,
  Brain,
  Headphones,
  MessageCircle,
  Star,
  CheckCircle2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface VoiceTherapyAssistantProps {
  userType: 'client' | 'therapist';
}

interface TherapySession {
  id: number;
  title: string;
  description: string;
  duration: string;
  category: 'breathing' | 'meditation' | 'cognitive' | 'grounding';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  completed: boolean;
}

interface MoodEntry {
  id: number;
  mood: number;
  timestamp: string;
  notes?: string;
}

export default function VoiceTherapyAssistant({ userType }: VoiceTherapyAssistantProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentMood, setCurrentMood] = useState(5);
  const [sessionInProgress, setSessionInProgress] = useState(false);
  const [selectedSession, setSelectedSession] = useState<number | null>(null);
  const [sessionProgress, setSessionProgress] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [conversation, setConversation] = useState<Array<{role: 'assistant' | 'user', message: string}>>([
    {
      role: 'assistant',
      message: 'Hello! I\'m your AI therapy assistant. How are you feeling today?'
    }
  ]);

  const { toast } = useToast();

  const therapySessions: TherapySession[] = [
    {
      id: 1,
      title: 'Guided Breathing Exercise',
      description: 'A 5-minute deep breathing session to help reduce anxiety and promote relaxation',
      duration: '5 min',
      category: 'breathing',
      difficulty: 'beginner',
      completed: false
    },
    {
      id: 2,
      title: 'Mindfulness Meditation',
      description: 'Present-moment awareness practice to help center your thoughts',
      duration: '10 min',
      category: 'meditation',
      difficulty: 'intermediate',
      completed: true
    },
    {
      id: 3,
      title: 'Cognitive Reframing',
      description: 'Learn to identify and challenge negative thought patterns',
      duration: '15 min',
      category: 'cognitive',
      difficulty: 'intermediate',
      completed: false
    },
    {
      id: 4,
      title: '5-4-3-2-1 Grounding',
      description: 'Sensory grounding technique for managing overwhelming emotions',
      duration: '8 min',
      category: 'grounding',
      difficulty: 'beginner',
      completed: true
    }
  ];

  const [recentMoods, setRecentMoods] = useState<MoodEntry[]>([
    { id: 1, mood: 6, timestamp: '2 hours ago' },
    { id: 2, mood: 4, timestamp: 'Yesterday' },
    { id: 3, mood: 7, timestamp: '2 days ago' },
  ]);

  // Simulate session progress
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (sessionInProgress) {
      interval = setInterval(() => {
        setSessionProgress(prev => {
          if (prev >= 100) {
            setSessionInProgress(false);
            handleSessionComplete();
            return 0;
          }
          return prev + 2;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [sessionInProgress]);

  const handleStartListening = () => {
    setIsListening(true);
    toast({
      title: "Listening...",
      description: "I'm here to listen. Share what's on your mind.",
    });

    // Simulate listening for 3 seconds
    setTimeout(() => {
      setIsListening(false);
      handleVoiceResponse();
    }, 3000);
  };

  const handleVoiceResponse = () => {
    setIsSpeaking(true);
    
    const responses = [
      "I understand that you're going through a challenging time. Let's work through this together.",
      "That sounds difficult. Have you tried the breathing exercises we discussed?",
      "Your feelings are valid. Would you like to try a quick grounding exercise?",
      "I'm here to support you. Let's focus on what you can control right now.",
      "Thank you for sharing that with me. How would you rate your mood right now?"
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    setTimeout(() => {
      setConversation(prev => [...prev, 
        { role: 'user', message: 'I shared something personal...' },
        { role: 'assistant', message: randomResponse }
      ]);
      setIsSpeaking(false);
    }, 2000);
  };

  const handleStartSession = (sessionId: number) => {
    setSelectedSession(sessionId);
    setSessionInProgress(true);
    setSessionProgress(0);
    
    const session = therapySessions.find(s => s.id === sessionId);
    toast({
      title: "Session Started",
      description: `Starting "${session?.title}" - Follow along with the voice guidance.`,
    });
  };

  const handleSessionComplete = () => {
    const session = therapySessions.find(s => s.id === selectedSession);
    toast({
      title: "Session Complete!",
      description: `Great job completing "${session?.title}". How do you feel?`,
    });
    setSelectedSession(null);
  };

  const handleMoodEntry = (mood: number) => {
    const newMoodEntry: MoodEntry = {
      id: Date.now(),
      mood,
      timestamp: 'Just now'
    };
    
    setRecentMoods(prev => [newMoodEntry, ...prev.slice(0, 6)]);
    setCurrentMood(mood);
    
    toast({
      title: "Mood Logged",
      description: `Thank you for sharing. Your mood (${mood}/10) has been recorded.`,
    });
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'breathing': return <Heart className="h-4 w-4" />;
      case 'meditation': return <Brain className="h-4 w-4" />;
      case 'cognitive': return <MessageCircle className="h-4 w-4" />;
      case 'grounding': return <CheckCircle2 className="h-4 w-4" />;
      default: return <Star className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'breathing': return 'bg-red-500';
      case 'meditation': return 'bg-purple-500';
      case 'cognitive': return 'bg-blue-500';
      case 'grounding': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getMoodColor = (mood: number) => {
    if (mood <= 3) return 'text-red-500';
    if (mood <= 6) return 'text-yellow-500';
    return 'text-green-500';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">AI Therapy Assistant</h2>
        <p className="text-muted-foreground">
          Voice-powered mental health support available 24/7
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Voice Interface */}
        <div className="lg:col-span-2 space-y-6">
          {/* Voice Chat Interface */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Headphones className="h-5 w-5 mr-2" />
                Voice Chat
              </CardTitle>
              <CardDescription>
                Speak with your AI therapy assistant
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Conversation Display */}
              <div className="h-48 bg-muted/20 rounded-lg p-4 overflow-y-auto space-y-3">
                {conversation.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        msg.role === 'user'
                          ? 'bg-primary text-primary-foreground ml-4'
                          : 'bg-muted mr-4'
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Voice Controls */}
              <div className="flex justify-center items-center space-x-4">
                <Button
                  size="lg"
                  variant={isListening ? "destructive" : "default"}
                  onClick={isListening ? () => setIsListening(false) : handleStartListening}
                  disabled={isSpeaking}
                  className="rounded-full h-16 w-16"
                >
                  {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
                </Button>

                <div className="text-center">
                  {isListening && (
                    <Badge variant="destructive" className="animate-pulse">
                      Listening...
                    </Badge>
                  )}
                  {isSpeaking && (
                    <Badge className="animate-pulse">
                      Speaking...
                    </Badge>
                  )}
                  {!isListening && !isSpeaking && (
                    <p className="text-sm text-muted-foreground">
                      Tap to speak
                    </p>
                  )}
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setVoiceEnabled(!voiceEnabled)}
                >
                  {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Guided Therapy Sessions */}
          <Card>
            <CardHeader>
              <CardTitle>Guided Sessions</CardTitle>
              <CardDescription>
                Interactive voice-guided therapy exercises
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {sessionInProgress && selectedSession && (
                <Card className="border-primary">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium">Session in Progress</p>
                      <Badge>{Math.round(sessionProgress)}%</Badge>
                    </div>
                    <Progress value={sessionProgress} className="h-2 mb-3" />
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Pause className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => {
                          setSessionInProgress(false);
                          setSelectedSession(null);
                          setSessionProgress(0);
                        }}
                      >
                        Stop
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="grid gap-4">
                {therapySessions.map((session) => (
                  <Card 
                    key={session.id} 
                    className={`cursor-pointer transition-colors hover:bg-accent/50 ${
                      session.completed ? 'bg-muted/50' : ''
                    }`}
                    onClick={() => !sessionInProgress && handleStartSession(session.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <div className={`h-2 w-2 rounded-full ${getCategoryColor(session.category)}`}></div>
                            <h4 className="font-medium">{session.title}</h4>
                            {session.completed && (
                              <CheckCircle2 className="h-4 w-4 text-green-500" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {session.description}
                          </p>
                          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                            <span>{session.duration}</span>
                            <Badge variant="outline" className="text-xs capitalize">
                              {session.difficulty}
                            </Badge>
                            <div className="flex items-center">
                              {getCategoryIcon(session.category)}
                              <span className="ml-1 capitalize">{session.category}</span>
                            </div>
                          </div>
                        </div>
                        
                        <Button 
                          size="sm" 
                          disabled={sessionInProgress}
                          className="ml-4"
                        >
                          <Play className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Mood Tracker */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Mood Check</CardTitle>
              <CardDescription>
                How are you feeling right now?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">
                  <span className={getMoodColor(currentMood)}>{currentMood}/10</span>
                </div>
                <div className="grid grid-cols-5 gap-1 mb-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((mood) => (
                    <Button
                      key={mood}
                      size="sm"
                      variant={currentMood === mood ? "default" : "outline"}
                      onClick={() => handleMoodEntry(mood)}
                      className="h-8 text-xs"
                    >
                      {mood}
                    </Button>
                  ))}
                </div>
                
                <div className="space-y-2">
                  <p className="text-sm font-medium">Recent Moods</p>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    {recentMoods.slice(0, 5).map((entry) => (
                      <div key={entry.id} className="text-center">
                        <div className={`font-medium ${getMoodColor(entry.mood)}`}>
                          {entry.mood}
                        </div>
                        <div>{entry.timestamp}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Support</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Heart className="h-4 w-4 mr-2" />
                Emergency Breathing
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Brain className="h-4 w-4 mr-2" />
                Quick Grounding
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <MessageCircle className="h-4 w-4 mr-2" />
                Crisis Resources
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Settings className="h-4 w-4 mr-2" />
                Voice Settings
              </Button>
            </CardContent>
          </Card>

          {/* Progress Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Your Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Sessions Completed</span>
                  <span>2/4</span>
                </div>
                <Progress value={50} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Mood Trend</span>
                  <span className="text-green-500">Improving</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Weekly Goal</span>
                  <span>3/5 days</span>
                </div>
                <Progress value={60} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}