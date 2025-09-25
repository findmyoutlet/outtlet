import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Heart, 
  User, 
  Users, 
  Shield, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle,
  Clock,
  DollarSign,
  Calendar,
  MapPin,
  Phone,
  Mail
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface OnboardingData {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  
  // Goals & Concerns
  primaryGoals: string[];
  specificConcerns: string;
  previousTherapy: boolean;
  previousTherapyDetails: string;
  urgencyLevel: string;
  
  // Family Situation
  relationshipStatus: string;
  hasChildren: boolean;
  childrenAges: string;
  familySupport: string;
  familyTherapyInterest: boolean;
  
  // Insurance & Payment
  hasInsurance: boolean;
  insuranceProvider: string;
  insuranceMemberID: string;
  employmentStatus: string;
  financialSituation: string;
  needsFinancialAssistance: boolean;
  
  // Therapist Preferences
  therapistGender: string;
  therapistAge: string;
  sessionFormat: string[];
  availability: string[];
  specializations: string[];
  languagePreference: string;
  
  // Additional Information
  emergencyContact: string;
  emergencyPhone: string;
  additionalNotes: string;
}

interface ClientOnboardingProps {
  onComplete: (data: OnboardingData) => void;
  onBack: () => void;
}

export default function ClientOnboarding({ onComplete, onBack }: ClientOnboardingProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<OnboardingData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    primaryGoals: [],
    specificConcerns: "",
    previousTherapy: false,
    previousTherapyDetails: "",
    urgencyLevel: "",
    relationshipStatus: "",
    hasChildren: false,
    childrenAges: "",
    familySupport: "",
    familyTherapyInterest: false,
    hasInsurance: false,
    insuranceProvider: "",
    insuranceMemberID: "",
    employmentStatus: "",
    financialSituation: "",
    needsFinancialAssistance: false,
    therapistGender: "",
    therapistAge: "",
    sessionFormat: [],
    availability: [],
    specializations: [],
    languagePreference: "",
    emergencyContact: "",
    emergencyPhone: "",
    additionalNotes: ""
  });

  const { toast } = useToast();
  const totalSteps = 6;
  const progress = (currentStep / totalSteps) * 100;

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayField = (field: keyof OnboardingData, value: string) => {
    const currentValues = formData[field] as string[];
    if (currentValues.includes(value)) {
      updateFormData(field, currentValues.filter(v => v !== value));
    } else {
      updateFormData(field, [...currentValues, value]);
    }
  };

  const nextStep = () => {
    if (validateCurrentStep()) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1: // Personal Information
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
          toast({
            title: "Missing Information",
            description: "Please fill in all required personal information fields.",
            variant: "destructive"
          });
          return false;
        }
        break;
      case 2: // Goals & Concerns
        if (formData.primaryGoals.length === 0 || !formData.urgencyLevel) {
          toast({
            title: "Missing Information", 
            description: "Please select at least one primary goal and urgency level.",
            variant: "destructive"
          });
          return false;
        }
        break;
      case 3: // Family Situation
        if (!formData.relationshipStatus || !formData.familySupport) {
          toast({
            title: "Missing Information",
            description: "Please complete the family situation questions.",
            variant: "destructive"
          });
          return false;
        }
        break;
      case 4: // Insurance & Payment
        if (!formData.employmentStatus || !formData.financialSituation) {
          toast({
            title: "Missing Information",
            description: "Please complete the insurance and payment information.",
            variant: "destructive"
          });
          return false;
        }
        break;
      case 5: // Therapist Preferences
        if (formData.sessionFormat.length === 0 || formData.availability.length === 0) {
          toast({
            title: "Missing Information",
            description: "Please select session format and availability preferences.",
            variant: "destructive"
          });
          return false;
        }
        break;
    }
    return true;
  };

  const handleComplete = () => {
    if (validateCurrentStep()) {
      onComplete(formData);
      toast({
        title: "Profile Complete!",
        description: "Your onboarding is complete. We'll now match you with therapists.",
      });
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Personal Information
              </CardTitle>
              <CardDescription>
                Let's start with some basic information about you
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>First Name *</Label>
                  <Input 
                    placeholder="Enter your first name"
                    value={formData.firstName}
                    onChange={(e) => updateFormData("firstName", e.target.value)}
                  />
                </div>
                <div>
                  <Label>Last Name *</Label>
                  <Input 
                    placeholder="Enter your last name"
                    value={formData.lastName}
                    onChange={(e) => updateFormData("lastName", e.target.value)}
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Email Address *</Label>
                  <Input 
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                  />
                </div>
                <div>
                  <Label>Phone Number *</Label>
                  <Input 
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => updateFormData("phone", e.target.value)}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label>Date of Birth</Label>
                  <Input 
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => updateFormData("dateOfBirth", e.target.value)}
                  />
                </div>
                <div>
                  <Label>Gender</Label>
                  <Select value={formData.gender} onValueChange={(value) => updateFormData("gender", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="non-binary">Non-binary</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>State</Label>
                  <Select value={formData.state} onValueChange={(value) => updateFormData("state", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CA">California</SelectItem>
                      <SelectItem value="NY">New York</SelectItem>
                      <SelectItem value="TX">Texas</SelectItem>
                      <SelectItem value="FL">Florida</SelectItem>
                      {/* Add more states as needed */}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Address</Label>
                <Input 
                  placeholder="Street address"
                  value={formData.address}
                  onChange={(e) => updateFormData("address", e.target.value)}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>City</Label>
                  <Input 
                    placeholder="Enter city"
                    value={formData.city}
                    onChange={(e) => updateFormData("city", e.target.value)}
                  />
                </div>
                <div>
                  <Label>ZIP Code</Label>
                  <Input 
                    placeholder="12345"
                    value={formData.zipCode}
                    onChange={(e) => updateFormData("zipCode", e.target.value)}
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
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5" />
                Goals & Concerns
              </CardTitle>
              <CardDescription>
                Help us understand what you'd like to work on in therapy
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-base font-medium mb-3 block">What are your primary goals for therapy? *</Label>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    "Anxiety Management", "Depression Support", "Stress Reduction", "Relationship Issues",
                    "Family Problems", "Work-Life Balance", "Trauma Recovery", "Grief & Loss",
                    "Self-Esteem", "Life Transitions", "Addiction Recovery", "Anger Management"
                  ].map((goal) => (
                    <div key={goal} className="flex items-center space-x-2">
                      <Checkbox 
                        id={goal}
                        checked={formData.primaryGoals.includes(goal)}
                        onCheckedChange={() => toggleArrayField("primaryGoals", goal)}
                      />
                      <Label htmlFor={goal} className="text-sm">{goal}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Tell us more about your specific concerns</Label>
                <Textarea 
                  placeholder="Please describe what you're experiencing and what you hope to achieve through therapy..."
                  value={formData.specificConcerns}
                  onChange={(e) => updateFormData("specificConcerns", e.target.value)}
                  className="min-h-[100px]"
                />
              </div>

              <div>
                <Label className="text-base font-medium mb-3 block">How urgent do you feel your need for support is? *</Label>
                <div className="space-y-2">
                  {[
                    { value: "low", label: "Low - I'm managing well but want to improve", color: "bg-green-100 text-green-800" },
                    { value: "moderate", label: "Moderate - I'm struggling and could use help soon", color: "bg-yellow-100 text-yellow-800" },
                    { value: "high", label: "High - I'm having difficulty coping and need help quickly", color: "bg-orange-100 text-orange-800" },
                    { value: "crisis", label: "Crisis - I need immediate support", color: "bg-red-100 text-red-800" }
                  ].map((level) => (
                    <div key={level.value} className="flex items-center space-x-3">
                      <Checkbox 
                        id={level.value}
                        checked={formData.urgencyLevel === level.value}
                        onCheckedChange={() => updateFormData("urgencyLevel", level.value)}
                      />
                      <Label htmlFor={level.value} className="flex items-center gap-2">
                        <Badge className={level.color}>{level.label}</Badge>
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="previousTherapy"
                    checked={formData.previousTherapy}
                    onCheckedChange={(checked) => updateFormData("previousTherapy", !!checked)}
                  />
                  <Label htmlFor="previousTherapy">I've been in therapy before</Label>
                </div>

                {formData.previousTherapy && (
                  <div>
                    <Label>Tell us about your previous therapy experience</Label>
                    <Textarea 
                      placeholder="What worked well? What didn't? Any specific approaches you prefer?"
                      value={formData.previousTherapyDetails}
                      onChange={(e) => updateFormData("previousTherapyDetails", e.target.value)}
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        );

      case 3:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Family Situation
              </CardTitle>
              <CardDescription>
                Understanding your family context helps us provide better support
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-base font-medium mb-3 block">Current Relationship Status *</Label>
                <Select value={formData.relationshipStatus} onValueChange={(value) => updateFormData("relationshipStatus", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your relationship status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="single">Single</SelectItem>
                    <SelectItem value="dating">Dating</SelectItem>
                    <SelectItem value="married">Married</SelectItem>
                    <SelectItem value="partnered">In a committed relationship</SelectItem>
                    <SelectItem value="separated">Separated</SelectItem>
                    <SelectItem value="divorced">Divorced</SelectItem>
                    <SelectItem value="widowed">Widowed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="hasChildren"
                    checked={formData.hasChildren}
                    onCheckedChange={(checked) => updateFormData("hasChildren", !!checked)}
                  />
                  <Label htmlFor="hasChildren">I have children</Label>
                </div>

                {formData.hasChildren && (
                  <div>
                    <Label>Children's Ages (e.g., "5, 8, 14" or "2-year-old twins")</Label>
                    <Input 
                      placeholder="Enter ages of your children"
                      value={formData.childrenAges}
                      onChange={(e) => updateFormData("childrenAges", e.target.value)}
                    />
                  </div>
                )}
              </div>

              <div>
                <Label className="text-base font-medium mb-3 block">How would you describe your family support system? *</Label>
                <Select value={formData.familySupport} onValueChange={(value) => updateFormData("familySupport", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your family support level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="very-supportive">Very supportive - They encourage my mental health journey</SelectItem>
                    <SelectItem value="somewhat-supportive">Somewhat supportive - Mixed reactions but generally understanding</SelectItem>
                    <SelectItem value="neutral">Neutral - They don't have strong opinions either way</SelectItem>
                    <SelectItem value="unsupportive">Unsupportive - They don't understand or approve of therapy</SelectItem>
                    <SelectItem value="no-family">No family support - I don't have close family relationships</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="familyTherapyInterest"
                    checked={formData.familyTherapyInterest}
                    onCheckedChange={(checked) => updateFormData("familyTherapyInterest", !!checked)}
                  />
                  <Label htmlFor="familyTherapyInterest">I'm interested in family or couples therapy</Label>
                </div>

                {formData.familyTherapyInterest && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-800">
                      Great! We offer family therapy sessions and can help coordinate with your family members when you're ready.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        );

      case 4:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Insurance & Payment
              </CardTitle>
              <CardDescription>
                Let's discuss your insurance coverage and financial situation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="hasInsurance"
                    checked={formData.hasInsurance}
                    onCheckedChange={(checked) => updateFormData("hasInsurance", !!checked)}
                  />
                  <Label htmlFor="hasInsurance">I have health insurance</Label>
                </div>

                {formData.hasInsurance ? (
                  <div className="space-y-4 p-4 bg-green-50 rounded-lg border border-green-200">
                    <div>
                      <Label>Insurance Provider</Label>
                      <Select value={formData.insuranceProvider} onValueChange={(value) => updateFormData("insuranceProvider", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your insurance provider" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="aetna">Aetna</SelectItem>
                          <SelectItem value="bcbs">Blue Cross Blue Shield</SelectItem>
                          <SelectItem value="cigna">Cigna</SelectItem>
                          <SelectItem value="humana">Humana</SelectItem>
                          <SelectItem value="kaiser">Kaiser Permanente</SelectItem>
                          <SelectItem value="united">UnitedHealth</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Member ID</Label>
                      <Input 
                        placeholder="Enter your member ID"
                        value={formData.insuranceMemberID}
                        onChange={(e) => updateFormData("insuranceMemberID", e.target.value)}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-3">
                      <Heart className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-800">No problem!</p>
                        <p className="text-sm text-blue-700 mt-1">
                          Our LTJ Support Fund provides assistance for clients without insurance. 
                          We believe everyone deserves access to mental health care.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <Label className="text-base font-medium mb-3 block">Employment Status *</Label>
                <Select value={formData.employmentStatus} onValueChange={(value) => updateFormData("employmentStatus", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your employment status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full-time">Full-time employed</SelectItem>
                    <SelectItem value="part-time">Part-time employed</SelectItem>
                    <SelectItem value="self-employed">Self-employed</SelectItem>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="unemployed">Currently unemployed</SelectItem>
                    <SelectItem value="retired">Retired</SelectItem>
                    <SelectItem value="disabled">Unable to work due to disability</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-base font-medium mb-3 block">How would you describe your current financial situation? *</Label>
                <Select value={formData.financialSituation} onValueChange={(value) => updateFormData("financialSituation", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your financial situation" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="comfortable">Comfortable - I can afford therapy without financial stress</SelectItem>
                    <SelectItem value="manageable">Manageable - I can afford therapy but need to budget for it</SelectItem>
                    <SelectItem value="tight">Tight - Therapy would be a significant financial stretch</SelectItem>
                    <SelectItem value="difficult">Difficult - I cannot afford typical therapy rates</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="needsFinancialAssistance"
                    checked={formData.needsFinancialAssistance}
                    onCheckedChange={(checked) => updateFormData("needsFinancialAssistance", !!checked)}
                  />
                  <Label htmlFor="needsFinancialAssistance">I would like to apply for financial assistance through the LTJ Support Fund</Label>
                </div>

                {formData.needsFinancialAssistance && (
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-green-800">We'll review your application</p>
                        <p className="text-sm text-green-700 mt-1">
                          Our team will assess your situation and determine appropriate support levels. 
                          This typically ranges from 50-100% coverage depending on need.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        );

      case 5:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Therapist Preferences
              </CardTitle>
              <CardDescription>
                Help us match you with the right therapist for your needs
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label>Preferred Therapist Gender</Label>
                  <Select value={formData.therapistGender} onValueChange={(value) => updateFormData("therapistGender", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any preference?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="no-preference">No preference</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="non-binary">Non-binary</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Preferred Therapist Age Range</Label>
                  <Select value={formData.therapistAge} onValueChange={(value) => updateFormData("therapistAge", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any preference?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="no-preference">No preference</SelectItem>
                      <SelectItem value="25-35">25-35 years old</SelectItem>
                      <SelectItem value="35-45">35-45 years old</SelectItem>
                      <SelectItem value="45-55">45-55 years old</SelectItem>
                      <SelectItem value="55+">55+ years old</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="text-base font-medium mb-3 block">How would you like to have your sessions? *</Label>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    { value: "video", label: "Video calls", icon: "📹" },
                    { value: "phone", label: "Phone calls", icon: "📞" },
                    { value: "in-person", label: "In-person visits", icon: "🏢" },
                    { value: "chat", label: "Text-based chat", icon: "💬" }
                  ].map((format) => (
                    <div key={format.value} className="flex items-center space-x-2">
                      <Checkbox 
                        id={format.value}
                        checked={formData.sessionFormat.includes(format.value)}
                        onCheckedChange={() => toggleArrayField("sessionFormat", format.value)}
                      />
                      <Label htmlFor={format.value} className="text-sm">
                        {format.icon} {format.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-base font-medium mb-3 block">When are you typically available? *</Label>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    "Weekday mornings", "Weekday afternoons", "Weekday evenings", 
                    "Weekend mornings", "Weekend afternoons", "Weekend evenings"
                  ].map((time) => (
                    <div key={time} className="flex items-center space-x-2">
                      <Checkbox 
                        id={time}
                        checked={formData.availability.includes(time)}
                        onCheckedChange={() => toggleArrayField("availability", time)}
                      />
                      <Label htmlFor={time} className="text-sm">{time}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-base font-medium mb-3 block">Any specific specializations you're looking for?</Label>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    "Anxiety & Depression", "Trauma & PTSD", "Relationship Counseling", "Family Therapy",
                    "LGBTQ+ Issues", "Addiction Recovery", "Eating Disorders", "Grief & Loss",
                    "Career Counseling", "Life Transitions", "Mindfulness & Meditation", "Cultural Issues"
                  ].map((spec) => (
                    <div key={spec} className="flex items-center space-x-2">
                      <Checkbox 
                        id={spec}
                        checked={formData.specializations.includes(spec)}
                        onCheckedChange={() => toggleArrayField("specializations", spec)}
                      />
                      <Label htmlFor={spec} className="text-sm">{spec}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Language Preference</Label>
                <Select value={formData.languagePreference} onValueChange={(value) => updateFormData("languagePreference", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select preferred language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="spanish">Spanish</SelectItem>
                    <SelectItem value="mandarin">Mandarin</SelectItem>
                    <SelectItem value="french">French</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        );

      case 6:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Final Details
              </CardTitle>
              <CardDescription>
                Just a few more details and you'll be all set!
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Emergency Contact Name</Label>
                  <Input 
                    placeholder="Full name"
                    value={formData.emergencyContact}
                    onChange={(e) => updateFormData("emergencyContact", e.target.value)}
                  />
                </div>
                <div>
                  <Label>Emergency Contact Phone</Label>
                  <Input 
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={formData.emergencyPhone}
                    onChange={(e) => updateFormData("emergencyPhone", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label>Additional Notes</Label>
                <Textarea 
                  placeholder="Anything else you'd like us to know? Special accommodations, concerns, or questions..."
                  value={formData.additionalNotes}
                  onChange={(e) => updateFormData("additionalNotes", e.target.value)}
                  className="min-h-[100px]"
                />
              </div>

              {/* Summary */}
              <div className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg border">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Heart className="h-4 w-4" />
                  Profile Summary
                </h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p><span className="font-medium">Goals:</span> {formData.primaryGoals.slice(0, 2).join(", ")}{formData.primaryGoals.length > 2 ? "..." : ""}</p>
                    <p><span className="font-medium">Session format:</span> {formData.sessionFormat.join(", ")}</p>
                    <p><span className="font-medium">Insurance:</span> {formData.hasInsurance ? formData.insuranceProvider : "LTJ Support Fund"}</p>
                  </div>
                  <div>
                    <p><span className="font-medium">Urgency:</span> {formData.urgencyLevel}</p>
                    <p><span className="font-medium">Availability:</span> {formData.availability.slice(0, 2).join(", ")}</p>
                    <p><span className="font-medium">Specializations:</span> {formData.specializations.slice(0, 2).join(", ") || "None specified"}</p>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <Button onClick={handleComplete} size="lg" className="bg-primary hover:bg-primary/90">
                  <CheckCircle className="mr-2 h-5 w-5" />
                  Complete Profile & Find Therapists
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  const stepTitles = [
    "Personal Info",
    "Goals & Concerns", 
    "Family Situation",
    "Insurance & Payment",
    "Therapist Preferences",
    "Final Details"
  ];

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-primary">Outlet</h1>
          </div>
          <h2 className="text-3xl font-bold mb-2">Welcome! Let's get you started</h2>
          <p className="text-muted-foreground">
            This will help us match you with the perfect therapist for your needs
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Step {currentStep} of {totalSteps}</span>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between mt-2">
            {stepTitles.map((title, index) => (
              <span 
                key={title} 
                className={`text-xs ${index + 1 <= currentStep ? 'text-primary font-medium' : 'text-muted-foreground'}`}
              >
                {title}
              </span>
            ))}
          </div>
        </div>

        {/* Form */}
        {renderStep()}

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button 
            variant="outline" 
            onClick={currentStep === 1 ? onBack : prevStep}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            {currentStep === 1 ? "Back to Home" : "Previous"}
          </Button>

          {currentStep < totalSteps && (
            <Button onClick={nextStep} className="flex items-center gap-2">
              Next
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}