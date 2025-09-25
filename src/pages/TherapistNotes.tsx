import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Search, Plus, Edit, Eye, AlertCircle, Calendar, User } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface TherapistNotesProps {
  user: any;
}

export function TherapistNotes({ user }: TherapistNotesProps) {
  const [sessionNotes, setSessionNotes] = useState<any[]>([]);
  const [filteredNotes, setFilteredNotes] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNote, setSelectedNote] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newNoteDialog, setNewNoteDialog] = useState(false);
  const { toast } = useToast();

  const [noteForm, setNoteForm] = useState({
    session_summary: '',
    progress_notes: '',
    homework_assignments: '',
    treatment_plan: '',
    next_session_goals: '',
    risk_assessment: ''
  });

  useEffect(() => {
    const fetchSessionNotes = async () => {
      try {
        const { data: therapistProfile } = await supabase
          .from('profiles')
          .select('id')
          .eq('user_id', user.id)
          .single();

        if (!therapistProfile) return;

        const { data: notesData } = await supabase
          .from('session_notes')
          .select(`
            *,
            appointment:appointment_id (
              scheduled_at,
              duration_minutes,
              session_type
            )
          `)
          .eq('therapist_id', therapistProfile.id)
          .order('created_at', { ascending: false });

        // Get client info for each note
        if (notesData && notesData.length > 0) {
          const clientIds = [...new Set(notesData.map(note => note.client_id))];
          
          const { data: clientData } = await supabase
            .from('profiles')
            .select('id, first_name, last_name, avatar_url')
            .in('id', clientIds);

          const notesWithClients = notesData.map(note => ({
            ...note,
            client: clientData?.find(client => client.id === note.client_id)
          }));

          setSessionNotes(notesWithClients);
          setFilteredNotes(notesWithClients);
        }

      } catch (error) {
        console.error('Error fetching session notes:', error);
        toast({
          title: "Error",
          description: "Failed to load session notes",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchSessionNotes();
  }, [user.id, toast]);

  useEffect(() => {
    const filtered = sessionNotes.filter(note =>
      note.client?.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.client?.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.session_summary?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredNotes(filtered);
  }, [searchTerm, sessionNotes]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleViewNote = (note: any) => {
    setSelectedNote(note);
    setDialogOpen(true);
  };

  const handleInputChange = (field: string, value: string) => {
    setNoteForm(prev => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setNoteForm({
      session_summary: '',
      progress_notes: '',
      homework_assignments: '',
      treatment_plan: '',
      next_session_goals: '',
      risk_assessment: ''
    });
  };

  const getPriorityColor = (note: any) => {
    if (note.risk_assessment && note.risk_assessment.toLowerCase().includes('high')) {
      return 'destructive';
    }
    if (note.risk_assessment && note.risk_assessment.toLowerCase().includes('medium')) {
      return 'secondary';
    }
    return 'outline';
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Session Notes</h1>
            <p className="text-muted-foreground">Manage and review client session documentation</p>
          </div>
          <Dialog open={newNoteDialog} onOpenChange={setNewNoteDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Note
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Session Note</DialogTitle>
                <DialogDescription>
                  Document session details and client progress
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                <div className="space-y-2">
                  <Label htmlFor="session_summary">Session Summary</Label>
                  <Textarea
                    id="session_summary"
                    placeholder="Brief overview of the session..."
                    value={noteForm.session_summary}
                    onChange={(e) => handleInputChange('session_summary', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="progress_notes">Progress Notes</Label>
                  <Textarea
                    id="progress_notes"
                    placeholder="Client progress and observations..."
                    value={noteForm.progress_notes}
                    onChange={(e) => handleInputChange('progress_notes', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="homework_assignments">Homework Assignments</Label>
                  <Textarea
                    id="homework_assignments"
                    placeholder="Assignments and exercises for client..."
                    value={noteForm.homework_assignments}
                    onChange={(e) => handleInputChange('homework_assignments', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="treatment_plan">Treatment Plan Updates</Label>
                  <Textarea
                    id="treatment_plan"
                    placeholder="Updates to treatment approach..."
                    value={noteForm.treatment_plan}
                    onChange={(e) => handleInputChange('treatment_plan', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="next_session_goals">Next Session Goals</Label>
                  <Textarea
                    id="next_session_goals"
                    placeholder="Goals for the next session..."
                    value={noteForm.next_session_goals}
                    onChange={(e) => handleInputChange('next_session_goals', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="risk_assessment">Risk Assessment</Label>
                  <Textarea
                    id="risk_assessment"
                    placeholder="Any risk factors or concerns..."
                    value={noteForm.risk_assessment}
                    onChange={(e) => handleInputChange('risk_assessment', e.target.value)}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => { setNewNoteDialog(false); resetForm(); }}>
                  Cancel
                </Button>
                <Button onClick={() => { setNewNoteDialog(false); resetForm(); }}>
                  Save Note
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="all">All Notes ({filteredNotes.length})</TabsTrigger>
            <TabsTrigger value="recent">
              Recent ({filteredNotes.filter(n => 
                (new Date().getTime() - new Date(n.created_at).getTime()) / (1000 * 60 * 60 * 24) <= 7
              ).length})
            </TabsTrigger>
            <TabsTrigger value="urgent">
              Urgent ({filteredNotes.filter(n => 
                n.risk_assessment && n.risk_assessment.toLowerCase().includes('high')
              ).length})
            </TabsTrigger>
          </TabsList>

          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
          </div>
        </div>

        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-4">
            {filteredNotes.map((note) => (
              <Card key={note.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={note.client?.avatar_url} />
                        <AvatarFallback>
                          {note.client?.first_name?.[0]}{note.client?.last_name?.[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">
                          {note.client?.first_name} {note.client?.last_name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          Session: {note.appointment ? formatDateTime(note.appointment.scheduled_at) : 'No appointment linked'}
                        </p>
                        <p className="text-sm mb-2 line-clamp-2">{note.session_summary}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>Created: {formatDate(note.created_at)}</span>
                          {note.updated_at !== note.created_at && (
                            <span>• Updated: {formatDate(note.updated_at)}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      {note.risk_assessment && (
                        <Badge variant={getPriorityColor(note)} className="mb-2">
                          <AlertCircle className="h-3 w-3 mr-1" />
                          {note.risk_assessment.toLowerCase().includes('high') ? 'High Risk' :
                           note.risk_assessment.toLowerCase().includes('medium') ? 'Medium Risk' : 'Low Risk'}
                        </Badge>
                      )}
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost" onClick={() => handleViewNote(note)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {filteredNotes.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No session notes found</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="recent" className="space-y-4">
          <div className="grid gap-4">
            {filteredNotes
              .filter(note => 
                (new Date().getTime() - new Date(note.created_at).getTime()) / (1000 * 60 * 60 * 24) <= 7
              )
              .map((note) => (
                <Card key={note.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={note.client?.avatar_url} />
                          <AvatarFallback>
                            {note.client?.first_name?.[0]}{note.client?.last_name?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-lg">
                            {note.client?.first_name} {note.client?.last_name}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-1">
                            {formatDate(note.created_at)}
                          </p>
                          <p className="text-sm line-clamp-2">{note.session_summary}</p>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" onClick={() => handleViewNote(note)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="urgent" className="space-y-4">
          <div className="grid gap-4">
            {filteredNotes
              .filter(note => 
                note.risk_assessment && note.risk_assessment.toLowerCase().includes('high')
              )
              .map((note) => (
                <Card key={note.id} className="border-red-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={note.client?.avatar_url} />
                          <AvatarFallback>
                            {note.client?.first_name?.[0]}{note.client?.last_name?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-lg">
                            {note.client?.first_name} {note.client?.last_name}
                          </h3>
                          <Badge variant="destructive" className="mb-2">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            High Risk
                          </Badge>
                          <p className="text-sm text-muted-foreground mb-1">
                            {formatDate(note.created_at)}
                          </p>
                          <p className="text-sm line-clamp-2">{note.risk_assessment}</p>
                        </div>
                      </div>
                      <Button size="sm" onClick={() => handleViewNote(note)}>
                        <Eye className="h-4 w-4 mr-2" />
                        Review
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Note Details Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Session Note Details</DialogTitle>
            <DialogDescription>
              {selectedNote?.client?.first_name} {selectedNote?.client?.last_name} - {selectedNote && formatDate(selectedNote.created_at)}
            </DialogDescription>
          </DialogHeader>
          
          {selectedNote && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={selectedNote.client?.avatar_url} />
                  <AvatarFallback>
                    {selectedNote.client?.first_name?.[0]}{selectedNote.client?.last_name?.[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">
                    {selectedNote.client?.first_name} {selectedNote.client?.last_name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Session: {selectedNote.appointment ? formatDateTime(selectedNote.appointment.scheduled_at) : 'No appointment linked'}
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                {selectedNote.session_summary && (
                  <div>
                    <h4 className="font-medium mb-2">Session Summary</h4>
                    <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                      {selectedNote.session_summary}
                    </p>
                  </div>
                )}

                {selectedNote.progress_notes && (
                  <div>
                    <h4 className="font-medium mb-2">Progress Notes</h4>
                    <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                      {selectedNote.progress_notes}
                    </p>
                  </div>
                )}

                {selectedNote.homework_assignments && (
                  <div>
                    <h4 className="font-medium mb-2">Homework Assignments</h4>
                    <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                      {selectedNote.homework_assignments}
                    </p>
                  </div>
                )}

                {selectedNote.treatment_plan && (
                  <div>
                    <h4 className="font-medium mb-2">Treatment Plan</h4>
                    <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                      {selectedNote.treatment_plan}
                    </p>
                  </div>
                )}

                {selectedNote.next_session_goals && (
                  <div>
                    <h4 className="font-medium mb-2">Next Session Goals</h4>
                    <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                      {selectedNote.next_session_goals}
                    </p>
                  </div>
                )}

                {selectedNote.risk_assessment && (
                  <div>
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <AlertCircle className="h-4 w-4" />
                      Risk Assessment
                    </h4>
                    <p className="text-sm text-muted-foreground bg-red-50 border border-red-200 p-3 rounded-lg">
                      {selectedNote.risk_assessment}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Note
                </Button>
                <Button variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Follow-up
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}