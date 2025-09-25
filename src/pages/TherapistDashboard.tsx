import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import MessagingInterface from "@/components/MessagingInterface";
import VideoCallInterface from "@/components/VideoCallInterface";
import SessionManagement from "@/components/SessionManagement";
import PaymentManagement from "@/components/PaymentManagement";
import InsuranceManagement from "@/components/InsuranceManagement";
import { 
  Calendar, 
  MessageCircle, 
  Video, 
  Heart, 
  Users, 
  CreditCard,
  Clock,
  FileText,
  Star,
  Phone,
  Edit,
  DollarSign,
  TrendingUp,
  Send,
  Download,
  Upload,
  Plus,
  Minus,
  GraduationCap,
  Shield,
  HandHeart,
  CheckCircle,
  AlertCircle,
  Save,
  Eye,
  Filter,
  Search,
  Copy,
  Settings
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface TherapistDashboardProps {
  user: any;
}

export default function TherapistDashboard({ user }: TherapistDashboardProps) {
  const [selectedTab, setSelectedTab] = useState("overview");
  const [selectedClient, setSelectedClient] = useState<number | null>(null);
  const [notes, setNotes] = useState("");
  const [insuranceNotes, setInsuranceNotes] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [fundApplication, setFundApplication] = useState("");
  const [showVideoCall, setShowVideoCall] = useState(false);
  
  // Insurance form state
  const [insuranceForm, setInsuranceForm] = useState({
    clientId: null as number | null,
    sessionDate: "",
    diagnosisCode: "",
    sessionDuration: "",
    sessionType: "",
    treatmentModality: "",
    insuranceCompany: "",
    policyNumber: "",
    authorizationCode: ""
  });
  
  // Insurance submissions state
  const [insuranceSubmissions, setInsuranceSubmissions] = useState([
    { id: 1, client: "John D.", date: "Dec 15, 2024", status: "Approved", amount: "$120", notes: "Session completed successfully" },
    { id: 2, client: "Sarah M.", date: "Dec 14, 2024", status: "Processing", amount: "$100", notes: "Submitted for review" },
    { id: 3, client: "Mike R.", date: "Dec 13, 2024", status: "Pending", amount: "$100", notes: "Awaiting authorization" }
  ]);
  
  // Family Plans state
  const [familyPlans, setFamilyPlans] = useState([
    { id: 1, familyName: "Johnson Family", primaryClient: "John D.", duration: "6", sessionsPerMonth: "8", totalSessions: 48, completedSessions: 28, status: "Active", startDate: "Sep 15, 2024", nextSession: "Dec 20, 2024" },
    { id: 2, familyName: "Williams Family", primaryClient: "Sarah M.", duration: "3", sessionsPerMonth: "4", totalSessions: 12, completedSessions: 8, status: "Active", startDate: "Oct 1, 2024", nextSession: "Dec 22, 2024" },
    { id: 3, familyName: "Brown Family", primaryClient: "Mike R.", duration: "12", sessionsPerMonth: "4", totalSessions: 48, completedSessions: 48, status: "Completed", startDate: "Jan 1, 2024", nextSession: "Completed" }
  ]);
  
  const [familyPlanForm, setFamilyPlanForm] = useState({
    familyName: "",
    primaryClientId: null as number | null,
    duration: "",
    sessionsPerMonth: ""
  });
  
  // Educational Plans state
  const [educationalPlans, setEducationalPlans] = useState([
    { id: 1, studentName: "Emily Chen", school: "State University", program: "Masters", studentId: "SC2024001", discount: "30", status: "Active", startDate: "Sep 1, 2024" },
    { id: 2, studentName: "Marcus Johnson", school: "Community College", program: "Associates", studentId: "MJ2024002", discount: "20", status: "Active", startDate: "Oct 15, 2024" },
    { id: 3, studentName: "Lisa Rodriguez", school: "Graduate School", program: "PhD", studentId: "LR2024003", discount: "40", status: "Pending Verification", startDate: "Nov 1, 2024" }
  ]);
  
  const [educationalForm, setEducationalForm] = useState({
    studentName: "",
    institution: "",
    studentId: "",
    degreeProgram: "",
    discountRate: "",
    loanServicer: "",
    monthlyPayment: "",
    therapyPaymentPlan: "",
    loanVerification: false
  });
  
  // Payment Plans state
  const [paymentPlans, setPaymentPlans] = useState([
    { id: 1, clientName: "John D.", totalAmount: 1200, paymentFrequency: "monthly", numberOfPayments: 6, paymentAmount: 200, status: "Active", nextPayment: "Dec 20, 2024" },
    { id: 2, clientName: "Sarah M.", totalAmount: 800, paymentFrequency: "biweekly", numberOfPayments: 4, paymentAmount: 200, status: "Active", nextPayment: "Dec 22, 2024" },
    { id: 3, clientName: "Mike R.", totalAmount: 600, paymentFrequency: "weekly", numberOfPayments: 6, paymentAmount: 100, status: "Completed", nextPayment: "Completed" }
  ]);
  
  const [paymentPlanForm, setPaymentPlanForm] = useState({
    clientId: null as number | null,
    totalAmount: "",
    paymentFrequency: "",
    numberOfPayments: ""
  });
  
  // LTJ Fund state
  const [ltjFund, setLtjFund] = useState({
    availableBalance: 12450,
    clientsSupported: 28,
    sessionsFunded: 156
  });
  
  const [ltjRecipients, setLtjRecipients] = useState([
    { id: 1, clientName: "Anonymous Client A", supportAmount: 80, totalSessions: 8, completedSessions: 4, status: "Active", startDate: "Nov 1, 2024" },
    { id: 2, clientName: "Anonymous Client B", supportAmount: 60, totalSessions: 6, completedSessions: 2, status: "Active", startDate: "Nov 15, 2024" },
    { id: 3, clientName: "Anonymous Client C", supportAmount: 100, totalSessions: 8, completedSessions: 8, status: "Completed", startDate: "Sep 1, 2024" },
    { id: 4, clientName: "Anonymous Client D", supportAmount: 70, totalSessions: 4, completedSessions: 1, status: "Pending Review", startDate: "Dec 1, 2024" }
  ]);
  
  const [ltjContributions, setLtjContributions] = useState([
    { id: 1, source: "Community Donation", amount: 500, date: "Dec 15, 2024" },
    { id: 2, source: "Therapist Contribution", amount: 200, date: "Dec 12, 2024" },
    { id: 3, source: "Anonymous Donor", amount: 1000, date: "Dec 10, 2024" }
  ]);
  
  const [ltjApplicationForm, setLtjApplicationForm] = useState({
    clientName: "",
    hardshipLevel: "",
    supportAmount: "",
    justification: ""
  });

  // Mock data
  const todayAppointments = [
    {
      id: 1,
      client: "John D.",
      time: "9:00 AM",
      type: "Video Session",
      status: "upcoming",
      notes: "Follow up on anxiety management techniques"
    },
    {
      id: 2,
      client: "Sarah M.",
      time: "11:00 AM",
      type: "In-Person",
      status: "upcoming",
      notes: "First session - intake assessment"
    },
    {
      id: 3,
      client: "Mike R.",
      time: "2:00 PM",
      type: "Video Session",
      status: "completed",
      notes: "Great progress on depression symptoms"
    }
  ];

  const clients = [
    {
      id: 1,
      name: "John D.",
      lastSession: "Dec 15, 2024",
      nextSession: "Dec 22, 2024",
      totalSessions: 12,
      condition: "Anxiety, Depression",
      avatar: "/placeholder.svg",
      status: "active"
    },
    {
      id: 2,
      name: "Sarah M.",
      lastSession: "Dec 14, 2024",
      nextSession: "Dec 21, 2024",
      totalSessions: 8,
      condition: "PTSD",
      avatar: "/placeholder.svg",
      status: "active"
    },
    {
      id: 3,
      name: "Mike R.",
      lastSession: "Dec 13, 2024",
      nextSession: "Dec 20, 2024",
      totalSessions: 15,
      condition: "Depression",
      avatar: "/placeholder.svg",
      status: "active"
    }
  ];

  const { toast } = useToast();

  // Insurance form handlers
  const handleInsuranceFormChange = (field: string, value: string | number) => {
    setInsuranceForm(prev => ({ ...prev, [field]: value }));
  };

  const useInsuranceTemplate = () => {
    const template = `CLINICAL DOCUMENTATION

Patient Information:
- Client: ${insuranceForm.clientId ? clients.find(c => c.id === insuranceForm.clientId)?.name : '[Client Name]'}
- Date of Service: ${insuranceForm.sessionDate || '[Session Date]'}
- Session Duration: ${insuranceForm.sessionDuration || '[Duration]'} minutes
- Session Type: ${insuranceForm.sessionType || '[Session Type]'}

Clinical Presentation:
Patient presented with [describe current symptoms and mental status]. 

Treatment Goals:
1. [Primary treatment goal]
2. [Secondary treatment goal]
3. [Additional goals as needed]

Interventions Used:
- ${insuranceForm.treatmentModality || '[Treatment Modality]'}
- [Specific techniques utilized]

Patient Response:
Patient demonstrated [describe engagement and response to interventions].

Clinical Progress:
[Assess progress toward treatment goals]

Plan for Next Session:
[Outline plan for continued treatment]

Therapist Signature: Dr. Johnson, LCSW
Date: ${new Date().toLocaleDateString()}`;

    setInsuranceNotes(template);
    toast({
      title: "Template Applied",
      description: "Insurance note template has been loaded. Please customize as needed.",
    });
  };

  const saveDraft = () => {
    // Save to localStorage for persistence
    const draftData = {
      form: insuranceForm,
      notes: insuranceNotes,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('insurance_draft', JSON.stringify(draftData));
    toast({
      title: "Draft Saved",
      description: "Your insurance note draft has been saved.",
    });
  };

  const submitToInsurance = () => {
    if (!insuranceForm.clientId || !insuranceForm.sessionDate || !insuranceForm.diagnosisCode || !insuranceNotes) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields before submitting.",
        variant: "destructive"
      });
      return;
    }

    // Create new submission
    const newSubmission = {
      id: Date.now(),
      client: clients.find(c => c.id === insuranceForm.clientId)?.name || "Unknown",
      date: new Date().toLocaleDateString(),
      status: "Processing" as const,
      amount: "$" + (insuranceForm.sessionDuration === "45" ? "100" : insuranceForm.sessionDuration === "60" ? "120" : "150"),
      notes: "Submitted successfully"
    };

    setInsuranceSubmissions(prev => [newSubmission, ...prev]);

    // Clear form
    setInsuranceForm({
      clientId: null,
      sessionDate: "",
      diagnosisCode: "",
      sessionDuration: "",
      sessionType: "",
      treatmentModality: "",
      insuranceCompany: "",
      policyNumber: "",
      authorizationCode: ""
    });
    setInsuranceNotes("");

    toast({
      title: "Submitted Successfully",
      description: "Insurance claim has been submitted for processing.",
    });
  };

  const downloadPDF = () => {
    // Mock PDF download
    const element = document.createElement('a');
    const file = new Blob([`Insurance Note - ${clients.find(c => c.id === insuranceForm.clientId)?.name || 'Client'} - ${insuranceForm.sessionDate}\n\n${insuranceNotes}`], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `insurance_note_${insuranceForm.sessionDate || 'draft'}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    
    toast({
      title: "PDF Downloaded",
      description: "Insurance note has been downloaded as a file.",
    });
  };

  const previewNote = () => {
    if (!insuranceNotes) {
      toast({
        title: "No Content",
        description: "Please enter note content to preview.",
        variant: "destructive"
      });
      return;
    }

    // Create preview modal (simplified version)
    alert(`PREVIEW:\n\nClient: ${clients.find(c => c.id === insuranceForm.clientId)?.name || 'Not selected'}\nDate: ${insuranceForm.sessionDate || 'Not set'}\nDiagnosis: ${insuranceForm.diagnosisCode || 'Not selected'}\n\nNotes:\n${insuranceNotes}`);
  };

  // Family Plan handlers
  const handleFamilyPlanFormChange = (field: string, value: string | number) => {
    setFamilyPlanForm(prev => ({ ...prev, [field]: value }));
  };

  const createFamilyPlan = () => {
    if (!familyPlanForm.familyName || !familyPlanForm.primaryClientId || !familyPlanForm.duration || !familyPlanForm.sessionsPerMonth) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields to create a family plan.",
        variant: "destructive"
      });
      return;
    }

    const primaryClient = clients.find(c => c.id === familyPlanForm.primaryClientId);
    const totalSessions = parseInt(familyPlanForm.duration) * parseInt(familyPlanForm.sessionsPerMonth);
    
    const newPlan = {
      id: Date.now(),
      familyName: familyPlanForm.familyName,
      primaryClient: primaryClient?.name || "Unknown",
      duration: familyPlanForm.duration,
      sessionsPerMonth: familyPlanForm.sessionsPerMonth,
      totalSessions,
      completedSessions: 0,
      status: "Active" as const,
      startDate: new Date().toLocaleDateString(),
      nextSession: "To be scheduled"
    };

    setFamilyPlans(prev => [newPlan, ...prev]);

    // Clear form
    setFamilyPlanForm({
      familyName: "",
      primaryClientId: null,
      duration: "",
      sessionsPerMonth: ""
    });

    toast({
      title: "Family Plan Created",
      description: `Successfully created plan for ${familyPlanForm.familyName}`,
    });
  };

  const updateFamilyPlan = (planId: number) => {
    // Simple mock update - in real app this would open an edit form
    toast({
      title: "Edit Plan",
      description: "Plan editing functionality would be implemented here.",
    });
  };

  // Educational Plan handlers
  const handleEducationalFormChange = (field: string, value: string | boolean) => {
    setEducationalForm(prev => ({ ...prev, [field]: value }));
  };

  const enrollInStudentProgram = () => {
    if (!educationalForm.studentName || !educationalForm.institution || !educationalForm.studentId || !educationalForm.discountRate) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields for student enrollment.",
        variant: "destructive"
      });
      return;
    }

    const newPlan = {
      id: Date.now(),
      studentName: educationalForm.studentName,
      school: educationalForm.institution,
      program: educationalForm.degreeProgram,
      studentId: educationalForm.studentId,
      discount: educationalForm.discountRate,
      status: "Active" as const,
      startDate: new Date().toLocaleDateString()
    };

    setEducationalPlans(prev => [newPlan, ...prev]);

    // Clear form
    setEducationalForm({
      studentName: "",
      institution: "",
      studentId: "",
      degreeProgram: "",
      discountRate: "",
      loanServicer: "",
      monthlyPayment: "",
      therapyPaymentPlan: "",
      loanVerification: false
    });

    toast({
      title: "Student Enrolled",
      description: `${educationalForm.studentName} successfully enrolled with ${educationalForm.discountRate}% discount`,
    });
  };

  const setupLoanAssistance = () => {
    if (!educationalForm.loanServicer || !educationalForm.monthlyPayment || !educationalForm.therapyPaymentPlan || !educationalForm.loanVerification) {
      toast({
        title: "Missing Information",
        description: "Please complete all loan assistance fields and verify loan status.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Loan Assistance Setup",
      description: `Payment plan setup for ${educationalForm.therapyPaymentPlan} with ${educationalForm.loanServicer}`,
    });
  };

  // Payment Plan handlers
  const handlePaymentPlanFormChange = (field: string, value: string | number) => {
    setPaymentPlanForm(prev => ({ ...prev, [field]: value }));
  };

  const calculatePaymentAmount = () => {
    if (paymentPlanForm.totalAmount && paymentPlanForm.numberOfPayments) {
      return (parseFloat(paymentPlanForm.totalAmount) / parseInt(paymentPlanForm.numberOfPayments)).toFixed(2);
    }
    return "--";
  };

  const createPaymentPlan = () => {
    if (!paymentPlanForm.clientId || !paymentPlanForm.totalAmount || !paymentPlanForm.paymentFrequency || !paymentPlanForm.numberOfPayments) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields to create a payment plan.",
        variant: "destructive"
      });
      return;
    }

    const client = clients.find(c => c.id === paymentPlanForm.clientId);
    const paymentAmount = parseFloat(paymentPlanForm.totalAmount) / parseInt(paymentPlanForm.numberOfPayments);
    
    const newPlan = {
      id: Date.now(),
      clientName: client?.name || "Unknown",
      totalAmount: parseFloat(paymentPlanForm.totalAmount),
      paymentFrequency: paymentPlanForm.paymentFrequency,
      numberOfPayments: parseInt(paymentPlanForm.numberOfPayments),
      paymentAmount: Math.round(paymentAmount * 100) / 100,
      status: "Active" as const,
      nextPayment: "To be scheduled"
    };

    setPaymentPlans(prev => [newPlan, ...prev]);

    // Clear form
    setPaymentPlanForm({
      clientId: null,
      totalAmount: "",
      paymentFrequency: "",
      numberOfPayments: ""
    });

    toast({
      title: "Payment Plan Created",
      description: `Successfully created payment plan for ${client?.name}`,
    });
  };

  // LTJ Fund handlers
  const handleLtjFormChange = (field: string, value: string) => {
    setLtjApplicationForm(prev => ({ ...prev, [field]: value }));
  };

  const submitLtjApplication = () => {
    if (!ltjApplicationForm.clientName || !ltjApplicationForm.hardshipLevel || !ltjApplicationForm.supportAmount || !ltjApplicationForm.justification) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields for the LTJ Fund application.",
        variant: "destructive"
      });
      return;
    }

    const supportAmount = parseFloat(ltjApplicationForm.supportAmount);
    if (supportAmount > ltjFund.availableBalance) {
      toast({
        title: "Insufficient Funds",
        description: "The requested amount exceeds available fund balance.",
        variant: "destructive"
      });
      return;
    }

    const newRecipient = {
      id: Date.now(),
      clientName: ltjApplicationForm.clientName,
      supportAmount: supportAmount,
      totalSessions: 8, // Default
      completedSessions: 0,
      status: "Pending Review" as const,
      startDate: new Date().toLocaleDateString()
    };

    setLtjRecipients(prev => [newRecipient, ...prev]);

    // Update fund statistics
    setLtjFund(prev => ({
      ...prev,
      clientsSupported: prev.clientsSupported + 1
    }));

    // Clear form
    setLtjApplicationForm({
      clientName: "",
      hardshipLevel: "",
      supportAmount: "",
      justification: ""
    });

    toast({
      title: "Application Submitted",
      description: `LTJ Fund application for ${ltjApplicationForm.clientName} has been submitted for review.`,
    });
  };

  const saveLtjDraft = () => {
    const draftData = {
      form: ltjApplicationForm,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('ltj_fund_draft', JSON.stringify(draftData));
    toast({
      title: "Draft Saved",
      description: "Your LTJ Fund application draft has been saved.",
    });
  };

  const addContribution = () => {
    // Mock add contribution
    const amount = prompt("Enter contribution amount:");
    const source = prompt("Enter contribution source:");
    
    if (amount && source) {
      const newContribution = {
        id: Date.now(),
        source,
        amount: parseFloat(amount),
        date: new Date().toLocaleDateString()
      };

      setLtjContributions(prev => [newContribution, ...prev]);
      setLtjFund(prev => ({
        ...prev,
        availableBalance: prev.availableBalance + parseFloat(amount)
      }));

      toast({
        title: "Contribution Added",
        description: `$${amount} contribution from ${source} has been added to the LTJ Fund.`,
      });
    }
  };

  const weeklyStats = {
    totalSessions: 24,
    newClients: 3,
    revenue: 2400,
    rating: 4.9
  };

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
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome back, Dr. Johnson!</h2>
          <p className="text-muted-foreground">Here's your practice overview for today</p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
            <TabsTrigger value="clients">Clients</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
            <TabsTrigger value="insurance">Insurance</TabsTrigger>
            <TabsTrigger value="plans">Plans</TabsTrigger>
            <TabsTrigger value="ltj-fund">LTJ Fund</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Weekly Stats */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">This Week</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{weeklyStats.totalSessions}</div>
                  <p className="text-xs text-muted-foreground">Total sessions</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">New Clients</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{weeklyStats.newClients}</div>
                  <p className="text-xs text-muted-foreground">This week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${weeklyStats.revenue}</div>
                  <p className="text-xs text-muted-foreground">This week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rating</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{weeklyStats.rating}</div>
                  <p className="text-xs text-muted-foreground">Average rating</p>
                </CardContent>
              </Card>
            </div>

            {/* Today's Schedule */}
            <Card>
              <CardHeader>
                <CardTitle>Today's Schedule</CardTitle>
                <CardDescription>December 16, 2024</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {todayAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="text-center min-w-[80px]">
                        <p className="font-medium">{appointment.time}</p>
                        <Badge variant={appointment.type === "Video Session" ? "default" : "secondary"} className="text-xs">
                          {appointment.type}
                        </Badge>
                      </div>
                      <div>
                        <p className="font-semibold">{appointment.client}</p>
                        <p className="text-sm text-muted-foreground">{appointment.notes}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      {appointment.status === "upcoming" ? (
                        <>
                          <Button variant="outline" size="sm">
                            <FileText className="h-4 w-4 mr-2" />
                            Notes
                          </Button>
                          <Button size="sm">
                            <Video className="h-4 w-4 mr-2" />
                            Start Session
                          </Button>
                        </>
                      ) : (
                        <Badge className="text-xs">Completed</Badge>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Messages</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <p className="font-medium text-sm">John D.</p>
                      <p className="text-xs text-muted-foreground">1 hour ago</p>
                    </div>
                    <p className="text-sm text-muted-foreground">Thank you for today's session. The breathing exercises really helped!</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <p className="font-medium text-sm">Sarah M.</p>
                      <p className="text-xs text-muted-foreground">3 hours ago</p>
                    </div>
                    <p className="text-sm text-muted-foreground">I need to reschedule tomorrow's appointment. Is Thursday available?</p>
                  </div>
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    View All Messages
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Practice Insights</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Session Completion Rate</p>
                      <p className="text-2xl font-bold text-primary">98%</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Client Retention</p>
                      <p className="text-2xl font-bold text-primary">94%</p>
                    </div>
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <Button variant="outline" className="w-full">
                    View Detailed Analytics
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="schedule" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Schedule</CardTitle>
                <CardDescription>Manage your appointments and availability</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {todayAppointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-6 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="text-center min-w-[100px]">
                          <p className="font-bold text-lg">{appointment.time}</p>
                          <Badge variant={appointment.type === "Video Session" ? "default" : "secondary"}>
                            {appointment.type}
                          </Badge>
                        </div>
                        <div>
                          <p className="font-semibold text-lg">{appointment.client}</p>
                          <p className="text-muted-foreground">{appointment.notes}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Phone className="h-4 w-4 mr-2" />
                          Reschedule
                        </Button>
                        <Button size="sm" onClick={() => setShowVideoCall(true)}>
                          <Video className="h-4 w-4 mr-2" />
                          Start Session
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex space-x-4">
                  <Button>
                    <Calendar className="h-4 w-4 mr-2" />
                    Set Availability
                  </Button>
                  <Button variant="outline">
                    <Clock className="h-4 w-4 mr-2" />
                    Block Time
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="clients" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>My Clients</CardTitle>
                <CardDescription>Manage your client relationships</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {clients.map((client) => (
                    <div key={client.id} className="flex items-center justify-between p-6 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={client.avatar} />
                          <AvatarFallback>{client.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{client.name}</p>
                          <p className="text-sm text-muted-foreground">{client.condition}</p>
                          <p className="text-xs text-muted-foreground">
                            {client.totalSessions} sessions • Next: {client.nextSession}
                          </p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Message
                        </Button>
                        <Button variant="outline" size="sm">
                          <FileText className="h-4 w-4 mr-2" />
                          Notes
                        </Button>
                        <Button size="sm">
                          <Calendar className="h-4 w-4 mr-2" />
                          Schedule
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notes" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Client List</CardTitle>
                  <CardDescription>Select a client to view/edit notes</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {clients.map((client) => (
                      <div 
                        key={client.id} 
                        className={`p-4 border rounded-lg cursor-pointer hover:bg-accent transition-colors ${
                          selectedClient === client.id ? 'border-primary bg-primary/5' : ''
                        }`}
                        onClick={() => setSelectedClient(client.id)}
                      >
                        <div className="flex items-center space-x-3">
                          <Avatar>
                            <AvatarImage src={client.avatar} />
                            <AvatarFallback>{client.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{client.name}</p>
                            <p className="text-sm text-muted-foreground">Last session: {client.lastSession}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Session Notes</CardTitle>
                  <CardDescription>
                    {selectedClient ? `Notes for ${clients.find(c => c.id === selectedClient)?.name}` : 'Select a client to view notes'}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {selectedClient ? (
                    <div className="space-y-4">
                      <Textarea 
                        placeholder="Enter session notes here..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="min-h-[300px]"
                      />
                      <div className="flex space-x-2">
                        <Button>
                          <Edit className="h-4 w-4 mr-2" />
                          Save Notes
                        </Button>
                        <Button variant="outline">
                          <FileText className="h-4 w-4 mr-2" />
                          View History
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Select a client from the list to view or edit their session notes</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Insurance Notes Tab */}
          <TabsContent value="insurance" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Insurance Documentation Center
                  </CardTitle>
                  <CardDescription>Create, manage, and submit insurance notes and claims</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Client Selection for Insurance */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <Label>Select Client</Label>
                      <Select 
                        value={insuranceForm.clientId?.toString() || ""} 
                        onValueChange={(value) => handleInsuranceFormChange("clientId", Number(value))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choose client" />
                        </SelectTrigger>
                        <SelectContent>
                          {clients.map((client) => (
                            <SelectItem key={client.id} value={client.id.toString()}>
                              {client.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Session Date</Label>
                      <Input 
                        type="date" 
                        value={insuranceForm.sessionDate}
                        onChange={(e) => handleInsuranceFormChange("sessionDate", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Diagnosis Code (ICD-10)</Label>
                      <Select 
                        value={insuranceForm.diagnosisCode}
                        onValueChange={(value) => handleInsuranceFormChange("diagnosisCode", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select diagnosis" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="F32.9">Major Depressive Disorder (F32.9)</SelectItem>
                          <SelectItem value="F41.1">Generalized Anxiety Disorder (F41.1)</SelectItem>
                          <SelectItem value="F43.10">PTSD (F43.10)</SelectItem>
                          <SelectItem value="F90.9">ADHD (F90.9)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Insurance Note Template */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-semibold">Clinical Documentation</h3>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={useInsuranceTemplate}>
                          <Copy className="h-4 w-4 mr-2" />
                          Use Template
                        </Button>
                        <Button variant="outline" size="sm" onClick={saveDraft}>
                          <Save className="h-4 w-4 mr-2" />
                          Save Draft
                        </Button>
                      </div>
                    </div>
                    <Textarea 
                      placeholder="Patient presented with... Current symptoms include... Treatment goals... Interventions used... Patient response... Plan for next session..."
                      value={insuranceNotes}
                      onChange={(e) => setInsuranceNotes(e.target.value)}
                      className="min-h-[200px]"
                    />
                  </div>

                  {/* Insurance Submission */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Session Details</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label>Session Duration</Label>
                            <Select 
                              value={insuranceForm.sessionDuration}
                              onValueChange={(value) => handleInsuranceFormChange("sessionDuration", value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Duration" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="45">45 minutes</SelectItem>
                                <SelectItem value="60">60 minutes</SelectItem>
                                <SelectItem value="90">90 minutes</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Session Type</Label>
                            <Select 
                              value={insuranceForm.sessionType}
                              onValueChange={(value) => handleInsuranceFormChange("sessionType", value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="individual">Individual Therapy</SelectItem>
                                <SelectItem value="family">Family Therapy</SelectItem>
                                <SelectItem value="group">Group Therapy</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div>
                          <Label>Treatment Modality</Label>
                          <Select 
                            value={insuranceForm.treatmentModality}
                            onValueChange={(value) => handleInsuranceFormChange("treatmentModality", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Modality" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="cbt">Cognitive Behavioral Therapy</SelectItem>
                              <SelectItem value="dbt">Dialectical Behavior Therapy</SelectItem>
                              <SelectItem value="emdr">EMDR</SelectItem>
                              <SelectItem value="psychodynamic">Psychodynamic</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Insurance Provider</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <Label>Insurance Company</Label>
                          <Select 
                            value={insuranceForm.insuranceCompany}
                            onValueChange={(value) => handleInsuranceFormChange("insuranceCompany", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select provider" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="aetna">Aetna</SelectItem>
                              <SelectItem value="bcbs">Blue Cross Blue Shield</SelectItem>
                              <SelectItem value="cigna">Cigna</SelectItem>
                              <SelectItem value="unitedhealth">UnitedHealth</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Policy Number</Label>
                          <Input 
                            placeholder="Enter policy number" 
                            value={insuranceForm.policyNumber}
                            onChange={(e) => handleInsuranceFormChange("policyNumber", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>Authorization Code (if required)</Label>
                          <Input 
                            placeholder="Enter auth code" 
                            value={insuranceForm.authorizationCode}
                            onChange={(e) => handleInsuranceFormChange("authorizationCode", e.target.value)}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button onClick={submitToInsurance}>
                      <Send className="h-4 w-4 mr-2" />
                      Submit to Insurance
                    </Button>
                    <Button variant="outline" onClick={downloadPDF}>
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                    <Button variant="outline" onClick={previewNote}>
                      <Eye className="h-4 w-4 mr-2" />
                      Preview Note
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Insurance Submissions */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Submissions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {insuranceSubmissions.map((submission) => (
                      <div key={submission.id} className="flex justify-between items-center p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">{submission.client}</p>
                          <p className="text-sm text-muted-foreground">{submission.date}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-medium">{submission.amount}</span>
                          <Badge variant={submission.status === "Approved" ? "default" : 
                                         submission.status === "Processing" ? "secondary" : "outline"}>
                            {submission.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Plans Management Tab */}
          <TabsContent value="plans" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5" />
                    Plan Management Center
                  </CardTitle>
                  <CardDescription>Create and manage Family Plans, Educational Plans, and Payment Plans</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs value={selectedPlan || "family"} onValueChange={setSelectedPlan} className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="family">Family Plans</TabsTrigger>
                      <TabsTrigger value="education">Educational Plans</TabsTrigger>
                      <TabsTrigger value="payment">Payment Plans</TabsTrigger>
                    </TabsList>

                    {/* Family Plans */}
                    <TabsContent value="family" className="space-y-6">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold">Family Therapy Plans</h3>
                        <Button>
                          <Plus className="h-4 w-4 mr-2" />
                          Create New Plan
                        </Button>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-base">Plan Creation</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div>
                              <Label>Family Name</Label>
                              <Input 
                                placeholder="Johnson Family" 
                                value={familyPlanForm.familyName}
                                onChange={(e) => handleFamilyPlanFormChange("familyName", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Primary Client</Label>
                              <Select 
                                value={familyPlanForm.primaryClientId?.toString() || ""}
                                onValueChange={(value) => handleFamilyPlanFormChange("primaryClientId", Number(value))}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select primary client" />
                                </SelectTrigger>
                                <SelectContent>
                                  {clients.map((client) => (
                                    <SelectItem key={client.id} value={client.id.toString()}>
                                      {client.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label>Plan Duration</Label>
                              <Select 
                                value={familyPlanForm.duration}
                                onValueChange={(value) => handleFamilyPlanFormChange("duration", value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select duration" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="3">3 Months</SelectItem>
                                  <SelectItem value="6">6 Months</SelectItem>
                                  <SelectItem value="12">12 Months</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label>Sessions per Month</Label>
                              <Select 
                                value={familyPlanForm.sessionsPerMonth}
                                onValueChange={(value) => handleFamilyPlanFormChange("sessionsPerMonth", value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Frequency" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="4">4 Sessions</SelectItem>
                                  <SelectItem value="8">8 Sessions</SelectItem>
                                  <SelectItem value="12">12 Sessions</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <Button className="w-full" onClick={createFamilyPlan}>Create Family Plan</Button>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle className="text-base">Active Family Plans</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {familyPlans.map((plan) => (
                                <div key={plan.id} className="p-3 border rounded-lg">
                                  <div className="flex justify-between items-center">
                                    <div>
                                      <p className="font-medium">{plan.familyName}</p>
                                      <p className="text-sm text-muted-foreground">
                                        Sessions: {plan.completedSessions}/{plan.totalSessions}
                                      </p>
                                      <p className="text-xs text-muted-foreground">
                                        Started: {plan.startDate} • Primary: {plan.primaryClient}
                                      </p>
                                    </div>
                                    <div className="text-right">
                                      <p className="text-sm">Next: {plan.nextSession}</p>
                                      <div className="flex gap-2 mt-1">
                                        <Badge variant={plan.status === "Active" ? "default" : "secondary"}>
                                          {plan.status}
                                        </Badge>
                                        <Button size="sm" variant="outline" onClick={() => updateFamilyPlan(plan.id)}>
                                          <Edit className="h-4 w-4" />
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    {/* Educational Plans */}
                    <TabsContent value="education" className="space-y-6">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold">Educational Plans & Student Loan Programs</h3>
                        <Button>
                          <Plus className="h-4 w-4 mr-2" />
                          Create Educational Plan
                        </Button>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-base">Student Discount Program</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div>
                              <Label>Student Name</Label>
                              <Input 
                                placeholder="Enter student name" 
                                value={educationalForm.studentName}
                                onChange={(e) => handleEducationalFormChange("studentName", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Institution</Label>
                              <Input 
                                placeholder="University/College name" 
                                value={educationalForm.institution}
                                onChange={(e) => handleEducationalFormChange("institution", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Student ID</Label>
                              <Input 
                                placeholder="Student ID number" 
                                value={educationalForm.studentId}
                                onChange={(e) => handleEducationalFormChange("studentId", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Degree Program</Label>
                              <Input 
                                placeholder="Bachelor's, Master's, PhD, etc." 
                                value={educationalForm.degreeProgram}
                                onChange={(e) => handleEducationalFormChange("degreeProgram", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Discount Rate</Label>
                              <Select 
                                value={educationalForm.discountRate}
                                onValueChange={(value) => handleEducationalFormChange("discountRate", value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select discount" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="20">20% Student Discount</SelectItem>
                                  <SelectItem value="30">30% Graduate Student</SelectItem>
                                  <SelectItem value="40">40% PhD Student</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <Button className="w-full" onClick={enrollInStudentProgram}>
                              <GraduationCap className="h-4 w-4 mr-2" />
                              Enroll in Program
                            </Button>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle className="text-base">Loan Assistance Program</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div>
                              <Label>Loan Servicer</Label>
                              <Select 
                                value={educationalForm.loanServicer}
                                onValueChange={(value) => handleEducationalFormChange("loanServicer", value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select servicer" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="fedloan">FedLoan Servicing</SelectItem>
                                  <SelectItem value="nelnet">Nelnet</SelectItem>
                                  <SelectItem value="greatlakes">Great Lakes</SelectItem>
                                  <SelectItem value="mohela">MOHELA</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label>Monthly Payment</Label>
                              <Input 
                                type="number" 
                                placeholder="Current monthly payment" 
                                value={educationalForm.monthlyPayment}
                                onChange={(e) => handleEducationalFormChange("monthlyPayment", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Therapy Payment Plan</Label>
                              <Select 
                                value={educationalForm.therapyPaymentPlan}
                                onValueChange={(value) => handleEducationalFormChange("therapyPaymentPlan", value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select plan" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="income">Income-Based Therapy</SelectItem>
                                  <SelectItem value="deferred">Deferred Payment</SelectItem>
                                  <SelectItem value="partial">Partial Payment Plan</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                id="loan-verification" 
                                checked={educationalForm.loanVerification}
                                onCheckedChange={(checked) => handleEducationalFormChange("loanVerification", !!checked)}
                              />
                              <Label htmlFor="loan-verification">I verify student loan status</Label>
                            </div>
                            <Button className="w-full" onClick={setupLoanAssistance}>
                              <CreditCard className="h-4 w-4 mr-2" />
                              Setup Payment Plan
                            </Button>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Active Educational Plans */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">Active Educational Plans</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {educationalPlans.map((plan) => (
                              <div key={plan.id} className="flex justify-between items-center p-4 border rounded-lg">
                                <div>
                                  <p className="font-medium">{plan.studentName}</p>
                                  <p className="text-sm text-muted-foreground">{plan.school} • {plan.discount}% discount</p>
                                  <p className="text-xs text-muted-foreground">ID: {plan.studentId} • {plan.program}</p>
                                </div>
                                <Badge variant={plan.status === "Active" ? "default" : "secondary"}>
                                  {plan.status}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    {/* Payment Plans */}
                    <TabsContent value="payment" className="space-y-6">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold">Custom Payment Plans</h3>
                        <Button>
                          <Plus className="h-4 w-4 mr-2" />
                          Create Payment Plan
                        </Button>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-base">Payment Plan Setup</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div>
                              <Label>Client Name</Label>
                              <Select 
                                value={paymentPlanForm.clientId?.toString() || ""}
                                onValueChange={(value) => handlePaymentPlanFormChange("clientId", Number(value))}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select client" />
                                </SelectTrigger>
                                <SelectContent>
                                  {clients.map((client) => (
                                    <SelectItem key={client.id} value={client.id.toString()}>
                                      {client.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label>Total Amount</Label>
                              <Input 
                                type="number" 
                                placeholder="Total therapy cost" 
                                value={paymentPlanForm.totalAmount}
                                onChange={(e) => handlePaymentPlanFormChange("totalAmount", e.target.value)}
                              />
                            </div>
                            <div>
                              <Label>Payment Frequency</Label>
                              <Select 
                                value={paymentPlanForm.paymentFrequency}
                                onValueChange={(value) => handlePaymentPlanFormChange("paymentFrequency", value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="How often" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="weekly">Weekly</SelectItem>
                                  <SelectItem value="biweekly">Bi-weekly</SelectItem>
                                  <SelectItem value="monthly">Monthly</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label>Number of Payments</Label>
                              <Select 
                                value={paymentPlanForm.numberOfPayments}
                                onValueChange={(value) => handlePaymentPlanFormChange("numberOfPayments", value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Payment count" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="3">3 Payments</SelectItem>
                                  <SelectItem value="6">6 Payments</SelectItem>
                                  <SelectItem value="12">12 Payments</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <Button className="w-full" onClick={createPaymentPlan}>
                              <CreditCard className="h-4 w-4 mr-2" />
                              Create Payment Plan
                            </Button>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle className="text-base">Plan Preview</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              <div className="p-3 bg-muted rounded-lg">
                                <p className="text-sm font-medium">Plan Summary</p>
                                <p className="text-xs text-muted-foreground">
                                  {paymentPlanForm.clientId && paymentPlanForm.totalAmount && paymentPlanForm.numberOfPayments
                                    ? `${clients.find(c => c.id === paymentPlanForm.clientId)?.name || 'Selected Client'} - Payment Plan`
                                    : 'Payment breakdown will appear here'}
                                </p>
                              </div>
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span>Payment Amount:</span>
                                  <span className="font-medium">${calculatePaymentAmount()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span>Frequency:</span>
                                  <span className="font-medium">{paymentPlanForm.paymentFrequency || "--"}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span>Total Payments:</span>
                                  <span className="font-medium">{paymentPlanForm.numberOfPayments || "--"}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span>Total Amount:</span>
                                  <span className="font-medium">${paymentPlanForm.totalAmount || "--"}</span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* LTJ Fund Tab */}
          <TabsContent value="ltj-fund" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <HandHeart className="h-5 w-5" />
                    LTJ Fund Management
                  </CardTitle>
                  <CardDescription>Support clients without insurance through the LTJ Community Fund</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Fund Overview */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <DollarSign className="h-8 w-8 text-primary mx-auto mb-2" />
                          <p className="text-2xl font-bold">${ltjFund.availableBalance.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">Available Fund Balance</p>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                          <p className="text-2xl font-bold">{ltjFund.clientsSupported}</p>
                          <p className="text-sm text-muted-foreground">Clients Supported</p>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <Heart className="h-8 w-8 text-primary mx-auto mb-2" />
                          <p className="text-2xl font-bold">{ltjFund.sessionsFunded}</p>
                          <p className="text-sm text-muted-foreground">Sessions Funded</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Fund Application */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">New Fund Application</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label>Client Name</Label>
                          <Input 
                            placeholder="Enter client name" 
                            value={ltjApplicationForm.clientName}
                            onChange={(e) => handleLtjFormChange("clientName", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>Financial Hardship Level</Label>
                          <Select 
                            value={ltjApplicationForm.hardshipLevel}
                            onValueChange={(value) => handleLtjFormChange("hardshipLevel", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select level" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="severe">Severe Hardship</SelectItem>
                              <SelectItem value="moderate">Moderate Hardship</SelectItem>
                              <SelectItem value="temporary">Temporary Hardship</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div>
                        <Label>Requested Support Amount</Label>
                        <Input 
                          type="number" 
                          placeholder="Amount needed per session" 
                          value={ltjApplicationForm.supportAmount}
                          onChange={(e) => handleLtjFormChange("supportAmount", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label>Justification for Fund Support</Label>
                        <Textarea 
                          placeholder="Describe the client's situation and why they qualify for LTJ Fund support..."
                          value={ltjApplicationForm.justification}
                          onChange={(e) => handleLtjFormChange("justification", e.target.value)}
                          className="min-h-[120px]"
                        />
                      </div>
                      <div className="flex gap-3">
                        <Button onClick={submitLtjApplication}>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Submit Application
                        </Button>
                        <Button variant="outline" onClick={saveLtjDraft}>
                          <Save className="h-4 w-4 mr-2" />
                          Save Draft
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Current Fund Recipients */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Current Fund Recipients</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {ltjRecipients.map((recipient) => (
                          <div key={recipient.id} className="flex justify-between items-center p-4 border rounded-lg">
                            <div>
                              <p className="font-medium">{recipient.clientName}</p>
                              <p className="text-sm text-muted-foreground">
                                ${recipient.supportAmount}/session • Sessions: {recipient.completedSessions}/{recipient.totalSessions}
                              </p>
                              <p className="text-xs text-muted-foreground">Started: {recipient.startDate}</p>
                            </div>
                            <Badge variant={
                              recipient.status === "Active" ? "default" : 
                              recipient.status === "Completed" ? "secondary" : "outline"
                            }>
                              {recipient.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Fund Contributions */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Recent Contributions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {ltjContributions.map((contribution) => (
                          <div key={contribution.id} className="flex justify-between items-center p-3 border rounded-lg">
                            <div>
                              <p className="font-medium">{contribution.source}</p>
                              <p className="text-sm text-muted-foreground">{contribution.date}</p>
                            </div>
                            <span className="font-medium text-primary">${contribution.amount}</span>
                          </div>
                        ))}
                      </div>
                      <Button variant="outline" className="w-full mt-4" onClick={addContribution}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Contribution
                      </Button>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="billing" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>This Week's Earnings</CardTitle>
                  <CardDescription>Your payment summary</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary mb-4">${weeklyStats.revenue}</div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Insurance Claims</span>
                      <span className="font-medium">$1,800</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Direct Pay</span>
                      <span className="font-medium">$400</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Fund Support</span>
                      <span className="font-medium">$200</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Payment Status</CardTitle>
                  <CardDescription>Pending and processed payments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 border rounded">
                      <div>
                        <p className="font-medium">Insurance Claims</p>
                        <p className="text-sm text-muted-foreground">Processed Dec 15</p>
                      </div>
                      <Badge>Paid</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 border rounded">
                      <div>
                        <p className="font-medium">Direct Payments</p>
                        <p className="text-sm text-muted-foreground">Processing</p>
                      </div>
                      <Badge variant="secondary">Pending</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 border rounded">
                    <div>
                      <p className="font-medium">Session with John D.</p>
                      <p className="text-sm text-muted-foreground">Dec 15, 2024 • Insurance Claim</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">$120.00</p>
                      <Badge className="text-xs">Paid</Badge>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-4 border rounded">
                    <div>
                      <p className="font-medium">Session with Sarah M.</p>
                      <p className="text-sm text-muted-foreground">Dec 14, 2024 • Direct Pay</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">$100.00</p>
                      <Badge className="text-xs">Paid</Badge>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-4 border rounded">
                    <div>
                      <p className="font-medium">Session with Mike R.</p>
                      <p className="text-sm text-muted-foreground">Dec 13, 2024 • Fund Support</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">$80.00</p>
                      <Badge className="text-xs">Paid</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="messages" className="space-y-6">
            <MessagingInterface userType="therapist" />
          </TabsContent>

          <TabsContent value="sessions" className="space-y-6">
            <SessionManagement userType="therapist" />
          </TabsContent>

          <TabsContent value="payments" className="space-y-6">
            <PaymentManagement userType="therapist" user={user} />
          </TabsContent>

          <TabsContent value="billing" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Insurance & Billing Management</CardTitle>
                <CardDescription>
                  Manage client insurance claims and billing processes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <InsuranceManagement userType="therapist" user={user} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Video Call Modal */}
      {showVideoCall && (
        <div className="fixed inset-0 bg-background z-50">
          <VideoCallInterface 
            userType="therapist" 
            callType="session"
            onEndCall={() => setShowVideoCall(false)}
          />
        </div>
      )}
    </div>
  );
}