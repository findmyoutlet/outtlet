import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft,
  ArrowRight,
  Upload,
  FileText,
  Shield,
  CheckCircle2,
  AlertCircle,
  Clock,
  Star,
  GraduationCap,
  Award,
  Users,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Camera,
  Save,
  X
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface TherapistOnboardingProps {
  onComplete: (data: any) => void;
  onBack: () => void;
}

interface FormData {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  
  // Professional Information
  licenseType: string;
  licenseNumber: string;
  licenseState: string;
  licenseExpiry: string;
  yearsOfExperience: string;
  education: Array<{
    degree: string;
    institution: string;
    year: string;
    field: string;
  }>;
  
  // Specializations & Services
  specializations: string[];
  approaches: string[];
  clientTypes: string[];
  sessionTypes: string[];
  languages: string[];
  
  // Availability & Pricing
  availability: {
    monday: { available: boolean; start: string; end: string; };
    tuesday: { available: boolean; start: string; end: string; };
    wednesday: { available: boolean; start: string; end: string; };
    thursday: { available: boolean; start: string; end: string; };
    friday: { available: boolean; start: string; end: string; };
    saturday: { available: boolean; start: string; end: string; };
    sunday: { available: boolean; start: string; end: string; };
  };
  sessionRate: string;
  acceptsInsurance: boolean;
  insuranceProviders: string[];
  
  // Professional Profile
  bio: string;
  profilePhoto: string;
  credentials: string[];
  
  // Verification Documents
  licenseDocument: File | null;
  diplomaDocument: File | null;
  backgroundCheck: File | null;
  malpracticeInsurance: File | null;
  
  // Agreements
  termsAccepted: boolean;
  hipaaAgreed: boolean;
  codeOfConductAgreed: boolean;
}

export default function TherapistOnboarding({ onComplete, onBack }: TherapistOnboardingProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const totalSteps = 7;
  const progress = (step / totalSteps) * 100;

  const [formData, setFormData] = useState<FormData>({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    
    // Professional Information
    licenseType: '',
    licenseNumber: '',
    licenseState: '',
    licenseExpiry: '',
    yearsOfExperience: '',
    education: [{ degree: '', institution: '', year: '', field: '' }],
    
    // Specializations & Services
    specializations: [],
    approaches: [],
    clientTypes: [],
    sessionTypes: [],
    languages: [],
    
    // Availability & Pricing
    availability: {
      monday: { available: false, start: '09:00', end: '17:00' },
      tuesday: { available: false, start: '09:00', end: '17:00' },
      wednesday: { available: false, start: '09:00', end: '17:00' },
      thursday: { available: false, start: '09:00', end: '17:00' },
      friday: { available: false, start: '09:00', end: '17:00' },
      saturday: { available: false, start: '09:00', end: '17:00' },
      sunday: { available: false, start: '09:00', end: '17:00' },
    },
    sessionRate: '',
    acceptsInsurance: false,
    insuranceProviders: [],
    
    // Professional Profile
    bio: '',
    profilePhoto: '',
    credentials: [],
    
    // Verification Documents
    licenseDocument: null,
    diplomaDocument: null,
    backgroundCheck: null,
    malpracticeInsurance: null,
    
    // Agreements
    termsAccepted: false,
    hipaaAgreed: false,
    codeOfConductAgreed: false,
  });

  // Specialization options
  const specializationOptions = [
    'Anxiety Disorders', 'Depression', 'PTSD/Trauma', 'Addiction/Substance Abuse',
    'Eating Disorders', 'ADHD', 'Autism Spectrum', 'Bipolar Disorder',
    'OCD', 'Borderline Personality Disorder', 'Grief/Loss', 'Family Therapy',
    'Couples Counseling', 'Child Psychology', 'Adolescent Therapy', 'Geriatric Psychology',
    'LGBTQ+ Issues', 'Cultural/Religious Issues', 'Career Counseling', 'Life Transitions'
  ];

  const approachOptions = [
    'Cognitive Behavioral Therapy (CBT)', 'Dialectical Behavior Therapy (DBT)', 
    'Psychodynamic Therapy', 'Humanistic/Person-Centered', 'Solution-Focused Brief Therapy',
    'Eye Movement Desensitization and Reprocessing (EMDR)', 'Acceptance and Commitment Therapy (ACT)',
    'Mindfulness-Based Therapy', 'Family Systems Therapy', 'Gestalt Therapy',
    'Interpersonal Therapy', 'Narrative Therapy'
  ];

  const clientTypeOptions = [
    'Children (5-12)', 'Adolescents (13-17)', 'Adults (18-64)', 'Seniors (65+)',
    'Individuals', 'Couples', 'Families', 'Groups'
  ];

  const sessionTypeOptions = [
    'In-Person Individual', 'Virtual Individual', 'In-Person Group', 'Virtual Group',
    'Phone Sessions', 'Walk-and-Talk Therapy', 'EMDR Sessions', 'Intensive Therapy'
  ];

  const insuranceOptions = [
    'Blue Cross Blue Shield', 'Aetna', 'Cigna', 'UnitedHealthcare', 'Anthem',
    'Humana', 'Kaiser Permanente', 'Medicaid', 'Medicare', 'Tricare'
  ];

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayValue = (array: string[], value: string) => {
    return array.includes(value) 
      ? array.filter(item => item !== value)
      : [...array, value];
  };

  const addEducation = () => {
    setFormData(prev => ({
      ...prev,
      education: [...prev.education, { degree: '', institution: '', year: '', field: '' }]
    }));
  };

  const updateEducation = (index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.map((edu, i) => 
        i === index ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const removeEducation = (index: number) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const updateAvailability = (day: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      availability: {
        ...prev.availability,
        [day]: {
          ...prev.availability[day as keyof typeof prev.availability],
          [field]: value
        }
      }
    }));
  };

  const handleFileUpload = (field: string, file: File | null) => {
    setFormData(prev => ({ ...prev, [field]: file }));
    if (file) {
      toast({
        title: "File Uploaded",
        description: `${file.name} has been uploaded successfully.`,
      });
    }
  };

  const validateStep = (stepNumber: number): boolean => {
    switch (stepNumber) {
      case 1:
        return !!(formData.firstName && formData.lastName && formData.email && formData.phone);
      case 2:
        return !!(formData.licenseType && formData.licenseNumber && formData.licenseState);
      case 3:
        return formData.specializations.length > 0 && formData.approaches.length > 0;
      case 4:
        return Object.values(formData.availability).some(day => day.available) && !!formData.sessionRate;
      case 5:
        return formData.bio.length >= 150;
      case 6:
        return !!(formData.licenseDocument && formData.diplomaDocument);
      case 7:
        return formData.termsAccepted && formData.hipaaAgreed && formData.codeOfConductAgreed;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(prev => Math.min(prev + 1, totalSteps));
    } else {
      toast({
        title: "Incomplete Information",
        description: "Please fill in all required fields before continuing.",
        variant: "destructive"
      });
    }
  };

  const prevStep = () => {
    setStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(step)) {
      toast({
        title: "Incomplete Information",
        description: "Please complete all required fields and agreements.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate submission process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    toast({
      title: "Application Submitted!",
      description: "Your therapist application has been submitted for review. We'll contact you within 3-5 business days.",
    });

    onComplete({
      ...formData,
      submissionDate: new Date().toISOString(),
      status: 'pending_review',
      applicationId: `TH${Date.now()}`
    });
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Personal Information
              </CardTitle>
              <CardDescription>
                Let's start with your basic personal information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => updateFormData('firstName', e.target.value)}
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => updateFormData('lastName', e.target.value)}
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData('email', e.target.value)}
                    placeholder="john.doe@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => updateFormData('phone', e.target.value)}
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => updateFormData('dateOfBirth', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Street Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => updateFormData('address', e.target.value)}
                  placeholder="123 Main Street"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => updateFormData('city', e.target.value)}
                    placeholder="New York"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Select value={formData.state} onValueChange={(value) => updateFormData('state', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select State" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ny">New York</SelectItem>
                      <SelectItem value="ca">California</SelectItem>
                      <SelectItem value="tx">Texas</SelectItem>
                      <SelectItem value="fl">Florida</SelectItem>
                      {/* Add more states */}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zipCode">ZIP Code</Label>
                  <Input
                    id="zipCode"
                    value={formData.zipCode}
                    onChange={(e) => updateFormData('zipCode', e.target.value)}
                    placeholder="10001"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 2:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Professional Credentials
              </CardTitle>
              <CardDescription>
                Please provide your professional licensing information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="licenseType">License Type *</Label>
                  <Select value={formData.licenseType} onValueChange={(value) => updateFormData('licenseType', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select License Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lcsw">LCSW - Licensed Clinical Social Worker</SelectItem>
                      <SelectItem value="lpc">LPC - Licensed Professional Counselor</SelectItem>
                      <SelectItem value="lmft">LMFT - Licensed Marriage & Family Therapist</SelectItem>
                      <SelectItem value="phd">PhD - Doctor of Philosophy in Psychology</SelectItem>
                      <SelectItem value="psyd">PsyD - Doctor of Psychology</SelectItem>
                      <SelectItem value="md">MD - Medical Doctor (Psychiatrist)</SelectItem>
                      <SelectItem value="lmhc">LMHC - Licensed Mental Health Counselor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="licenseNumber">License Number *</Label>
                  <Input
                    id="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={(e) => updateFormData('licenseNumber', e.target.value)}
                    placeholder="e.g., LCSW-12345"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="licenseState">License State *</Label>
                  <Select value={formData.licenseState} onValueChange={(value) => updateFormData('licenseState', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="State of License" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ny">New York</SelectItem>
                      <SelectItem value="ca">California</SelectItem>
                      <SelectItem value="tx">Texas</SelectItem>
                      <SelectItem value="fl">Florida</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="licenseExpiry">License Expiry Date</Label>
                  <Input
                    id="licenseExpiry"
                    type="date"
                    value={formData.licenseExpiry}
                    onChange={(e) => updateFormData('licenseExpiry', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="yearsOfExperience">Years of Experience</Label>
                <Select value={formData.yearsOfExperience} onValueChange={(value) => updateFormData('yearsOfExperience', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Experience Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-1">0-1 years (New Graduate)</SelectItem>
                    <SelectItem value="2-5">2-5 years</SelectItem>
                    <SelectItem value="6-10">6-10 years</SelectItem>
                    <SelectItem value="11-15">11-15 years</SelectItem>
                    <SelectItem value="16+">16+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-base font-medium">Education</Label>
                  <Button variant="outline" size="sm" onClick={addEducation}>
                    <GraduationCap className="h-4 w-4 mr-2" />
                    Add Education
                  </Button>
                </div>

                {formData.education.map((edu, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">Education #{index + 1}</h4>
                      {index > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeEducation(index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label>Degree</Label>
                        <Select 
                          value={edu.degree} 
                          onValueChange={(value) => updateEducation(index, 'degree', value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select Degree" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                            <SelectItem value="master">Master's Degree</SelectItem>
                            <SelectItem value="phd">PhD</SelectItem>
                            <SelectItem value="psyd">PsyD</SelectItem>
                            <SelectItem value="md">MD</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Field of Study</Label>
                        <Input
                          value={edu.field}
                          onChange={(e) => updateEducation(index, 'field', e.target.value)}
                          placeholder="e.g., Clinical Psychology"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label>Institution</Label>
                        <Input
                          value={edu.institution}
                          onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                          placeholder="University Name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Graduation Year</Label>
                        <Input
                          value={edu.year}
                          onChange={(e) => updateEducation(index, 'year', e.target.value)}
                          placeholder="e.g., 2020"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case 3:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Star className="h-5 w-5 mr-2" />
                Specializations & Therapeutic Approaches
              </CardTitle>
              <CardDescription>
                Select your areas of expertise and therapeutic methods
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label className="text-base font-medium">Specializations *</Label>
                <p className="text-sm text-muted-foreground">Select all areas you specialize in</p>
                <div className="grid grid-cols-2 gap-2">
                  {specializationOptions.map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={`spec-${option}`}
                        checked={formData.specializations.includes(option)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            updateFormData('specializations', [...formData.specializations, option]);
                          } else {
                            updateFormData('specializations', formData.specializations.filter(s => s !== option));
                          }
                        }}
                      />
                      <Label htmlFor={`spec-${option}`} className="text-sm">{option}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label className="text-base font-medium">Therapeutic Approaches *</Label>
                <p className="text-sm text-muted-foreground">Select your preferred therapeutic methods</p>
                <div className="grid grid-cols-1 gap-2">
                  {approachOptions.map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={`approach-${option}`}
                        checked={formData.approaches.includes(option)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            updateFormData('approaches', [...formData.approaches, option]);
                          } else {
                            updateFormData('approaches', formData.approaches.filter(a => a !== option));
                          }
                        }}
                      />
                      <Label htmlFor={`approach-${option}`} className="text-sm">{option}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label className="text-base font-medium">Client Types</Label>
                  <div className="space-y-2">
                    {clientTypeOptions.map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox
                          id={`client-${option}`}
                          checked={formData.clientTypes.includes(option)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              updateFormData('clientTypes', [...formData.clientTypes, option]);
                            } else {
                              updateFormData('clientTypes', formData.clientTypes.filter(c => c !== option));
                            }
                          }}
                        />
                        <Label htmlFor={`client-${option}`} className="text-sm">{option}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-base font-medium">Session Types</Label>
                  <div className="space-y-2">
                    {sessionTypeOptions.map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox
                          id={`session-${option}`}
                          checked={formData.sessionTypes.includes(option)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              updateFormData('sessionTypes', [...formData.sessionTypes, option]);
                            } else {
                              updateFormData('sessionTypes', formData.sessionTypes.filter(s => s !== option));
                            }
                          }}
                        />
                        <Label htmlFor={`session-${option}`} className="text-sm">{option}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 4:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Availability & Pricing
              </CardTitle>
              <CardDescription>
                Set your schedule and session rates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label className="text-base font-medium">Weekly Availability *</Label>
                {Object.entries(formData.availability).map(([day, schedule]) => (
                  <div key={day} className="flex items-center space-x-4 p-3 border rounded-lg">
                    <div className="w-24">
                      <Checkbox
                        id={`${day}-available`}
                        checked={schedule.available}
                        onCheckedChange={(checked) => updateAvailability(day, 'available', checked)}
                      />
                      <Label htmlFor={`${day}-available`} className="ml-2 capitalize">{day}</Label>
                    </div>
                    
                    {schedule.available && (
                      <div className="flex items-center space-x-2">
                        <Input
                          type="time"
                          value={schedule.start}
                          onChange={(e) => updateAvailability(day, 'start', e.target.value)}
                          className="w-32"
                        />
                        <span>to</span>
                        <Input
                          type="time"
                          value={schedule.end}
                          onChange={(e) => updateAvailability(day, 'end', e.target.value)}
                          className="w-32"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="sessionRate">Session Rate (per 50-minute session) *</Label>
                  <div className="flex items-center space-x-2">
                    <span>$</span>
                    <Input
                      id="sessionRate"
                      type="number"
                      value={formData.sessionRate}
                      onChange={(e) => updateFormData('sessionRate', e.target.value)}
                      placeholder="150"
                      className="w-32"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="acceptsInsurance"
                      checked={formData.acceptsInsurance}
                      onCheckedChange={(checked) => updateFormData('acceptsInsurance', checked)}
                    />
                    <Label htmlFor="acceptsInsurance">I accept insurance</Label>
                  </div>

                  {formData.acceptsInsurance && (
                    <div className="ml-6 space-y-3">
                      <Label className="text-sm font-medium">Accepted Insurance Providers</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {insuranceOptions.map((option) => (
                          <div key={option} className="flex items-center space-x-2">
                            <Checkbox
                              id={`insurance-${option}`}
                              checked={formData.insuranceProviders.includes(option)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  updateFormData('insuranceProviders', [...formData.insuranceProviders, option]);
                                } else {
                                  updateFormData('insuranceProviders', formData.insuranceProviders.filter(i => i !== option));
                                }
                              }}
                            />
                            <Label htmlFor={`insurance-${option}`} className="text-sm">{option}</Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 5:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Camera className="h-5 w-5 mr-2" />
                Professional Profile
              </CardTitle>
              <CardDescription>
                Create your professional profile for potential clients
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="bio">Professional Bio *</Label>
                <p className="text-sm text-muted-foreground">
                  Write a compelling bio that describes your approach, experience, and what clients can expect. 
                  Minimum 150 characters. ({formData.bio.length}/150)
                </p>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) => updateFormData('bio', e.target.value)}
                  placeholder="I am a licensed clinical social worker with over 10 years of experience helping individuals overcome anxiety, depression, and trauma. My approach combines cognitive-behavioral therapy with mindfulness techniques to help clients develop lasting coping strategies..."
                  rows={6}
                />
              </div>

              <div className="space-y-2">
                <Label>Professional Credentials & Certifications</Label>
                <p className="text-sm text-muted-foreground">
                  Add any additional certifications or credentials you hold
                </p>
                <div className="space-y-2">
                  {formData.credentials.map((credential, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Input
                        value={credential}
                        onChange={(e) => {
                          const newCredentials = [...formData.credentials];
                          newCredentials[index] = e.target.value;
                          updateFormData('credentials', newCredentials);
                        }}
                        placeholder="e.g., Certified EMDR Therapist"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          const newCredentials = formData.credentials.filter((_, i) => i !== index);
                          updateFormData('credentials', newCredentials);
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    onClick={() => updateFormData('credentials', [...formData.credentials, ''])}
                  >
                    <Award className="h-4 w-4 mr-2" />
                    Add Credential
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Languages Spoken</Label>
                <div className="grid grid-cols-3 gap-2">
                  {['English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Mandarin', 'Japanese', 'Korean', 'Arabic', 'Russian', 'Hindi'].map((language) => (
                    <div key={language} className="flex items-center space-x-2">
                      <Checkbox
                        id={`lang-${language}`}
                        checked={formData.languages.includes(language)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            updateFormData('languages', [...formData.languages, language]);
                          } else {
                            updateFormData('languages', formData.languages.filter(l => l !== language));
                          }
                        }}
                      />
                      <Label htmlFor={`lang-${language}`} className="text-sm">{language}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 6:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Upload className="h-5 w-5 mr-2" />
                Document Verification
              </CardTitle>
              <CardDescription>
                Upload required documents for verification
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="h-4 w-4 text-yellow-600" />
                    <p className="text-sm text-yellow-800">
                      All documents will be securely encrypted and reviewed within 3-5 business days.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="flex items-center">
                      <FileText className="h-4 w-4 mr-2" />
                      Professional License *
                    </Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      {formData.licenseDocument ? (
                        <div className="flex items-center justify-center space-x-2">
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                          <span className="text-sm">{formData.licenseDocument.name}</span>
                        </div>
                      ) : (
                        <div>
                          <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                          <p className="text-sm text-gray-600">Upload your professional license</p>
                        </div>
                      )}
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileUpload('licenseDocument', e.target.files?.[0] || null)}
                        className="hidden"
                        id="license-upload"
                      />
                      <Button
                        variant="outline"
                        className="mt-2"
                        onClick={() => document.getElementById('license-upload')?.click()}
                      >
                        Choose File
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center">
                      <GraduationCap className="h-4 w-4 mr-2" />
                      Diploma/Degree Certificate *
                    </Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      {formData.diplomaDocument ? (
                        <div className="flex items-center justify-center space-x-2">
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                          <span className="text-sm">{formData.diplomaDocument.name}</span>
                        </div>
                      ) : (
                        <div>
                          <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                          <p className="text-sm text-gray-600">Upload your highest degree certificate</p>
                        </div>
                      )}
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileUpload('diplomaDocument', e.target.files?.[0] || null)}
                        className="hidden"
                        id="diploma-upload"
                      />
                      <Button
                        variant="outline"
                        className="mt-2"
                        onClick={() => document.getElementById('diploma-upload')?.click()}
                      >
                        Choose File
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center">
                      <Shield className="h-4 w-4 mr-2" />
                      Malpractice Insurance
                    </Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      {formData.malpracticeInsurance ? (
                        <div className="flex items-center justify-center space-x-2">
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                          <span className="text-sm">{formData.malpracticeInsurance.name}</span>
                        </div>
                      ) : (
                        <div>
                          <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                          <p className="text-sm text-gray-600">Upload your malpractice insurance certificate</p>
                        </div>
                      )}
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileUpload('malpracticeInsurance', e.target.files?.[0] || null)}
                        className="hidden"
                        id="insurance-upload"
                      />
                      <Button
                        variant="outline"
                        className="mt-2"
                        onClick={() => document.getElementById('insurance-upload')?.click()}
                      >
                        Choose File
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center">
                      <FileText className="h-4 w-4 mr-2" />
                      Background Check (Optional)
                    </Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      {formData.backgroundCheck ? (
                        <div className="flex items-center justify-center space-x-2">
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                          <span className="text-sm">{formData.backgroundCheck.name}</span>
                        </div>
                      ) : (
                        <div>
                          <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                          <p className="text-sm text-gray-600">Upload recent background check (if available)</p>
                        </div>
                      )}
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileUpload('backgroundCheck', e.target.files?.[0] || null)}
                        className="hidden"
                        id="background-upload"
                      />
                      <Button
                        variant="outline"
                        className="mt-2"
                        onClick={() => document.getElementById('background-upload')?.click()}
                      >
                        Choose File
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 7:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Terms & Agreements
              </CardTitle>
              <CardDescription>
                Please review and accept the following agreements
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="terms"
                      checked={formData.termsAccepted}
                      onCheckedChange={(checked) => updateFormData('termsAccepted', checked)}
                    />
                    <Label htmlFor="terms" className="font-medium">
                      I accept the Terms of Service and Professional Agreement *
                    </Label>
                  </div>
                  <p className="text-sm text-muted-foreground ml-6">
                    By accepting, you agree to provide professional, ethical, and high-quality mental health services 
                    through our platform in accordance with applicable laws and professional standards.
                  </p>
                </div>

                <div className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hipaa"
                      checked={formData.hipaaAgreed}
                      onCheckedChange={(checked) => updateFormData('hipaaAgreed', checked)}
                    />
                    <Label htmlFor="hipaa" className="font-medium">
                      I understand and agree to HIPAA Privacy Requirements *
                    </Label>
                  </div>
                  <p className="text-sm text-muted-foreground ml-6">
                    You acknowledge that you will handle all patient information in compliance with HIPAA regulations 
                    and maintain strict confidentiality of all client communications and records.
                  </p>
                </div>

                <div className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="codeOfConduct"
                      checked={formData.codeOfConductAgreed}
                      onCheckedChange={(checked) => updateFormData('codeOfConductAgreed', checked)}
                    />
                    <Label htmlFor="codeOfConduct" className="font-medium">
                      I agree to the Professional Code of Conduct *
                    </Label>
                  </div>
                  <p className="text-sm text-muted-foreground ml-6">
                    You commit to maintaining professional boundaries, providing competent care, and adhering to 
                    ethical guidelines set forth by your licensing board and our platform policies.
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">What Happens Next?</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Your application will be reviewed within 3-5 business days</li>
                  <li>• Our credentials verification team will validate your documents</li>
                  <li>• You'll receive an email notification about your approval status</li>
                  <li>• Once approved, you can complete your profile setup and start accepting clients</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" onClick={onBack}>
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Therapist Registration</h1>
                <p className="text-muted-foreground">Step {step} of {totalSteps}</p>
              </div>
            </div>
            
            <Badge variant="secondary">
              Professional Onboarding
            </Badge>
          </div>
          
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {renderStep()}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={step === 1}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>

            {step < totalSteps ? (
              <Button onClick={nextStep}>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    Submitting Application...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Submit Application
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}