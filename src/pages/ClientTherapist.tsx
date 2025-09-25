import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MessageSquare, Star, Phone, Video, Clock, MapPin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface ClientTherapistProps {
  user: any;
}

export function ClientTherapist({ user }: ClientTherapistProps) {
  const [therapist, setTherapist] = useState<any>(null);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchTherapistData = async () => {
      try {
        // Get client's profile
        const { data: clientProfile } = await supabase
          .from('profiles')
          .select('id')
          .eq('user_id', user.id)
          .single();

        if (!clientProfile) return;

        // Get therapist from appointments
        const { data: appointmentsData } = await supabase
          .from('appointments')
          .select(`
            *,
            therapist:therapist_id (
              id,
              first_name,
              last_name,
              avatar_url,
              bio,
              therapist_details (
                specialties,
                license_state,
                experience_years,
                verification_status
              )
            )
          `)
          .eq('client_id', clientProfile.id)
          .order('scheduled_at', { ascending: false })
          .limit(5);

        if (appointmentsData && appointmentsData.length > 0) {
          setTherapist(appointmentsData[0].therapist);
          setAppointments(appointmentsData);
        }

      } catch (error) {
        console.error('Error fetching therapist data:', error);
        toast({
          title: "Error",
          description: "Failed to load therapist information",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchTherapistData();
  }, [user.id, toast]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!therapist) {
    return (
      <div className="container mx-auto p-6 max-w-4xl">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">No Therapist Assigned</h1>
          <p className="text-muted-foreground mb-6">
            You haven't been matched with a therapist yet. Book an appointment to get started.
          </p>
          <Button>Browse Therapists</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl space-y-6">
      <h1 className="text-3xl font-bold">My Therapist</h1>

      {/* Therapist Profile Card */}
      <Card>
        <CardHeader>
          <div className="flex items-start gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={therapist.avatar_url} />
              <AvatarFallback className="text-lg">
                {therapist.first_name?.[0]}{therapist.last_name?.[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <CardTitle className="text-2xl">
                  Dr. {therapist.first_name} {therapist.last_name}
                </CardTitle>
                {therapist.therapist_details?.[0]?.verification_status === 'verified' && (
                  <Badge variant="secondary">Verified</Badge>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {therapist.therapist_details?.[0]?.license_state || 'Licensed'}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {therapist.therapist_details?.[0]?.experience_years || 0}+ years experience
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {therapist.therapist_details?.[0]?.specialties?.map((specialty: string) => (
                  <Badge key={specialty} variant="outline">{specialty}</Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Button size="sm">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
                <Button size="sm" variant="outline">
                  <Video className="h-4 w-4 mr-2" />
                  Video Call
                </Button>
                <Button size="sm" variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Session
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        {therapist.bio && (
          <CardContent>
            <h3 className="font-semibold mb-2">About</h3>
            <p className="text-muted-foreground">{therapist.bio}</p>
          </CardContent>
        )}
      </Card>

      {/* Recent Sessions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Sessions</CardTitle>
          <CardDescription>Your session history with Dr. {therapist.first_name}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    {appointment.session_type === 'video' ? (
                      <Video className="h-4 w-4 text-primary" />
                    ) : (
                      <Phone className="h-4 w-4 text-primary" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{formatDate(appointment.scheduled_at)}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatTime(appointment.scheduled_at)} • {appointment.duration_minutes} minutes
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge 
                    variant={appointment.status === 'completed' ? 'default' : 'secondary'}
                  >
                    {appointment.status}
                  </Badge>
                  {appointment.status === 'completed' && (
                    <Button size="sm" variant="ghost">
                      <Star className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="h-20 flex flex-col gap-2">
              <Calendar className="h-6 w-6" />
              Schedule Session
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <MessageSquare className="h-6 w-6" />
              Send Message
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Star className="h-6 w-6" />
              Leave Review
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}