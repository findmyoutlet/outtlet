import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import MessagingInterface from "@/components/MessagingInterface";
import VoiceTherapyAssistant from "@/components/VoiceTherapyAssistant";
import VideoCallInterface from "@/components/VideoCallInterface";
import SessionManagement from "@/components/SessionManagement";
import PaymentManagement from "@/components/PaymentManagement";
import InsuranceManagement from "@/components/InsuranceManagement";
import TherapistDiscovery from "@/components/TherapistDiscovery";
import MatchingPreferences from "@/components/MatchingPreferences";
import { 
  Calendar, 
  MessageCircle, 
  Video, 
  Heart, 
  Target, 
  CreditCard,
  Clock,
  User,
  FileText,
  Star,
  Phone,
  Search,
  Settings
} from "lucide-react";

interface ClientDashboardProps {
  user: any;
}

export default function ClientDashboard({ user }: ClientDashboardProps) {
  const [selectedTab, setSelectedTab] = useState("overview");
  const [showVideoCall, setShowVideoCall] = useState(false);

  // Mock data
  const upcomingAppointments = [
    {
      id: 1,
      therapist: "Dr. Sarah Johnson",
      date: "Today",
      time: "2:00 PM",
      type: "Video Session",
      avatar: "/placeholder.svg"
    },
    {
      id: 2,
      therapist: "Dr. Michael Chen",
      date: "Tomorrow",
      time: "10:00 AM",
      type: "In-Person",
      avatar: "/placeholder.svg"
    }
  ];

  const therapist = {
    name: "Dr. Sarah Johnson",
    specialty: "Anxiety & Depression",
    rating: 4.9,
    sessions: 12,
    avatar: "/placeholder.svg"
  };

  const mentalHealthGoals = [
    { goal: "Reduce anxiety levels", progress: 75 },
    { goal: "Improve sleep quality", progress: 60 },
    { goal: "Better stress management", progress: 85 }
  ];

  const recentMessages = [
    {
      from: "Dr. Sarah Johnson",
      message: "Great progress in our last session! Remember to practice the breathing exercises we discussed.",
      time: "2 hours ago"
    },
    {
      from: "Support Team",
      message: "Your insurance claim has been processed successfully.",
      time: "1 day ago"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-primary">Outlet</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <MessageCircle className="h-5 w-5" />
            </Button>
            <Avatar>
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome back, John!</h2>
          <p className="text-muted-foreground">Here's your mental health journey overview</p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="therapists">My Therapist</TabsTrigger>
            <TabsTrigger value="goals">Goals</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
            <TabsTrigger value="assistant">AI Assistant</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Quick Stats */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Next Session</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">Today</div>
                  <p className="text-xs text-muted-foreground">2:00 PM with Dr. Johnson</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
                  <Video className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">This month: 4</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Goal Progress</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">73%</div>
                  <p className="text-xs text-muted-foreground">Average across all goals</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Coverage</CardTitle>
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">100%</div>
                  <p className="text-xs text-muted-foreground">Insurance covered</p>
                </CardContent>
              </Card>
            </div>

            {/* Upcoming Appointments & Messages */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Appointments</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarImage src={appointment.avatar} />
                          <AvatarFallback>{appointment.therapist.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{appointment.therapist}</p>
                          <p className="text-sm text-muted-foreground">{appointment.date} at {appointment.time}</p>
                          <Badge variant="secondary" className="text-xs">{appointment.type}</Badge>
                        </div>
                      </div>
                      <Button size="sm" onClick={() => setShowVideoCall(true)}>
                        <Video className="h-4 w-4 mr-2" />
                        Join
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full">
                    <Calendar className="h-4 w-4 mr-2" />
                    Book New Session
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Messages</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentMessages.map((message, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <p className="font-medium text-sm">{message.from}</p>
                        <p className="text-xs text-muted-foreground">{message.time}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">{message.message}</p>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    View All Messages
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Mental Health Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Mental Health Goals Progress</CardTitle>
                <CardDescription>Track your journey towards better mental health</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {mentalHealthGoals.map((goal, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">{goal.goal}</p>
                      <p className="text-sm text-muted-foreground">{goal.progress}%</p>
                    </div>
                    <Progress value={goal.progress} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appointments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>My Appointments</CardTitle>
                <CardDescription>Manage your therapy sessions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-6 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={appointment.avatar} />
                          <AvatarFallback>{appointment.therapist.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{appointment.therapist}</p>
                          <p className="text-muted-foreground">{appointment.date} at {appointment.time}</p>
                          <Badge variant="secondary">{appointment.type}</Badge>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Phone className="h-4 w-4 mr-2" />
                          Reschedule
                        </Button>
                        <Button size="sm" onClick={() => setShowVideoCall(true)}>
                          <Video className="h-4 w-4 mr-2" />
                          Join Session
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-6">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule New Appointment
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="therapists" className="space-y-6">
            <Tabs defaultValue="current" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="current">Current Therapist</TabsTrigger>
                <TabsTrigger value="discover">
                  <Search className="h-4 w-4 mr-2" />
                  Find Therapists
                </TabsTrigger>
                <TabsTrigger value="preferences">
                  <Settings className="h-4 w-4 mr-2" />
                  Preferences
                </TabsTrigger>
              </TabsList>

              <TabsContent value="current" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>My Current Therapist</CardTitle>
                    <CardDescription>Your assigned mental health professional</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start space-x-6">
                      <Avatar className="h-24 w-24">
                        <AvatarImage src={therapist.avatar} />
                        <AvatarFallback>{therapist.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="text-2xl font-semibold">{therapist.name}</h3>
                        <p className="text-muted-foreground mb-2">{therapist.specialty}</p>
                        <div className="flex items-center space-x-4 mb-4">
                          <div className="flex items-center">
                            <Star className="h-4 w-4 fill-primary text-primary mr-1" />
                            <span className="font-medium">{therapist.rating}</span>
                          </div>
                          <div className="text-muted-foreground">
                            {therapist.sessions} sessions completed
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button>
                            <MessageCircle className="h-4 w-4 mr-2" />
                            Message
                          </Button>
                          <Button variant="outline">
                            <Calendar className="h-4 w-4 mr-2" />
                            Book Session
                          </Button>
                          <Button variant="outline">
                            <User className="h-4 w-4 mr-2" />
                            View Full Profile
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t">
                      <h4 className="font-semibold mb-3">Recent Session Notes</h4>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <p className="text-sm text-muted-foreground">
                          "John showed excellent progress with anxiety management techniques. Continue practicing deep breathing exercises daily. Next session we'll focus on cognitive restructuring for work-related stress."
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">Last session: 3 days ago</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="discover" className="space-y-6">
                <TherapistDiscovery />
              </TabsContent>

              <TabsContent value="preferences" className="space-y-6">
                <MatchingPreferences />
              </TabsContent>
            </Tabs>
          </TabsContent>

          <TabsContent value="goals" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>My Mental Health Plan</CardTitle>
                <CardDescription>Track your progress towards your mental health goals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {mentalHealthGoals.map((goal, index) => (
                  <div key={index} className="p-6 border rounded-lg">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="font-semibold">{goal.goal}</h4>
                      <Badge variant={goal.progress >= 75 ? "default" : "secondary"}>
                        {goal.progress >= 75 ? "On Track" : "In Progress"}
                      </Badge>
                    </div>
                    <Progress value={goal.progress} className="h-3 mb-2" />
                    <p className="text-sm text-muted-foreground">{goal.progress}% complete</p>
                  </div>
                ))}
                <Button className="w-full">
                  <Target className="h-4 w-4 mr-2" />
                  Add New Goal
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="billing" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <PaymentManagement userType="client" user={user} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Insurance Coverage</CardTitle>
                </CardHeader>
                <CardContent>
                  <InsuranceManagement userType="client" user={user} />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="messages" className="space-y-6">
            <MessagingInterface userType="client" />
          </TabsContent>

          <TabsContent value="assistant" className="space-y-6">
            <VoiceTherapyAssistant userType="client" />
          </TabsContent>
        </Tabs>
      </div>

      {/* Video Call Modal */}
      {showVideoCall && (
        <div className="fixed inset-0 bg-background z-50">
          <VideoCallInterface 
            userType="client" 
            callType="session"
            onEndCall={() => setShowVideoCall(false)}
          />
        </div>
      )}
    </div>
  );
}