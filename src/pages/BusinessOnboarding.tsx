import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  MapPin, 
  DollarSign, 
  Clock, 
  Users, 
  Star,
  CheckCircle2,
  ArrowRight,
  Upload,
  Phone,
  Mail,
  Globe
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

interface BusinessOnboardingProps {
  user: any;
}

export default function BusinessOnboarding({ user }: BusinessOnboardingProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    businessName: '',
    businessType: '',
    description: '',
    email: '',
    phone: '',
    website: '',
    locations: [''],
    services: [''],
    pricing: {
      min: 0,
      max: 100
    },
    availability: {
      monday: { open: '09:00', close: '17:00', available: true },
      tuesday: { open: '09:00', close: '17:00', available: true },
      wednesday: { open: '09:00', close: '17:00', available: true },
      thursday: { open: '09:00', close: '17:00', available: true },
      friday: { open: '09:00', close: '17:00', available: true },
      saturday: { open: '10:00', close: '16:00', available: false },
      sunday: { open: '10:00', close: '16:00', available: false }
    },
    certifications: [],
    insurance: false,
    backgroundCheck: false,
    termsAccepted: false
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  const businessTypes = [
    'Yoga Studio',
    'Art Therapy Center',
    'Meditation Center',
    'Fitness Studio',
    'Counseling Center',
    'Wellness Spa',
    'Community Center',
    'Online Platform',
    'Other'
  ];

  const serviceCategories = [
    'Stress Relief',
    'Depression Support',
    'Physical Wellness',
    'Creative Expression',
    'Community Building',
    'Mental Health Support',
    'Life Coaching',
    'Nutrition Counseling'
  ];

  const steps = [
    { number: 1, title: 'Business Info', description: 'Basic business information' },
    { number: 2, title: 'Services', description: 'What you offer' },
    { number: 3, title: 'Availability', description: 'When you\'re available' },
    { number: 4, title: 'Verification', description: 'Credentials & compliance' },
    { number: 5, title: 'Review', description: 'Final review' }
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNestedInputChange = (parent: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent as keyof typeof prev],
        [field]: value
      }
    }));
  };

  const addLocation = () => {
    setFormData(prev => ({
      ...prev,
      locations: [...prev.locations, '']
    }));
  };

  const removeLocation = (index: number) => {
    setFormData(prev => ({
      ...prev,
      locations: prev.locations.filter((_, i) => i !== index)
    }));
  };

  const updateLocation = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      locations: prev.locations.map((loc, i) => i === index ? value : loc)
    }));
  };

  const addService = () => {
    setFormData(prev => ({
      ...prev,
      services: [...prev.services, '']
    }));
  };

  const removeService = (index: number) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index)
    }));
  };

  const updateService = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.map((service, i) => i === index ? value : service)
    }));
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    toast({
      title: "Application Submitted! 🎉",
      description: "Your business profile has been submitted for review. We'll get back to you within 2-3 business days.",
    });
    
    // In a real app, this would submit to the backend
    setTimeout(() => {
      navigate('/discover');
    }, 2000);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="businessName">Business Name *</Label>
              <Input
                id="businessName"
                value={formData.businessName}
                onChange={(e) => handleInputChange('businessName', e.target.value)}
                placeholder="Enter your business name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="businessType">Business Type *</Label>
              <Select value={formData.businessType} onValueChange={(value) => handleInputChange('businessType', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select business type" />
                </SelectTrigger>
                <SelectContent>
                  {businessTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Business Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe your business and what makes it special"
                rows={4}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="business@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="website">Website (Optional)</Label>
              <Input
                id="website"
                value={formData.website}
                onChange={(e) => handleInputChange('website', e.target.value)}
                placeholder="https://yourwebsite.com"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Service Locations</Label>
                <Button type="button" variant="outline" size="sm" onClick={addLocation}>
                  <MapPin className="h-4 w-4 mr-2" />
                  Add Location
                </Button>
              </div>
              {formData.locations.map((location, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    value={location}
                    onChange={(e) => updateLocation(index, e.target.value)}
                    placeholder="Enter location address"
                  />
                  {formData.locations.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeLocation(index)}
                    >
                      Remove
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Services Offered</Label>
                <Button type="button" variant="outline" size="sm" onClick={addService}>
                  <Users className="h-4 w-4 mr-2" />
                  Add Service
                </Button>
              </div>
              {formData.services.map((service, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    value={service}
                    onChange={(e) => updateService(index, e.target.value)}
                    placeholder="Enter service name"
                  />
                  {formData.services.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeService(index)}
                    >
                      Remove
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <Label>Pricing Range</Label>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="minPrice">Minimum Price ($)</Label>
                  <Input
                    id="minPrice"
                    type="number"
                    value={formData.pricing.min}
                    onChange={(e) => handleNestedInputChange('pricing', 'min', parseInt(e.target.value) || 0)}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxPrice">Maximum Price ($)</Label>
                  <Input
                    id="maxPrice"
                    type="number"
                    value={formData.pricing.max}
                    onChange={(e) => handleNestedInputChange('pricing', 'max', parseInt(e.target.value) || 100)}
                    placeholder="100"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Weekly Availability</h3>
              <div className="space-y-4">
                {Object.entries(formData.availability).map(([day, schedule]) => (
                  <div key={day} className="flex items-center space-x-4 p-4 border rounded-lg">
                    <div className="w-20">
                      <Checkbox
                        checked={schedule.available}
                        onCheckedChange={(checked) => 
                          handleNestedInputChange('availability', day, { ...schedule, available: checked })
                        }
                      />
                      <Label className="ml-2 capitalize">{day}</Label>
                    </div>
                    {schedule.available && (
                      <div className="flex items-center space-x-2">
                        <Input
                          type="time"
                          value={schedule.open}
                          onChange={(e) => 
                            handleNestedInputChange('availability', day, { ...schedule, open: e.target.value })
                          }
                        />
                        <span>to</span>
                        <Input
                          type="time"
                          value={schedule.close}
                          onChange={(e) => 
                            handleNestedInputChange('availability', day, { ...schedule, close: e.target.value })
                          }
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Professional Credentials</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={formData.insurance}
                    onCheckedChange={(checked) => handleInputChange('insurance', checked)}
                  />
                  <Label>I have professional liability insurance</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={formData.backgroundCheck}
                    onCheckedChange={(checked) => handleInputChange('backgroundCheck', checked)}
                  />
                  <Label>I have completed a background check</Label>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Label>Certifications & Licenses</Label>
              <Textarea
                placeholder="List any relevant certifications, licenses, or qualifications"
                rows={4}
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={formData.termsAccepted}
                  onCheckedChange={(checked) => handleInputChange('termsAccepted', checked)}
                />
                <Label>
                  I agree to the <a href="#" className="text-primary underline">Terms of Service</a> and <a href="#" className="text-primary underline">Privacy Policy</a>
                </Label>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Review Your Application</h3>
              <p className="text-muted-foreground">Please review your information before submitting</p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building2 className="h-5 w-5 mr-2" />
                  Business Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p><strong>Name:</strong> {formData.businessName}</p>
                <p><strong>Type:</strong> {formData.businessType}</p>
                <p><strong>Email:</strong> {formData.email}</p>
                <p><strong>Phone:</strong> {formData.phone}</p>
                <p><strong>Description:</strong> {formData.description}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Services & Pricing
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p><strong>Locations:</strong> {formData.locations.join(', ')}</p>
                <p><strong>Services:</strong> {formData.services.join(', ')}</p>
                <p><strong>Pricing:</strong> ${formData.pricing.min} - ${formData.pricing.max}</p>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Join as a Provider</h1>
            <p className="text-muted-foreground">Share your wellness services with our community</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.number 
                    ? 'bg-primary border-primary text-primary-foreground' 
                    : 'border-muted text-muted-foreground'
                }`}>
                  {currentStep > step.number ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <span className="font-semibold">{step.number}</span>
                  )}
                </div>
                <div className="ml-3 hidden sm:block">
                  <p className="font-medium">{step.title}</p>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${
                    currentStep > step.number ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Step {currentStep}: {steps[currentStep - 1].title}</CardTitle>
            <CardDescription>{steps[currentStep - 1].description}</CardDescription>
          </CardHeader>
          <CardContent>
            {renderStepContent()}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between max-w-2xl mx-auto mt-6">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            Previous
          </Button>
          <Button onClick={handleNext}>
            {currentStep === 5 ? 'Submit Application' : 'Next'}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}



