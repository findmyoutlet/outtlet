import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, Users, Calendar, MessageSquare, FileText, MoreHorizontal, Eye, Edit, Phone, Video } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface TherapistClientsProps {
  user: any;
}

export function TherapistClients({ user }: TherapistClientsProps) {
  const [clients, setClients] = useState<any[]>([]);
  const [filteredClients, setFilteredClients] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClient, setSelectedClient] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const { data: therapistProfile } = await supabase
          .from('profiles')
          .select('id')
          .eq('user_id', user.id)
          .single();

        if (!therapistProfile) return;

        // Get clients through appointments
        const { data: appointmentsData } = await supabase
          .from('appointments')
          .select(`
            client_id,
            scheduled_at,
            status
          `)
          .eq('therapist_id', therapistProfile.id)
          .order('scheduled_at', { ascending: false });

        // Get unique client IDs
        const clientIds = [...new Set(appointmentsData?.map(a => a.client_id) || [])];
        
        if (clientIds.length === 0) {
          setClients([]);
          setFilteredClients([]);
          return;
        }

        // Get client profiles
        const { data: clientProfiles } = await supabase
          .from('profiles')
          .select(`
            id,
            first_name,
            last_name,
            email,
            avatar_url,
            phone
          `)
          .in('id', clientIds);

        // Get client details
        const { data: clientDetails } = await supabase
          .from('client_details')
          .select(`
            profile_id,
            therapy_goals,
            preferred_communication_style,
            previous_therapy_experience
          `)
          .in('profile_id', clientIds);

        // Combine data
        const clientsArray = clientProfiles?.map(profile => {
          const details = clientDetails?.find(d => d.profile_id === profile.id);
          const clientAppointments = appointmentsData?.filter(a => a.client_id === profile.id) || [];
          
          // Calculate session stats
          const totalSessions = clientAppointments.length;
          const lastSession = clientAppointments[0]?.scheduled_at || null;
          const nextSession = clientAppointments
            .filter(a => a.status === 'scheduled' && new Date(a.scheduled_at) > new Date())
            .sort((a, b) => new Date(a.scheduled_at).getTime() - new Date(b.scheduled_at).getTime())[0]?.scheduled_at || null;

          return {
            ...profile,
            client_details: details ? [details] : [],
            lastSession,
            totalSessions,
            nextSession
          };
        }) || [];
        setClients(clientsArray);
        setFilteredClients(clientsArray);

      } catch (error) {
        console.error('Error fetching clients:', error);
        toast({
          title: "Error",
          description: "Failed to load clients",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchClients();
  }, [user.id, toast]);

  useEffect(() => {
    const filtered = clients.filter(client =>
      `${client.first_name} ${client.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredClients(filtered);
  }, [searchTerm, clients]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getClientStatus = (client: any) => {
    if (client.nextSession) {
      return { status: 'Active', variant: 'default' as const };
    }
    
    const daysSinceLastSession = client.lastSession 
      ? Math.floor((new Date().getTime() - new Date(client.lastSession).getTime()) / (1000 * 60 * 60 * 24))
      : null;
    
    if (daysSinceLastSession === null || daysSinceLastSession > 30) {
      return { status: 'Inactive', variant: 'secondary' as const };
    }
    
    return { status: 'Recent', variant: 'outline' as const };
  };

  const handleViewClient = (client: any) => {
    setSelectedClient(client);
    setDialogOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Client Management</h1>
        <p className="text-muted-foreground">Manage your client relationships and session history</p>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="all">All Clients ({filteredClients.length})</TabsTrigger>
            <TabsTrigger value="active">
              Active ({filteredClients.filter(c => getClientStatus(c).status === 'Active').length})
            </TabsTrigger>
            <TabsTrigger value="recent">
              Recent ({filteredClients.filter(c => getClientStatus(c).status === 'Recent').length})
            </TabsTrigger>
          </TabsList>

          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search clients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
          </div>
        </div>

        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-4">
            {filteredClients.map((client) => {
              const clientStatus = getClientStatus(client);
              return (
                <Card key={client.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={client.avatar_url} />
                          <AvatarFallback>
                            {client.first_name?.[0]}{client.last_name?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-lg">
                            {client.first_name} {client.last_name}
                          </h3>
                          <p className="text-sm text-muted-foreground">{client.email}</p>
                          <div className="flex items-center gap-4 mt-1">
                            <span className="text-xs text-muted-foreground">
                              {client.totalSessions} sessions
                            </span>
                            <span className="text-xs text-muted-foreground">
                              Last: {client.lastSession ? formatDate(client.lastSession) : 'Never'}
                            </span>
                            {client.nextSession && (
                              <span className="text-xs text-muted-foreground">
                                Next: {formatDate(client.nextSession)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Badge variant={clientStatus.variant}>
                          {clientStatus.status}
                        </Badge>
                        <div className="flex gap-1">
                          <Button size="sm" variant="ghost" onClick={() => handleViewClient(client)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <MessageSquare className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Calendar className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <FileText className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    {client.client_details?.[0]?.therapy_goals && (
                      <div className="mt-4">
                        <div className="flex flex-wrap gap-2">
                          {client.client_details[0].therapy_goals.slice(0, 3).map((goal: string) => (
                            <Badge key={goal} variant="outline" className="text-xs">
                              {goal}
                            </Badge>
                          ))}
                          {client.client_details[0].therapy_goals.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{client.client_details[0].therapy_goals.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="active" className="space-y-4">
          <div className="grid gap-4">
            {filteredClients
              .filter(client => getClientStatus(client).status === 'Active')
              .map((client) => {
                const clientStatus = getClientStatus(client);
                return (
                  <Card key={client.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={client.avatar_url} />
                            <AvatarFallback>
                              {client.first_name?.[0]}{client.last_name?.[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold text-lg">
                              {client.first_name} {client.last_name}
                            </h3>
                            <p className="text-sm text-muted-foreground">{client.email}</p>
                            <div className="flex items-center gap-4 mt-1">
                              <span className="text-xs text-muted-foreground">
                                Next: {client.nextSession ? formatDate(client.nextSession) : 'Not scheduled'}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Badge variant={clientStatus.variant}>
                            {clientStatus.status}
                          </Badge>
                          <div className="flex gap-1">
                            <Button size="sm" variant="ghost" onClick={() => handleViewClient(client)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Video className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <MessageSquare className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
          </div>
        </TabsContent>

        <TabsContent value="recent" className="space-y-4">
          <div className="grid gap-4">
            {filteredClients
              .filter(client => getClientStatus(client).status === 'Recent')
              .map((client) => {
                const clientStatus = getClientStatus(client);
                return (
                  <Card key={client.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={client.avatar_url} />
                            <AvatarFallback>
                              {client.first_name?.[0]}{client.last_name?.[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold text-lg">
                              {client.first_name} {client.last_name}
                            </h3>
                            <p className="text-sm text-muted-foreground">{client.email}</p>
                            <div className="flex items-center gap-4 mt-1">
                              <span className="text-xs text-muted-foreground">
                                Last session: {client.lastSession ? formatDate(client.lastSession) : 'Never'}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Badge variant={clientStatus.variant}>
                            {clientStatus.status}
                          </Badge>
                          <div className="flex gap-1">
                            <Button size="sm" variant="ghost" onClick={() => handleViewClient(client)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Calendar className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <MessageSquare className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
          </div>
        </TabsContent>
      </Tabs>

      {/* Client Details Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Client Details</DialogTitle>
            <DialogDescription>
              Detailed information about {selectedClient?.first_name} {selectedClient?.last_name}
            </DialogDescription>
          </DialogHeader>
          
          {selectedClient && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={selectedClient.avatar_url} />
                  <AvatarFallback className="text-lg">
                    {selectedClient.first_name?.[0]}{selectedClient.last_name?.[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-semibold">
                    {selectedClient.first_name} {selectedClient.last_name}
                  </h3>
                  <p className="text-muted-foreground">{selectedClient.email}</p>
                  {selectedClient.phone && (
                    <p className="text-sm text-muted-foreground">{selectedClient.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Session Summary</h4>
                  <div className="space-y-1 text-sm">
                    <p>Total Sessions: {selectedClient.totalSessions}</p>
                    <p>Last Session: {selectedClient.lastSession ? formatDate(selectedClient.lastSession) : 'Never'}</p>
                    <p>Next Session: {selectedClient.nextSession ? formatDate(selectedClient.nextSession) : 'Not scheduled'}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Status</h4>
                  <Badge variant={getClientStatus(selectedClient).variant}>
                    {getClientStatus(selectedClient).status}
                  </Badge>
                </div>
              </div>

              {selectedClient.client_details?.[0]?.therapy_goals && (
                <div>
                  <h4 className="font-medium mb-2">Therapy Goals</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedClient.client_details[0].therapy_goals.map((goal: string) => (
                      <Badge key={goal} variant="outline">
                        {goal}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {selectedClient.client_details?.[0]?.preferred_communication_style && (
                <div>
                  <h4 className="font-medium mb-2">Communication Preferences</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedClient.client_details[0].preferred_communication_style}
                  </p>
                </div>
              )}

              <div className="flex gap-2 pt-4">
                <Button>
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
                <Button variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Session
                </Button>
                <Button variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Session Notes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}