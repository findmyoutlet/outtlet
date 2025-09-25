import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Shield, 
  FileText, 
  DollarSign, 
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Plus,
  Download,
  Upload,
  Search,
  Filter,
  RefreshCw,
  Phone,
  Mail,
  ExternalLink
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface InsurancePlan {
  id: number;
  provider: string;
  planName: string;
  policyNumber: string;
  groupNumber: string;
  memberId: string;
  deductible: number;
  deductibleMet: number;
  copay: number;
  coinsurance: number;
  outOfPocketMax: number;
  outOfPocketMet: number;
  networkStatus: 'in-network' | 'out-network';
  status: 'active' | 'inactive' | 'pending';
  effectiveDate: string;
  expirationDate: string;
  coveragePercentage: number;
}

interface InsuranceClaim {
  id: number;
  claimNumber: string;
  provider: string;
  serviceDate: string;
  submissionDate: string;
  status: 'submitted' | 'processing' | 'approved' | 'denied' | 'paid';
  serviceType: string;
  providerName: string;
  billedAmount: number;
  allowedAmount: number;
  insurancePaid: number;
  patientResponsibility: number;
  reasonCode?: string;
  eobUrl?: string;
}

interface PreAuthorization {
  id: number;
  serviceType: string;
  provider: string;
  requestDate: string;
  status: 'pending' | 'approved' | 'denied' | 'expired';
  approvalNumber?: string;
  sessionsApproved?: number;
  sessionsUsed: number;
  validUntil?: string;
  notes?: string;
}

interface InsuranceManagementProps {
  userType: 'client' | 'therapist';
  user: any;
}

export default function InsuranceManagement({ userType, user }: InsuranceManagementProps) {
  const [selectedTab, setSelectedTab] = useState("overview");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSubmittingClaim, setIsSubmittingClaim] = useState(false);
  const [insurancePlan, setInsurancePlan] = useState<InsurancePlan | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchInsuranceData = async () => {
      try {
        // Get user's profile ID first
        const { data: profile } = await supabase
          .from('profiles')
          .select('id')
          .eq('user_id', user?.id)
          .single();

        if (!profile) return;

        // Fetch insurance information
        const { data: insuranceData, error } = await supabase
          .from('insurance_info')
          .select('*')
          .eq('client_id', profile.id)
          .single();

        if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows returned

        if (insuranceData) {
          const formattedInsurance: InsurancePlan = {
            id: Number(insuranceData.id) || 0,
            provider: insuranceData.provider_name,
            planName: 'Premium Plan', // Default value as this field doesn't exist in current schema
            policyNumber: insuranceData.policy_number,
            groupNumber: insuranceData.group_number || '',
            memberId: insuranceData.policy_number, // Using policy number as member ID
            deductible: Number(insuranceData.deductible_amount) || 0,
            deductibleMet: 0, // This would need to be calculated from claims
            copay: Number(insuranceData.copay_amount) || 0,
            coinsurance: 100 - Number(insuranceData.coverage_percentage) || 20,
            outOfPocketMax: 5000, // Default value
            outOfPocketMet: 0, // This would need to be calculated
            networkStatus: 'in-network' as const,
            status: insuranceData.is_verified ? 'active' as const : 'pending' as const,
            effectiveDate: '2024-01-01', // Default value
            expirationDate: insuranceData.expiry_date || '2024-12-31',
            coveragePercentage: Number(insuranceData.coverage_percentage) || 80
          };
          setInsurancePlan(formattedInsurance);
        }
      } catch (error) {
        console.error('Error fetching insurance data:', error);
        toast({
          title: "Error",
          description: "Failed to load insurance information. Please try again.",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    if (userType === 'client') {
      fetchInsuranceData();
    } else {
      setLoading(false);
    }
  }, [userType, user?.id, toast]);

  const claims: InsuranceClaim[] = [
    {
      id: 1,
      claimNumber: 'CLM2024120001',
      provider: 'Blue Cross Blue Shield',
      serviceDate: '2024-12-15',
      submissionDate: '2024-12-16',
      status: 'approved',
      serviceType: 'Mental Health Therapy Session',
      providerName: 'Dr. Sarah Johnson',
      billedAmount: 150.00,
      allowedAmount: 120.00,
      insurancePaid: 96.00,
      patientResponsibility: 24.00,
      eobUrl: '#'
    },
    {
      id: 2,
      claimNumber: 'CLM2024120002',
      provider: 'Blue Cross Blue Shield',
      serviceDate: '2024-12-12',
      submissionDate: '2024-12-13',
      status: 'processing',
      serviceType: 'Mental Health Assessment',
      providerName: 'Dr. Michael Chen',
      billedAmount: 200.00,
      allowedAmount: 180.00,
      insurancePaid: 0,
      patientResponsibility: 0
    },
    {
      id: 3,
      claimNumber: 'CLM2024120003',
      provider: 'Blue Cross Blue Shield',
      serviceDate: '2024-12-10',
      submissionDate: '2024-12-11',
      status: 'denied',
      serviceType: 'Therapy Session',
      providerName: 'Dr. Sarah Johnson',
      billedAmount: 150.00,
      allowedAmount: 0,
      insurancePaid: 0,
      patientResponsibility: 150.00,
      reasonCode: 'Service not covered under current plan'
    }
  ];

  const preAuthorizations: PreAuthorization[] = [
    {
      id: 1,
      serviceType: 'Mental Health Therapy',
      provider: 'Dr. Sarah Johnson',
      requestDate: '2024-11-15',
      status: 'approved',
      approvalNumber: 'AUTH2024110001',
      sessionsApproved: 12,
      sessionsUsed: 8,
      validUntil: '2024-12-31',
      notes: 'Approved for individual therapy sessions'
    },
    {
      id: 2,
      serviceType: 'Family Therapy',
      provider: 'Dr. Michael Chen',
      requestDate: '2024-12-01',
      status: 'pending',
      sessionsApproved: 0,
      sessionsUsed: 0,
      notes: 'Awaiting review for family therapy coverage'
    }
  ];

  const [newClaim, setNewClaim] = useState({
    serviceType: '',
    providerName: '',
    serviceDate: '',
    billedAmount: '',
    notes: ''
  });

  const handleVerifyInsurance = async () => {
    setIsVerifying(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Insurance Verified",
        description: "Your insurance coverage has been successfully verified.",
      });
      setIsVerifying(false);
    }, 2000);
  };

  const handleSubmitClaim = () => {
    if (!newClaim.serviceType || !newClaim.providerName || !newClaim.serviceDate || !newClaim.billedAmount) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields to submit your claim.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmittingClaim(true);
    
    // Simulate submission
    setTimeout(() => {
      toast({
        title: "Claim Submitted",
        description: "Your insurance claim has been submitted successfully. You'll receive updates via email.",
      });
      
      setNewClaim({
        serviceType: '',
        providerName: '',
        serviceDate: '',
        billedAmount: '',
        notes: ''
      });
      setIsSubmittingClaim(false);
    }, 2000);
  };

  const handleRequestPreAuth = () => {
    toast({
      title: "Pre-Authorization Requested",
      description: "Your pre-authorization request has been submitted and is under review.",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
      case 'paid':
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'processing':
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'denied':
      case 'inactive': return 'bg-red-100 text-red-800 border-red-200';
      case 'submitted': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'expired': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
      case 'paid':
      case 'active': return <CheckCircle2 className="h-4 w-4" />;
      case 'processing':
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'denied':
      case 'inactive':
      case 'expired': return <AlertTriangle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading insurance information...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!insurancePlan && userType === 'client') {
    return (
      <div className="space-y-6">
        <div className="text-center py-8">
          <h3 className="text-lg font-semibold mb-2">No Insurance Information</h3>
          <p className="text-muted-foreground">You haven't added insurance information yet.</p>
          <Button className="mt-4">Add Insurance Information</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Insurance Management</h2>
          <p className="text-muted-foreground">
            Manage your insurance coverage, claims, and benefits
          </p>
        </div>
        
        <Button onClick={handleVerifyInsurance} disabled={isVerifying}>
          <RefreshCw className={`h-4 w-4 mr-2 ${isVerifying ? 'animate-spin' : ''}`} />
          Verify Coverage
        </Button>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="coverage">Coverage</TabsTrigger>
          <TabsTrigger value="claims">Claims</TabsTrigger>
          <TabsTrigger value="preauth">Pre-Auth</TabsTrigger>
          <TabsTrigger value="benefits">Benefits</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Coverage Summary */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Deductible Progress</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ${insurancePlan?.deductibleMet || 0}
                </div>
                <p className="text-xs text-muted-foreground">
                  of ${insurancePlan?.deductible || 0} met
                </p>
                <Progress 
                  value={insurancePlan?.deductible ? (insurancePlan.deductibleMet / insurancePlan.deductible) * 100 : 0} 
                  className="h-2 mt-2" 
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Out-of-Pocket</CardTitle>
                <Shield className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ${insurancePlan.outOfPocketMet}
                </div>
                <p className="text-xs text-muted-foreground">
                  of ${insurancePlan.outOfPocketMax} max
                </p>
                <Progress 
                  value={(insurancePlan.outOfPocketMet / insurancePlan.outOfPocketMax) * 100} 
                  className="h-2 mt-2" 
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Copay</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${insurancePlan.copay}</div>
                <p className="text-xs text-muted-foreground">
                  Per therapy session
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Coverage</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{insurancePlan.coveragePercentage}%</div>
                <p className="text-xs text-muted-foreground">
                  After deductible
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Claims */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Claims</CardTitle>
              <CardDescription>Your latest insurance claim activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {claims.slice(0, 3).map((claim) => (
                  <div key={claim.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-full border ${getStatusColor(claim.status)}`}>
                        {getStatusIcon(claim.status)}
                      </div>
                      <div>
                        <p className="font-medium">{claim.serviceType}</p>
                        <p className="text-sm text-muted-foreground">
                          {claim.providerName} • {new Date(claim.serviceDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-semibold">
                        ${claim.patientResponsibility.toFixed(2)}
                      </p>
                      <Badge className={`text-xs ${getStatusColor(claim.status)}`}>
                        {claim.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Active Pre-Authorizations */}
          <Card>
            <CardHeader>
              <CardTitle>Active Pre-Authorizations</CardTitle>
              <CardDescription>Current therapy session approvals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {preAuthorizations.filter(auth => auth.status === 'approved').map((auth) => (
                  <div key={auth.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{auth.serviceType}</h4>
                      <Badge className={getStatusColor(auth.status)}>
                        {auth.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Provider: {auth.provider}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm">
                          Sessions: {auth.sessionsUsed}/{auth.sessionsApproved}
                        </p>
                        <Progress 
                          value={(auth.sessionsUsed / (auth.sessionsApproved || 1)) * 100} 
                          className="h-2 w-32 mt-1" 
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Valid until {new Date(auth.validUntil || '').toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="coverage" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Insurance Plan Details</CardTitle>
              <CardDescription>
                Your current insurance coverage information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Insurance Provider</Label>
                    <p className="text-lg">{insurancePlan.provider}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Plan Name</Label>
                    <p className="text-lg">{insurancePlan.planName}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Policy Number</Label>
                    <p className="text-lg font-mono">{insurancePlan.policyNumber}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Member ID</Label>
                    <p className="text-lg font-mono">{insurancePlan.memberId}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Network Status</Label>
                    <Badge className={`ml-2 ${insurancePlan.networkStatus === 'in-network' ? getStatusColor('active') : getStatusColor('denied')}`}>
                      {insurancePlan.networkStatus}
                    </Badge>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Plan Status</Label>
                    <Badge className={`ml-2 ${getStatusColor(insurancePlan.status)}`}>
                      {insurancePlan.status}
                    </Badge>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Effective Date</Label>
                    <p className="text-lg">{new Date(insurancePlan.effectiveDate).toLocaleDateString()}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Expiration Date</Label>
                    <p className="text-lg">{new Date(insurancePlan.expirationDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t">
                <h4 className="font-semibold mb-4">Coverage Details</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <p className="text-2xl font-bold">${insurancePlan.deductible}</p>
                    <p className="text-sm text-muted-foreground">Annual Deductible</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <p className="text-2xl font-bold">${insurancePlan.copay}</p>
                    <p className="text-sm text-muted-foreground">Copay per Visit</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <p className="text-2xl font-bold">{insurancePlan.coinsurance}%</p>
                    <p className="text-sm text-muted-foreground">Coinsurance</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="claims" className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Insurance Claims</h3>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Submit New Claim
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>All Claims</CardTitle>
              <CardDescription>
                Track your insurance claim submissions and payments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {claims.map((claim) => (
                  <div key={claim.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full border ${getStatusColor(claim.status)}`}>
                          {getStatusIcon(claim.status)}
                        </div>
                        <div>
                          <p className="font-medium">{claim.serviceType}</p>
                          <p className="text-sm text-muted-foreground">
                            Claim #{claim.claimNumber}
                          </p>
                        </div>
                      </div>
                      
                      <Badge className={getStatusColor(claim.status)}>
                        {claim.status}
                      </Badge>
                    </div>

                    <div className="grid md:grid-cols-4 gap-4 mb-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Provider</p>
                        <p className="font-medium">{claim.providerName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Service Date</p>
                        <p className="font-medium">{new Date(claim.serviceDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Billed Amount</p>
                        <p className="font-medium">${claim.billedAmount.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Your Responsibility</p>
                        <p className="font-medium text-red-600">${claim.patientResponsibility.toFixed(2)}</p>
                      </div>
                    </div>

                    {claim.status === 'approved' && (
                      <div className="bg-green-50 border border-green-200 rounded p-3 mb-3">
                        <div className="grid md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Allowed Amount</p>
                            <p className="font-medium">${claim.allowedAmount.toFixed(2)}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Insurance Paid</p>
                            <p className="font-medium text-green-600">${claim.insurancePaid.toFixed(2)}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Patient Responsibility</p>
                            <p className="font-medium">${claim.patientResponsibility.toFixed(2)}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {claim.reasonCode && (
                      <div className="bg-red-50 border border-red-200 rounded p-3 mb-3">
                        <p className="text-sm text-red-800">
                          <strong>Denial Reason:</strong> {claim.reasonCode}
                        </p>
                      </div>
                    )}

                    <div className="flex space-x-2">
                      {claim.eobUrl && (
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download EOB
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preauth" className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Pre-Authorizations</h3>
            <Button onClick={handleRequestPreAuth}>
              <Plus className="h-4 w-4 mr-2" />
              Request Pre-Auth
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Authorization Requests</CardTitle>
              <CardDescription>
                Manage pre-authorization requests for therapy services
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {preAuthorizations.map((auth) => (
                  <div key={auth.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{auth.serviceType}</h4>
                        <p className="text-sm text-muted-foreground">
                          Requested on {new Date(auth.requestDate).toLocaleDateString()}
                        </p>
                      </div>
                      
                      <Badge className={getStatusColor(auth.status)}>
                        {auth.status}
                      </Badge>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mb-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Provider</p>
                        <p className="font-medium">{auth.provider}</p>
                      </div>
                      {auth.approvalNumber && (
                        <div>
                          <p className="text-sm text-muted-foreground">Approval Number</p>
                          <p className="font-medium font-mono">{auth.approvalNumber}</p>
                        </div>
                      )}
                      {auth.validUntil && (
                        <div>
                          <p className="text-sm text-muted-foreground">Valid Until</p>
                          <p className="font-medium">{new Date(auth.validUntil).toLocaleDateString()}</p>
                        </div>
                      )}
                    </div>

                    {auth.status === 'approved' && auth.sessionsApproved && (
                      <div className="bg-green-50 border border-green-200 rounded p-3 mb-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Sessions Approved</p>
                            <p className="font-medium">{auth.sessionsApproved} sessions</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Sessions Used</p>
                            <p className="font-medium">{auth.sessionsUsed}/{auth.sessionsApproved}</p>
                          </div>
                          <div className="w-32">
                            <Progress 
                              value={(auth.sessionsUsed / auth.sessionsApproved) * 100} 
                              className="h-2" 
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {auth.notes && (
                      <p className="text-sm text-muted-foreground bg-muted p-2 rounded">
                        {auth.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="benefits" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Mental Health Benefits Summary</CardTitle>
              <CardDescription>
                Overview of your mental health coverage and benefits
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-4">
                    <h4 className="font-semibold mb-3">Covered Services</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Individual Therapy</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Group Therapy</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Family Therapy</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Psychological Testing</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Psychiatric Services</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <h4 className="font-semibold mb-3">Annual Limits</h4>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Therapy Sessions</p>
                        <p className="font-medium">52 sessions per year</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Emergency Services</p>
                        <p className="font-medium">Unlimited</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Psychological Testing</p>
                        <p className="font-medium">2 assessments per year</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3">Provider Network</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-green-50 border border-green-200 rounded">
                      <p className="text-lg font-bold text-green-800">150+</p>
                      <p className="text-sm text-green-700">In-Network Therapists</p>
                    </div>
                    <div className="text-center p-3 bg-blue-50 border border-blue-200 rounded">
                      <p className="text-lg font-bold text-blue-800">25+</p>
                      <p className="text-sm text-blue-700">Specialized Clinics</p>
                    </div>
                    <div className="text-center p-3 bg-purple-50 border border-purple-200 rounded">
                      <p className="text-lg font-bold text-purple-800">24/7</p>
                      <p className="text-sm text-purple-700">Crisis Support</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex space-x-4">
                <Button variant="outline">
                  <Phone className="h-4 w-4 mr-2" />
                  Contact Insurance
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download Benefits Summary
                </Button>
                <Button variant="outline">
                  <Search className="h-4 w-4 mr-2" />
                  Find Provider
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}