import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { 
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  FileText,
  Shield,
  GraduationCap,
  Phone,
  Mail,
  RefreshCw,
  Upload,
  Download,
  MessageSquare,
  Calendar,
  User,
  Star
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface VerificationStatusProps {
  applicationId: string;
  onBack: () => void;
}

interface VerificationStep {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed' | 'requires_action';
  icon: React.ReactNode;
  completedAt?: string;
  notes?: string;
}

interface ApplicationData {
  id: string;
  submittedAt: string;
  status: 'pending' | 'in_review' | 'approved' | 'rejected' | 'requires_revision';
  estimatedCompletionDate: string;
  assignedReviewer?: string;
  overallProgress: number;
}

export default function TherapistVerificationStatus({ applicationId, onBack }: VerificationStatusProps) {
  const [refreshing, setRefreshing] = useState(false);
  const { toast } = useToast();

  // Mock application data
  const applicationData: ApplicationData = {
    id: applicationId,
    submittedAt: new Date().toISOString(),
    status: 'in_review',
    estimatedCompletionDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
    assignedReviewer: 'Dr. Emily Rodriguez, LCSW',
    overallProgress: 65
  };

  const verificationSteps: VerificationStep[] = [
    {
      id: 'application_received',
      title: 'Application Received',
      description: 'Your therapist application has been successfully submitted',
      status: 'completed',
      icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
      completedAt: applicationData.submittedAt,
    },
    {
      id: 'initial_review',
      title: 'Initial Document Review',
      description: 'Reviewing submitted forms and basic information for completeness',
      status: 'completed',
      icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
      completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'license_verification',
      title: 'Professional License Verification',
      description: 'Verifying your professional license with the state licensing board',
      status: 'in_progress',
      icon: <Clock className="h-5 w-5 text-blue-500" />,
      notes: 'Currently contacting New York State licensing board for verification'
    },
    {
      id: 'education_verification',
      title: 'Education Credential Verification',
      description: 'Confirming educational background and degree authenticity',
      status: 'pending',
      icon: <GraduationCap className="h-5 w-5 text-gray-400" />,
    },
    {
      id: 'background_check',
      title: 'Background Check',
      description: 'Conducting professional background and reference verification',
      status: 'pending',
      icon: <Shield className="h-5 w-5 text-gray-400" />,
    },
    {
      id: 'clinical_interview',
      title: 'Clinical Interview',
      description: 'Video interview with our clinical director to assess competency',
      status: 'pending',
      icon: <User className="h-5 w-5 text-gray-400" />,
    },
    {
      id: 'final_approval',
      title: 'Final Approval',
      description: 'Final review and approval for platform onboarding',
      status: 'pending',
      icon: <Star className="h-5 w-5 text-gray-400" />,
    }
  ];

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setRefreshing(false);
    toast({
      title: "Status Updated",
      description: "Your application status has been refreshed.",
    });
  };

  const handleScheduleInterview = () => {
    toast({
      title: "Interview Scheduling",
      description: "You'll receive an email with available interview slots within 24 hours.",
    });
  };

  const handleContactSupport = () => {
    toast({
      title: "Support Contact",
      description: "Our team will get back to you within 4-6 hours.",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'in_progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'failed':
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      case 'requires_action': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'in_review': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
      case 'approved': return <CheckCircle2 className="h-4 w-4" />;
      case 'in_progress':
      case 'in_review': return <Clock className="h-4 w-4" />;
      case 'failed':
      case 'rejected': return <XCircle className="h-4 w-4" />;
      case 'requires_action': return <AlertTriangle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Application Status</h1>
              <p className="text-muted-foreground">Track your therapist verification progress</p>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline" onClick={handleRefresh} disabled={refreshing}>
                <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button variant="outline" onClick={onBack}>
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Application Overview */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Application Overview</CardTitle>
                  <CardDescription>Application ID: {applicationData.id}</CardDescription>
                </div>
                <Badge className={getStatusColor(applicationData.status)}>
                  {getStatusIcon(applicationData.status)}
                  <span className="ml-2 capitalize">{applicationData.status.replace('_', ' ')}</span>
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground">Submitted</p>
                  <p className="font-medium">
                    {new Date(applicationData.submittedAt).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Estimated Completion</p>
                  <p className="font-medium">
                    {new Date(applicationData.estimatedCompletionDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Assigned Reviewer</p>
                  <p className="font-medium">{applicationData.assignedReviewer}</p>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <p className="text-sm font-medium">Overall Progress</p>
                  <p className="text-sm text-muted-foreground">{applicationData.overallProgress}%</p>
                </div>
                <Progress value={applicationData.overallProgress} className="h-2" />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Current Status</h4>
                <p className="text-sm text-blue-800">
                  Your application is currently under review. We're working on verifying your professional license 
                  and will move to the next step once completed. You'll receive email notifications for each milestone.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Verification Steps */}
          <Card>
            <CardHeader>
              <CardTitle>Verification Progress</CardTitle>
              <CardDescription>
                Track the progress of each verification step
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {verificationSteps.map((step, index) => (
                  <div key={step.id} className="relative">
                    {/* Connection line */}
                    {index < verificationSteps.length - 1 && (
                      <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-200"></div>
                    )}
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 mt-1">
                        {step.icon}
                      </div>
                      
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{step.title}</h4>
                          <Badge variant="outline" className={getStatusColor(step.status)}>
                            {step.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        
                        <p className="text-sm text-muted-foreground">
                          {step.description}
                        </p>
                        
                        {step.completedAt && (
                          <p className="text-xs text-green-600">
                            Completed on {new Date(step.completedAt).toLocaleDateString()}
                          </p>
                        )}
                        
                        {step.notes && (
                          <p className="text-xs text-blue-600 bg-blue-50 p-2 rounded">
                            Note: {step.notes}
                          </p>
                        )}
                        
                        {step.status === 'requires_action' && (
                          <div className="mt-3">
                            <Button size="sm" variant="outline">
                              Take Action
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle>What's Next?</CardTitle>
              <CardDescription>
                Actions you can take and what to expect
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-3 mb-2">
                    <Calendar className="h-5 w-5 text-blue-500" />
                    <h4 className="font-medium">Schedule Interview</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Once license verification is complete, you'll be invited to schedule a clinical interview.
                  </p>
                  <Button size="sm" variant="outline" onClick={handleScheduleInterview}>
                    Get Notified
                  </Button>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-3 mb-2">
                    <Upload className="h-5 w-5 text-green-500" />
                    <h4 className="font-medium">Additional Documents</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Upload any additional certifications or credentials to strengthen your application.
                  </p>
                  <Button size="sm" variant="outline">
                    Upload Documents
                  </Button>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <h4 className="font-medium">Need Help?</h4>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" onClick={handleContactSupport}>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Contact Support
                  </Button>
                  <Button variant="outline" size="sm">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Us
                  </Button>
                  <Button variant="outline" size="sm">
                    <Mail className="h-4 w-4 mr-2" />
                    Email Support
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download Status Report
                  </Button>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-medium text-yellow-900 mb-2">Important Reminders</h4>
                <ul className="text-sm text-yellow-800 space-y-1">
                  <li>• Keep your contact information up to date</li>
                  <li>• Check your email regularly for updates</li>
                  <li>• Ensure your professional license remains active</li>
                  <li>• Respond promptly to any requests for additional information</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Typical Timeline</CardTitle>
              <CardDescription>
                What to expect during the verification process
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Badge variant="outline" className="w-16 text-center">Day 1</Badge>
                  <p className="text-sm">Application submitted and initial review begins</p>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge variant="outline" className="w-16 text-center">Day 2-3</Badge>
                  <p className="text-sm">License and education verification with relevant institutions</p>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge variant="outline" className="w-16 text-center">Day 4-5</Badge>
                  <p className="text-sm">Background check and clinical interview scheduling</p>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge variant="outline" className="w-16 text-center">Day 6-7</Badge>
                  <p className="text-sm">Final review and approval decision</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}