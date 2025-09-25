import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, Clock, Video, Phone, MapPin, Plus, Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ClientAppointmentsProps {
  user: any;
}

export function ClientAppointments({ user }: ClientAppointmentsProps) {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Mock appointments data - will be replaced with real API calls
    setAppointments([
      {
        id: 1,
        therapist_name: "Dr. Sarah Johnson",
        therapist_specialty: "Anxiety & Depression",
        scheduled_at: "2024-01-15T14:00:00Z",
        duration_minutes: 60,
        status: "scheduled",
        session_type: "video",
        therapist_avatar: null,
        location: null,
        price: 120
      },
      {
        id: 2,
        therapist_name: "Dr. Sarah Johnson",
        scheduled_at: "2024-01-22T14:00:00Z",
        duration_minutes: 60,
        status: "scheduled",
        session_type: "video",
        therapist_avatar: null,
        price: 120
      },
      {
        id: 3,
        therapist_name: "Dr. Michael Chen",
        therapist_specialty: "Family Therapy",
        scheduled_at: "2024-01-08T16:00:00Z",
        duration_minutes: 50,
        status: "completed",
        session_type: "phone",
        therapist_avatar: null,
        price: 100
      },
      {
        id: 4,
        therapist_name: "Dr. Emily Rodriguez",
        therapist_specialty: "Trauma Therapy",
        scheduled_at: "2024-01-25T10:00:00Z",
        duration_minutes: 60,
        status: "scheduled",
        session_type: "in_person",
        therapist_avatar: null,
        location: "123 Main St, Suite 200",
        price: 140
      }
    ]);
  }, []);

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
  
  const handleScheduleNew = () => {
    window.location.href = '/client/therapist';
  };

  const handleJoinSession = (appointmentId: number) => {
    window.open(`/session/${appointmentId}`, '_blank');
  };

  const handleReschedule = (appointmentId: number) => {
    alert(`Reschedule functionality for appointment ${appointmentId}`);
  };

  const handleCancel = (appointmentId: number) => {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      alert(`Cancel functionality for appointment ${appointmentId}`);
    }
  };

  const filteredAppointments = appointments.filter(appointment => {
    const matchesFilter = filter === "all" || appointment.status === filter;
    const matchesSearch = searchTerm === "" || 
      appointment.therapist_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.therapist_specialty?.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const upcomingAppointments = filteredAppointments.filter(a => 
    new Date(a.scheduled_at) > new Date() && a.status === 'scheduled'
  );

  const pastAppointments = filteredAppointments.filter(a => 
    new Date(a.scheduled_at) < new Date() || a.status === 'completed'
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Appointments</h1>
          <p className="text-muted-foreground mt-1">Manage your therapy sessions</p>
        </div>
        <Button 
          className="gap-2"
          onClick={handleScheduleNew}
        >
          <Plus className="h-4 w-4" />
          Schedule New Appointment
        </Button>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by therapist name or specialty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Appointments</SelectItem>
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-primary" />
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
              <Clock className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">{pastAppointments.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Video className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="text-2xl font-bold">{appointments.filter(a => 
                  new Date(a.scheduled_at).getMonth() === new Date().getMonth()
                ).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Appointments */}
      {upcomingAppointments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Appointments</CardTitle>
            <CardDescription>Your scheduled therapy sessions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingAppointments.map((appointment) => {
              const SessionIcon = getSessionIcon(appointment.session_type);
              return (
                <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={appointment.therapist_avatar} />
                      <AvatarFallback>
                        {appointment.therapist_name.split(' ').map((n: string) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{appointment.therapist_name}</h3>
                      {appointment.therapist_specialty && (
                        <p className="text-sm text-muted-foreground">{appointment.therapist_specialty}</p>
                      )}
                      <p className="text-sm text-muted-foreground">
                        {formatDate(appointment.scheduled_at)}
                      </p>
                      {appointment.location && (
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {appointment.location}
                        </p>
                      )}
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
                        onClick={() => handleJoinSession(appointment.id)}
                      >
                        Join Session
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {/* Past Appointments */}
      {pastAppointments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Past Appointments</CardTitle>
            <CardDescription>Your completed therapy sessions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pastAppointments.map((appointment) => {
              const SessionIcon = getSessionIcon(appointment.session_type);
              return (
                <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg opacity-75">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={appointment.therapist_avatar} />
                      <AvatarFallback>
                        {appointment.therapist_name.split(' ').map((n: string) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{appointment.therapist_name}</h3>
                      {appointment.therapist_specialty && (
                        <p className="text-sm text-muted-foreground">{appointment.therapist_specialty}</p>
                      )}
                      <p className="text-sm text-muted-foreground">
                        {formatDate(appointment.scheduled_at)}
                      </p>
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
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => alert('View session notes and feedback')}
                    >
                      View Notes
                    </Button>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {filteredAppointments.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No appointments found</h3>
            <p className="text-muted-foreground mb-4">
              {filter === "all" 
                ? "You don't have any appointments yet." 
                : `No appointments found with status: ${filter}`}
            </p>
            <Button onClick={handleScheduleNew}>
              <Plus className="h-4 w-4 mr-2" />
              Schedule Your First Appointment
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}