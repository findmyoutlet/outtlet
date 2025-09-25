import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Video, 
  User, 
  FileText, 
  Plus,
  Edit,
  Check,
  X,
  Star,
  MessageCircle,
  Target,
  TrendingUp,
  AlertCircle,
  CheckCircle2
} from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

interface Session {
  id: number;
  clientName: string;
  clientAvatar: string;
  date: string;
  time: string;
  duration: number;
  type: 'video' | 'in-person' | 'phone';
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show';
  notes?: string;
  goals?: string[];
  progress?: number;
  nextSessionGoals?: string[];
}

interface SessionManagementProps {
  userType: 'client' | 'therapist';
}

export default function SessionManagement({ userType }: SessionManagementProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isBooking, setIsBooking] = useState(false);
  const [selectedSession, setSelectedSession] = useState<number | null>(null);
  const [sessionNotes, setSessionNotes] = useState("");
  const [sessionGoals, setSessionGoals] = useState("");
  const [sessionProgress, setSessionProgress] = useState(0);

  const { toast } = useToast();

  // Mock session data
  const sessions: Session[] = [
    {
      id: 1,
      clientName: userType === 'client' ? 'Dr. Sarah Johnson' : 'John D.',
      clientAvatar: '/placeholder.svg',
      date: '2024-12-20',
      time: '14:00',
      duration: 50,
      type: 'video',
      status: 'scheduled',
      goals: ['Practice breathing exercises', 'Discuss work stress'],
      progress: 75
    },
    {
      id: 2,
      clientName: userType === 'client' ? 'Dr. Sarah Johnson' : 'Sarah M.',
      clientAvatar: '/placeholder.svg',
      date: '2024-12-18',
      time: '10:00',
      duration: 50,
      type: 'video',
      status: 'completed',
      notes: 'Client showed significant improvement in anxiety management. Discussed new coping strategies.',
      goals: ['Anxiety management', 'Sleep improvement'],
      progress: 85,
      nextSessionGoals: ['Continue breathing exercises', 'Implement sleep hygiene']
    },
    {
      id: 3,
      clientName: userType === 'client' ? 'Dr. Michael Chen' : 'Mike R.',
      clientAvatar: '/placeholder.svg',
      date: '2024-12-15',
      time: '16:00',
      duration: 50,
      type: 'in-person',
      status: 'completed',
      notes: 'Great progress on depression symptoms. Client is more engaged and positive.',
      goals: ['Mood improvement', 'Social engagement'],
      progress: 70
    }
  ];

  const [bookingForm, setBookingForm] = useState({
    date: '',
    time: '',
    duration: '50',
    type: 'video' as 'video' | 'in-person' | 'phone',
    notes: ''
  });

  const handleBookSession = () => {
    if (!bookingForm.date || !bookingForm.time) {
      toast({
        title: "Missing Information",
        description: "Please select date and time for your session.",
        variant: "destructive"
      });
      return;
    }

    const newSession: Session = {
      id: Date.now(),
      clientName: userType === 'client' ? 'Dr. Sarah Johnson' : 'New Client',
      clientAvatar: '/placeholder.svg',
      date: bookingForm.date,
      time: bookingForm.time,
      duration: parseInt(bookingForm.duration),
      type: bookingForm.type,
      status: 'scheduled',
      goals: []
    };

    toast({
      title: "Session Booked",
      description: `Your ${bookingForm.type} session has been scheduled for ${format(new Date(bookingForm.date), 'PPP')} at ${bookingForm.time}`,
    });

    setIsBooking(false);
    setBookingForm({
      date: '',
      time: '',
      duration: '50',
      type: 'video',
      notes: ''
    });
  };

  const handleUpdateSession = (sessionId: number) => {
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;

    toast({
      title: "Session Updated",
      description: `Session notes and progress updated for ${session.clientName}`,
    });

    setSelectedSession(null);
    setSessionNotes("");
    setSessionGoals("");
    setSessionProgress(0);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-500';
      case 'completed': return 'bg-green-500';
      case 'cancelled': return 'bg-red-500';
      case 'no-show': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="h-4 w-4" />;
      case 'in-person': return <User className="h-4 w-4" />;
      case 'phone': return <MessageCircle className="h-4 w-4" />;
      default: return <Calendar className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Session Management</h2>
          <p className="text-muted-foreground">
            {userType === 'client' ? 'Manage your therapy sessions' : 'Manage client sessions'}
          </p>
        </div>
        
        <Button 
          onClick={() => window.location.href = '/client/appointments'}
        >
          <Plus className="h-4 w-4 mr-2" />
          Book Session
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Session List */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming & Recent Sessions</CardTitle>
              <CardDescription>
                View and manage your sessions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {sessions.map((session) => (
                <Card key={session.id} className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={session.clientAvatar} />
                        <AvatarFallback>
                          {session.clientName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-medium">{session.clientName}</h3>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${getStatusColor(session.status)} text-white border-0`}
                          >
                            {session.status}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                          <div className="flex items-center">
                            <CalendarIcon className="h-4 w-4 mr-1" />
                            {format(new Date(session.date), 'MMM dd, yyyy')}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {session.time}
                          </div>
                          <div className="flex items-center">
                            {getTypeIcon(session.type)}
                            <span className="ml-1 capitalize">{session.type}</span>
                          </div>
                        </div>
                        
                        {session.goals && session.goals.length > 0 && (
                          <div className="mb-2">
                            <p className="text-sm font-medium mb-1">Session Goals:</p>
                            <div className="flex flex-wrap gap-1">
                              {session.goals.map((goal, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  <Target className="h-3 w-3 mr-1" />
                                  {goal}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {session.progress !== undefined && (
                          <div className="mb-2">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span>Progress</span>
                              <span>{session.progress}%</span>
                            </div>
                            <Progress value={session.progress} className="h-2" />
                          </div>
                        )}
                        
                        {session.notes && (
                          <p className="text-sm text-muted-foreground bg-muted p-2 rounded">
                            {session.notes}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      {session.status === 'scheduled' && (
                        <Button size="sm" variant="outline">
                          <Video className="h-4 w-4 mr-2" />
                          Join
                        </Button>
                      )}
                      
                      {userType === 'therapist' && (
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => setSelectedSession(session.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Session Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">This Week</span>
                <span className="font-medium">3 sessions</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Completed</span>
                <span className="font-medium">2 sessions</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Avg Progress</span>
                <span className="font-medium">77%</span>
              </div>
              
              {userType === 'client' && (
                <div className="pt-2 border-t">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-medium">Progress Trend</span>
                  </div>
                  <Progress value={77} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    You're making great progress!
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Calendar */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Booking Modal */}
      {isBooking && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Book New Session</CardTitle>
              <CardDescription>
                Schedule your next therapy session
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={bookingForm.date}
                  onChange={(e) => setBookingForm(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={bookingForm.time}
                  onChange={(e) => setBookingForm(prev => ({ ...prev, time: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration (minutes)</Label>
                <Select 
                  value={bookingForm.duration}
                  onValueChange={(value) => setBookingForm(prev => ({ ...prev, duration: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="45">45 minutes</SelectItem>
                    <SelectItem value="50">50 minutes</SelectItem>
                    <SelectItem value="60">60 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Session Type</Label>
                <Select 
                  value={bookingForm.type}
                  onValueChange={(value: 'video' | 'in-person' | 'phone') => 
                    setBookingForm(prev => ({ ...prev, type: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="video">Video Session</SelectItem>
                    <SelectItem value="in-person">In-Person</SelectItem>
                    <SelectItem value="phone">Phone Call</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes (optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Any specific topics or concerns to discuss..."
                  value={bookingForm.notes}
                  onChange={(e) => setBookingForm(prev => ({ ...prev, notes: e.target.value }))}
                />
              </div>

              <div className="flex space-x-2 pt-4">
                <Button onClick={handleBookSession} className="flex-1">
                  <Check className="h-4 w-4 mr-2" />
                  Book Session
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setIsBooking(false)}
                  className="flex-1"
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Session Update Modal (for therapists) */}
      {selectedSession && userType === 'therapist' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Update Session</CardTitle>
              <CardDescription>
                Add notes and track progress
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="notes">Session Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Session summary, progress, observations..."
                  value={sessionNotes}
                  onChange={(e) => setSessionNotes(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goals">Goals for Next Session</Label>
                <Textarea
                  id="goals"
                  placeholder="Goals and action items for next session..."
                  value={sessionGoals}
                  onChange={(e) => setSessionGoals(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="progress">Overall Progress (%)</Label>
                <div className="space-y-2">
                  <Input
                    id="progress"
                    type="number"
                    min="0"
                    max="100"
                    value={sessionProgress}
                    onChange={(e) => setSessionProgress(parseInt(e.target.value) || 0)}
                  />
                  <Progress value={sessionProgress} className="h-2" />
                </div>
              </div>

              <div className="flex space-x-2 pt-4">
                <Button 
                  onClick={() => handleUpdateSession(selectedSession)} 
                  className="flex-1"
                >
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Save Updates
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedSession(null)}
                  className="flex-1"
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}