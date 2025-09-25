import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, Clock, Video, Phone, MapPin, Plus, CheckCircle, X, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface TherapistAppointmentsProps {
  user: any;
}

export function TherapistAppointments({ user }: TherapistAppointmentsProps) {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!user?.id) return;

      try {
        // Get therapist's profile ID
        const { data: profile } = await supabase
          .from('profiles')
          .select('id')
          .eq('user_id', user.id)
          .single();

        if (!profile) return;

        // Fetch appointments with client details
        const { data, error } = await supabase
          .from('appointments')
          .select(`
            id,
            scheduled_at,
            duration_minutes,
            status,
            session_type,
            price,
            notes_therapist,
            client_id,
            profiles!appointments_client_id_fkey(first_name, last_name, email, avatar_url)
          `)
          .eq('therapist_id', profile.id)
          .order('scheduled_at', { ascending: true });

        if (error) throw error;

        // Format appointments data
        const formattedAppointments = data?.map(apt => ({
          id: apt.id,
          client_name: apt.profiles ? `${apt.profiles.first_name} ${apt.profiles.last_name}` : 'Unknown Client',
          scheduled_at: apt.scheduled_at,
          duration_minutes: apt.duration_minutes,
          status: apt.status,
          session_type: apt.session_type,
          client_avatar: apt.profiles?.avatar_url,
          price: apt.price || 0,
          notes: apt.notes_therapist || '',
          client_email: apt.profiles?.email || ''
        })) || [];

        setAppointments(formattedAppointments);
      } catch (error) {
        console.error('Error fetching appointments:', error);
        toast({
          title: "Error",
          description: "Failed to load appointments. Please try again.",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [user?.id, toast]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'default';
      case 'pending_approval': return 'secondary';
      case 'completed': return 'secondary';
      case 'cancelled': return 'destructive';
      case 'in_progress': return 'default';
      default: return 'secondary';
    }
  };

  const getSessionIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'phone': return Phone;
      case 'in_person': return MapPin;
      default: return Video;
    }
  };

  const handleApproveAppointment = async (appointmentId: string) => {
    try {
      const { error } = await supabase
        .from('appointments')
        .update({ status: 'scheduled' })
        .eq('id', appointmentId);

      if (error) throw error;

      setAppointments(prev => 
        prev.map(apt => 
          apt.id === appointmentId 
            ? { ...apt, status: 'scheduled' }
            : apt
        )
      );

      toast({
        title: "Appointment Approved",
        description: "The appointment has been approved successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to approve appointment. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleDeclineAppointment = async (appointmentId: string) => {
    try {
      const { error } = await supabase
        .from('appointments')
        .update({ status: 'cancelled' })
        .eq('id', appointmentId);

      if (error) throw error;

      setAppointments(prev => 
        prev.map(apt => 
          apt.id === appointmentId 
            ? { ...apt, status: 'cancelled' }
            : apt
        )
      );

      toast({
        title: "Appointment Declined",
        description: "The appointment has been declined.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to decline appointment. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleStartSession = (appointmentId: number) => {
    window.open(`/session/${appointmentId}`, '_blank');
  };

  const handleReschedule = (appointmentId: number) => {
    alert(`Reschedule functionality for appointment ${appointmentId}`);
  };

  const handleBlockTimeSlot = () => {
    window.location.href = '/therapist/settings';
  };

  const filteredAppointments = appointments.filter(appointment => {
    if (filter === "all") return true;
    return appointment.status === filter;
  });

  const pendingAppointments = filteredAppointments.filter(a => a.status === 'pending_approval');
  const todayAppointments = filteredAppointments.filter(a => {
    const appointmentDate = new Date(a.scheduled_at).toDateString();
    const today = new Date().toDateString();
    return appointmentDate === today && a.status === 'scheduled';
  });
  const upcomingAppointments = filteredAppointments.filter(a => 
    new Date(a.scheduled_at) > new Date() && a.status === 'scheduled'
  );

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading appointments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Appointment Management</h1>
          <p className="text-muted-foreground mt-1">Manage your client appointments and schedule</p>
        </div>
        <Button 
          className="gap-2"
          onClick={handleBlockTimeSlot}
        >
          <Plus className="h-4 w-4" />
          Block Time Slot
        </Button>
      </div>

      {/* Filter */}
      <div className="flex justify-between items-center">
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Filter appointments" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Appointments</SelectItem>
            <SelectItem value="pending_approval">Pending Approval</SelectItem>
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">{pendingAppointments.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Today</p>
                <p className="text-2xl font-bold">{todayAppointments.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Upcoming</p>
                <p className="text-2xl font-bold">{upcomingAppointments.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Video className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">This Week</p>
                <p className="text-2xl font-bold">{appointments.filter(a => {
                  const appointmentDate = new Date(a.scheduled_at);
                  const today = new Date();
                  const weekStart = new Date(today.setDate(today.getDate() - today.getDay()));
                  const weekEnd = new Date(today.setDate(today.getDate() - today.getDay() + 6));
                  return appointmentDate >= weekStart && appointmentDate <= weekEnd;
                }).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Approval */}
      {pendingAppointments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-orange-600" />
              Pending Approval
            </CardTitle>
            <CardDescription>Review and approve client appointment requests</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingAppointments.map((appointment) => {
              const SessionIcon = getSessionIcon(appointment.session_type);
              return (
                <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg bg-orange-50 border-orange-200">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={appointment.client_avatar} />
                      <AvatarFallback>
                        {appointment.client_name.split(' ').map((n: string) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{appointment.client_name}</h3>
                      <p className="text-sm text-muted-foreground">{appointment.client_email}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(appointment.scheduled_at)}
                      </p>
                      <p className="text-sm text-muted-foreground">{appointment.notes}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-medium">${appointment.price}</p>
                      <p className="text-sm text-muted-foreground">{appointment.duration_minutes} min</p>
                    </div>
                    <Badge variant="outline" className="gap-1">
                      <SessionIcon className="h-3 w-3" />
                      {appointment.session_type.replace('_', ' ')}
                    </Badge>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDeclineAppointment(appointment.id)}
                        className="gap-1"
                      >
                        <X className="h-3 w-3" />
                        Decline
                      </Button>
                      <Button 
                        size="sm"
                        onClick={() => handleApproveAppointment(appointment.id)}
                        className="gap-1"
                      >
                        <CheckCircle className="h-3 w-3" />
                        Approve
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {/* Today's Schedule */}
      {todayAppointments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Today's Schedule
            </CardTitle>
            <CardDescription>Your appointments for today</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {todayAppointments.map((appointment) => {
              const SessionIcon = getSessionIcon(appointment.session_type);
              return (
                <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={appointment.client_avatar} />
                      <AvatarFallback>
                        {appointment.client_name.split(' ').map((n: string) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{appointment.client_name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(appointment.scheduled_at)}
                      </p>
                      <p className="text-sm text-muted-foreground">{appointment.notes}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <Badge variant={getStatusColor(appointment.status)}>
                        {appointment.status}
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-1">
                        {appointment.duration_minutes} min • ${appointment.price}
                      </p>
                    </div>
                    <Badge variant="outline" className="gap-1">
                      <SessionIcon className="h-3 w-3" />
                      {appointment.session_type.replace('_', ' ')}
                    </Badge>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleReschedule(appointment.id)}
                      >
                        Reschedule
                      </Button>
                      <Button 
                        size="sm"
                        onClick={() => handleStartSession(appointment.id)}
                      >
                        Start Session
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {/* All Appointments */}
      <Card>
        <CardHeader>
          <CardTitle>All Appointments</CardTitle>
          <CardDescription>Complete list of your appointments</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {filteredAppointments.map((appointment) => {
            const SessionIcon = getSessionIcon(appointment.session_type);
            const isPast = new Date(appointment.scheduled_at) < new Date();
            
            return (
              <div key={appointment.id} className={`flex items-center justify-between p-4 border rounded-lg ${isPast ? 'opacity-75' : ''}`}>
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={appointment.client_avatar} />
                    <AvatarFallback>
                      {appointment.client_name.split(' ').map((n: string) => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{appointment.client_name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(appointment.scheduled_at)}
                    </p>
                    <p className="text-sm text-muted-foreground">{appointment.notes}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <Badge variant={getStatusColor(appointment.status)}>
                      {appointment.status.replace('_', ' ')}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                      {appointment.duration_minutes} min • ${appointment.price}
                    </p>
                  </div>
                  <Badge variant="outline" className="gap-1">
                    <SessionIcon className="h-3 w-3" />
                    {appointment.session_type.replace('_', ' ')}
                  </Badge>
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                </div>
              </div>
            );
          })}
          {filteredAppointments.length === 0 && (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No appointments found</h3>
              <p className="text-muted-foreground">
                {filter === "all" 
                  ? "You don't have any appointments yet." 
                  : `No appointments found with status: ${filter.replace('_', ' ')}`}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}