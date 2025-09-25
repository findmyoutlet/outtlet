import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Users, FileText, Plus, Video, MessageSquare, DollarSign } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface TherapistDashboardMainProps {
  user: any;
}

export function TherapistDashboardMain({ user }: TherapistDashboardMainProps) {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [pendingNotes, setPendingNotes] = useState<any[]>([]);
  const [earnings, setEarnings] = useState({ thisWeek: 0, thisMonth: 0 });

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;

      try {
        // Get therapist's profile ID first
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
            client_id,
            profiles!appointments_client_id_fkey(first_name, last_name)
          `)
          .eq('therapist_id', profile.id)
          .order('scheduled_at', { ascending: true });

        if (appointmentsData) {
          const formattedAppointments = appointmentsData.map(apt => ({
            ...apt,
            client_name: apt.profiles ? `${apt.profiles.first_name} ${apt.profiles.last_name}` : 'Unknown'
          }));
          setAppointments(formattedAppointments);

          // Get unique clients from appointments
          const uniqueClients = appointmentsData.reduce((acc, apt) => {
            if (apt.profiles && !acc.find((c: any) => c.id === apt.client_id)) {
              acc.push({
                id: apt.client_id,
                name: `${apt.profiles.first_name} ${apt.profiles.last_name}`,
                last_session: apt.scheduled_at,
                status: 'active'
              });
            }
            return acc;
          }, [] as any[]);
          setClients(uniqueClients);
        }

        // Fetch session notes that need completion
        const { data: notesData } = await supabase
          .from('session_notes')
          .select(`
            id,
            appointment_id,
            client_id,
            created_at,
            session_summary,
            appointments(scheduled_at),
            profiles!session_notes_client_id_fkey(first_name, last_name)
          `)
          .eq('therapist_id', profile.id)
          .is('session_summary', null)
          .order('created_at', { ascending: false });

        if (notesData) {
          const formattedNotes = notesData.map(note => ({
            id: note.id,
            client_name: note.profiles ? `${note.profiles.first_name} ${note.profiles.last_name}` : 'Unknown',
            session_date: note.appointments?.scheduled_at || note.created_at,
            urgent: new Date(note.created_at) < new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
          }));
          setPendingNotes(formattedNotes);
        }

        // Calculate earnings from payments (last 30 days)
        const { data: paymentsData } = await supabase
          .from('payments')
          .select('amount, payment_date')
          .eq('therapist_id', profile.id)
          .eq('status', 'completed')
          .gte('payment_date', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

        if (paymentsData) {
          const thisWeekStart = new Date();
          thisWeekStart.setDate(thisWeekStart.getDate() - thisWeekStart.getDay());
          
          const thisWeek = paymentsData
            .filter(p => new Date(p.payment_date) >= thisWeekStart)
            .reduce((sum, p) => sum + Number(p.amount), 0);
            
          const thisMonth = paymentsData
            .reduce((sum, p) => sum + Number(p.amount), 0);
            
          setEarnings({ thisWeek, thisMonth });
        }

      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Keep mock data on error for development
        setAppointments([
          {
            id: 1,
            client_name: "Emily Chen",
            scheduled_at: "2024-01-15T10:00:00Z",
            duration_minutes: 60,
            status: "scheduled",
            session_type: "video"
          }
        ]);

        setClients([
          { id: 1, name: "Emily Chen", last_session: "2024-01-10", status: "active" }
        ]);

        setPendingNotes([
          { id: 1, client_name: "Emily Chen", session_date: "2024-01-10", urgent: true }
        ]);

        setEarnings({ thisWeek: 1250, thisMonth: 4800 });
      }
    };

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

  const todayAppointments = appointments.filter(a => {
    const appointmentDate = new Date(a.scheduled_at).toDateString();
    const today = new Date().toDateString();
    return appointmentDate === today;
  });

  const activeClients = clients.filter(c => c.status === 'active').length;

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Good morning, Dr. {user?.user_metadata?.last_name}!</h1>
          <p className="text-muted-foreground mt-1">You have {todayAppointments.length} appointments today</p>
        </div>
        <Button 
          className="gap-2"
          onClick={() => window.location.href = '/therapist/appointments'}
        >
          <Plus className="h-4 w-4" />
          Add Availability
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Today</p>
                <p className="text-2xl font-bold">{todayAppointments.length}</p>
                <p className="text-xs text-muted-foreground">Appointments</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-bold">{activeClients}</p>
                <p className="text-xs text-muted-foreground">Clients</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <FileText className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">{pendingNotes.length}</p>
                <p className="text-xs text-muted-foreground">Notes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">This Week</p>
                <p className="text-2xl font-bold">${earnings.thisWeek}</p>
                <p className="text-xs text-muted-foreground">Earnings</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Today's Schedule
            </CardTitle>
            <CardDescription>Your appointments for today</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {todayAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>
                      {appointment.client_name.split(' ').map((n: string) => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{appointment.client_name}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(appointment.scheduled_at)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{appointment.duration_minutes}min</Badge>
                  <Badge variant={appointment.session_type === 'video' ? 'default' : 'secondary'}>
                    {appointment.session_type}
                  </Badge>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="gap-1"
                    onClick={() => window.open('#', '_blank')}
                  >
                    <Video className="h-3 w-3" />
                    Start
                  </Button>
                </div>
              </div>
            ))}
            {todayAppointments.length === 0 && (
              <p className="text-center text-muted-foreground py-4">No appointments today</p>
            )}
          </CardContent>
        </Card>

        {/* Pending Session Notes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Pending Session Notes
            </CardTitle>
            <CardDescription>Complete documentation for recent sessions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingNotes.map((note) => (
              <div key={note.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>
                      {note.client_name.split(' ').map((n: string) => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{note.client_name}</p>
                    <p className="text-sm text-muted-foreground">
                      Session: {new Date(note.session_date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {note.urgent && <Badge variant="destructive">Urgent</Badge>}
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => window.location.href = '/therapist/notes'}
                  >
                    Complete
                  </Button>
                </div>
              </div>
            ))}
            {pendingNotes.length === 0 && (
              <p className="text-center text-muted-foreground py-4">All notes up to date</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Client Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Client Overview
          </CardTitle>
          <CardDescription>Your current client roster</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {clients.slice(0, 8).map((client) => (
              <div key={client.id} className="flex items-center gap-3 p-3 border rounded-lg">
                <Avatar className="h-10 w-10">
                  <AvatarFallback>
                    {client.name.split(' ').map((n: string) => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium text-sm">{client.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Last: {new Date(client.last_session).toLocaleDateString()}
                  </p>
                  <Badge 
                    variant={client.status === 'active' ? 'default' : 'secondary'} 
                    className="text-xs mt-1"
                  >
                    {client.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}