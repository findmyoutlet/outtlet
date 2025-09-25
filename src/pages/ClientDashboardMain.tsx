import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MessageSquare, Target, Plus, Video } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface ClientDashboardMainProps {
  user: any;
}

export function ClientDashboardMain({ user }: ClientDashboardMainProps) {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [goals, setGoals] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;

      try {
        // Get user's profile ID first
        const { data: profile } = await supabase
          .from('profiles')
          .select('id')
          .eq('user_id', user.id)
          .single();

        if (!profile) return;

        // Fetch appointments
        const { data: appointmentsData } = await supabase
          .from('appointments')
          .select(`
            id,
            scheduled_at,
            duration_minutes,
            status,
            session_type,
            therapist_id,
            profiles!appointments_therapist_id_fkey(first_name, last_name)
          `)
          .eq('client_id', profile.id)
          .order('scheduled_at', { ascending: true });

        if (appointmentsData) {
          const formattedAppointments = appointmentsData.map(apt => ({
            ...apt,
            therapist_name: apt.profiles ? `${apt.profiles.first_name} ${apt.profiles.last_name}` : 'Unknown'
          }));
          setAppointments(formattedAppointments);
        }

        // Fetch recent messages
        const { data: messagesData } = await supabase
          .from('messages')
          .select(`
            id,
            content,
            created_at,
            is_read,
            sender_id,
            profiles!messages_sender_id_fkey(first_name, last_name)
          `)
          .eq('recipient_id', profile.id)
          .order('created_at', { ascending: false })
          .limit(5);

        if (messagesData) {
          const formattedMessages = messagesData.map(msg => ({
            ...msg,
            sender: msg.profiles ? `${msg.profiles.first_name} ${msg.profiles.last_name}` : 'Unknown'
          }));
          setMessages(formattedMessages);
        }

      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Keep mock data on error
        setAppointments([
          {
            id: 1,
            therapist_name: "Dr. Sarah Johnson",
            scheduled_at: "2024-01-15T14:00:00Z",
            duration_minutes: 60,
            status: "scheduled",
            session_type: "video"
          }
        ]);

        setMessages([
          {
            id: 1,
            sender: "Dr. Sarah Johnson",
            content: "How are you feeling today? Remember to practice the breathing exercises we discussed.",
            created_at: "2024-01-10T09:00:00Z",
            is_read: false
          }
        ]);
      }
    };

    // Set goals (keeping mock data as goals table doesn't exist yet)
    setGoals([
      {
        id: 1,
        title: "Manage Daily Anxiety",
        progress: 75,
        target_date: "2024-02-01"
      },
      {
        id: 2,
        title: "Improve Sleep Quality",
        progress: 45,
        target_date: "2024-01-30"
      }
    ]);

    fetchData();
  }, [user?.id]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const unreadMessages = messages.filter(m => !m.is_read).length;
  const upcomingAppointments = appointments.filter(a => new Date(a.scheduled_at) > new Date()).slice(0, 3);

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user?.user_metadata?.first_name}!</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your mental health journey</p>
        </div>
        <Button 
          className="gap-2"
          onClick={() => window.location.href = '/client/appointments'}
        >
          <Plus className="h-4 w-4" />
          Schedule Appointment
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Upcoming</p>
                <p className="text-2xl font-bold">{upcomingAppointments.length}</p>
                <p className="text-xs text-muted-foreground">Appointments</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <MessageSquare className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Unread</p>
                <p className="text-2xl font-bold">{unreadMessages}</p>
                <p className="text-xs text-muted-foreground">Messages</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-bold">{goals.length}</p>
                <p className="text-xs text-muted-foreground">Goals</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="text-2xl font-bold">4</p>
                <p className="text-xs text-muted-foreground">Sessions</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Upcoming Appointments
            </CardTitle>
            <CardDescription>Your scheduled therapy sessions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>SJ</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{appointment.therapist_name}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(appointment.scheduled_at)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{appointment.duration_minutes}min</Badge>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="gap-1"
                    onClick={() => window.open('#', '_blank')}
                  >
                    <Video className="h-3 w-3" />
                    Join
                  </Button>
                </div>
              </div>
            ))}
            {upcomingAppointments.length === 0 && (
              <p className="text-center text-muted-foreground py-4">No upcoming appointments</p>
            )}
          </CardContent>
        </Card>

        {/* Goals Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Goal Progress
            </CardTitle>
            <CardDescription>Track your mental health goals</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {goals.map((goal) => (
              <div key={goal.id} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{goal.title}</span>
                  <span className="text-sm text-muted-foreground">{goal.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">Target: {new Date(goal.target_date).toLocaleDateString()}</p>
              </div>
            ))}
            {goals.length === 0 && (
              <p className="text-center text-muted-foreground py-4">No active goals</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Messages */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Recent Messages
          </CardTitle>
          <CardDescription>Latest messages from your therapist</CardDescription>
        </CardHeader>
        <CardContent>
          {messages.slice(0, 3).map((message) => (
            <div key={message.id} className="flex items-start gap-3 p-3 border rounded-lg mb-3 last:mb-0">
              <Avatar className="h-8 w-8">
                <AvatarFallback>SJ</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-sm">{message.sender}</span>
                  <span className="text-xs text-muted-foreground">
                    {formatDate(message.created_at)}
                  </span>
                  {!message.is_read && <Badge variant="destructive" className="text-xs">New</Badge>}
                </div>
                <p className="text-sm">{message.content}</p>
              </div>
            </div>
          ))}
          {messages.length === 0 && (
            <p className="text-center text-muted-foreground py-4">No messages</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}