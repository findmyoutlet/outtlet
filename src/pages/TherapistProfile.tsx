import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User, Upload, Shield, Award, Save, MapPin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface TherapistProfileProps {
  user: any;
}

export function TherapistProfile({ user }: TherapistProfileProps) {
  const [profile, setProfile] = useState<any>(null);
  const [therapistDetails, setTherapistDetails] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    bio: '',
    license_number: '',
    license_state: '',
    specialties: [] as string[],
    education: [] as string[],
    experience_years: 0,
    hourly_rate: '',
    availability_timezone: 'UTC'
  });

  const specialtyOptions = [
    'Anxiety Disorders',
    'Depression',
    'Trauma & PTSD',
    'Relationship Issues',
    'Family Therapy',
    'Couples Therapy',
    'Child & Adolescent Therapy',
    'Addiction & Recovery',
    'Eating Disorders',
    'ADHD',
    'Autism Spectrum',
    'Grief & Loss',
    'Life Transitions',
    'Stress Management',
    'Sleep Disorders',
    'Bipolar Disorder',
    'OCD',
    'Phobias',
    'Career Counseling',
    'LGBTQ+ Issues'
  ];

  const educationLevels = [
    'Bachelor\'s in Psychology',
    'Master\'s in Clinical Psychology',
    'Master\'s in Counseling Psychology',
    'Master\'s in Marriage and Family Therapy',
    'Master\'s in Social Work (MSW)',
    'Doctorate in Psychology (PsyD)',
    'Ph.D. in Clinical Psychology',
    'Ph.D. in Counseling Psychology',
    'Licensed Clinical Social Worker (LCSW)',
    'Licensed Professional Counselor (LPC)',
    'Licensed Marriage and Family Therapist (LMFT)'
  ];

  const usStates = [
    'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
    'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
    'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
    'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
    'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
  ];

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data: profileData } = await supabase
          .from('profiles')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (profileData) {
          setProfile(profileData);
          
          const { data: therapistDetailsData } = await supabase
            .from('therapist_details')
            .select('*')
            .eq('profile_id', profileData.id)
            .maybeSingle();

          setTherapistDetails(therapistDetailsData);
          
          setFormData({
            first_name: profileData.first_name || '',
            last_name: profileData.last_name || '',
            email: profileData.email || '',
            phone: profileData.phone || '',
            bio: profileData.bio || '',
            license_number: therapistDetailsData?.license_number || '',
            license_state: therapistDetailsData?.license_state || '',
            specialties: therapistDetailsData?.specialties || [],
            education: therapistDetailsData?.education || [],
            experience_years: therapistDetailsData?.experience_years || 0,
            hourly_rate: therapistDetailsData?.hourly_rate?.toString() || '',
            availability_timezone: therapistDetailsData?.availability_timezone || 'UTC'
          });
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
        toast({
          title: "Error",
          description: "Failed to load profile",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [user.id, toast]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayToggle = (array: string, item: string) => {
    setFormData(prev => ({
      ...prev,
      [array]: (prev[array as keyof typeof prev] as string[]).includes(item)
        ? (prev[array as keyof typeof prev] as string[]).filter((i: string) => i !== item)
        : [...(prev[array as keyof typeof prev] as string[]), item]
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Update profile
      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          first_name: formData.first_name,
          last_name: formData.last_name,
          phone: formData.phone,
          bio: formData.bio
        })
        .eq('user_id', user.id);

      if (profileError) throw profileError;

      // Update or insert therapist details
      if (therapistDetails) {
        const { error: detailsError } = await supabase
          .from('therapist_details')
          .update({
            license_number: formData.license_number,
            license_state: formData.license_state,
            specialties: formData.specialties,
            education: formData.education,
            experience_years: formData.experience_years,
            hourly_rate: formData.hourly_rate ? parseFloat(formData.hourly_rate) : null,
            availability_timezone: formData.availability_timezone
          })
          .eq('id', therapistDetails.id);

        if (detailsError) throw detailsError;
      } else if (profile) {
        const { error: insertError } = await supabase
          .from('therapist_details')
          .insert({
            profile_id: profile.id,
            license_number: formData.license_number,
            license_state: formData.license_state,
            specialties: formData.specialties,
            education: formData.education,
            experience_years: formData.experience_years,
            hourly_rate: formData.hourly_rate ? parseFloat(formData.hourly_rate) : null,
            availability_timezone: formData.availability_timezone
          });

        if (insertError) throw insertError;
      }

      toast({
        title: "Success",
        description: "Profile updated successfully",
      });
    } catch (error) {
      console.error('Error saving profile:', error);
      toast({
        title: "Error",
        description: "Failed to update profile",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const getVerificationStatus = () => {
    const status = therapistDetails?.verification_status || 'pending';
    const colors = {
      verified: 'bg-green-100 text-green-800 border-green-200',
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      rejected: 'bg-red-100 text-red-800 border-red-200'
    };
    return { status, color: colors[status as keyof typeof colors] };
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const verificationInfo = getVerificationStatus();

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Therapist Profile</h1>
        <p className="text-muted-foreground">Manage your professional profile and credentials</p>
      </div>

      {/* Verification Status */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5" />
              <div>
                <p className="font-medium">Verification Status</p>
                <p className="text-sm text-muted-foreground">
                  Your professional credentials verification status
                </p>
              </div>
            </div>
            <Badge className={verificationInfo.color}>
              {verificationInfo.status === 'verified' && '✓ Verified'}
              {verificationInfo.status === 'pending' && '⏳ Pending Review'}
              {verificationInfo.status === 'rejected' && '✗ Needs Attention'}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="personal" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="personal">Personal Info</TabsTrigger>
          <TabsTrigger value="professional">Professional Details</TabsTrigger>
          <TabsTrigger value="practice">Practice Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Picture</CardTitle>
              <CardDescription>Update your professional photo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={profile?.avatar_url} />
                  <AvatarFallback className="text-lg">
                    {formData.first_name?.[0]}{formData.last_name?.[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Change Photo
                  </Button>
                  <p className="text-xs text-muted-foreground mt-1">
                    Recommended: Professional headshot, 400x400px minimum
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Your basic profile information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="first_name">First Name</Label>
                  <Input
                    id="first_name"
                    value={formData.first_name}
                    onChange={(e) => handleInputChange('first_name', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last_name">Last Name</Label>
                  <Input
                    id="last_name"
                    value={formData.last_name}
                    onChange={(e) => handleInputChange('last_name', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  disabled
                  className="bg-muted"
                />
                <p className="text-xs text-muted-foreground">Email cannot be changed from this page</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Professional Bio</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell potential clients about your approach, experience, and what makes your practice unique..."
                  value={formData.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  className="min-h-24"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="professional" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>License & Credentials</CardTitle>
              <CardDescription>Your professional licensing information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="license_number">License Number</Label>
                  <Input
                    id="license_number"
                    value={formData.license_number}
                    onChange={(e) => handleInputChange('license_number', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="license_state">License State</Label>
                  <Select 
                    value={formData.license_state} 
                    onValueChange={(value) => handleInputChange('license_state', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {usStates.map((state) => (
                        <SelectItem key={state} value={state}>{state}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Experience Years</Label>
                <Input
                  type="number"
                  min="0"
                  max="50"
                  value={formData.experience_years}
                  onChange={(e) => handleInputChange('experience_years', parseInt(e.target.value) || 0)}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Education & Training</CardTitle>
              <CardDescription>Select your educational background and certifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {educationLevels.map((education) => (
                  <div key={education} className="flex items-center space-x-2">
                    <Checkbox
                      id={education}
                      checked={formData.education.includes(education)}
                      onCheckedChange={() => handleArrayToggle('education', education)}
                    />
                    <Label htmlFor={education} className="text-sm">{education}</Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Specialties</CardTitle>
              <CardDescription>Areas of expertise and treatment specializations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {specialtyOptions.map((specialty) => (
                  <div key={specialty} className="flex items-center space-x-2">
                    <Checkbox
                      id={specialty}
                      checked={formData.specialties.includes(specialty)}
                      onCheckedChange={() => handleArrayToggle('specialties', specialty)}
                    />
                    <Label htmlFor={specialty} className="text-sm">{specialty}</Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="practice" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Practice Information</CardTitle>
              <CardDescription>Configure your practice settings and rates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hourly_rate">Hourly Rate ($)</Label>
                  <Input
                    id="hourly_rate"
                    type="number"
                    placeholder="150.00"
                    value={formData.hourly_rate}
                    onChange={(e) => handleInputChange('hourly_rate', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select 
                    value={formData.availability_timezone} 
                    onValueChange={(value) => handleInputChange('availability_timezone', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC">UTC</SelectItem>
                      <SelectItem value="America/New_York">Eastern Time</SelectItem>
                      <SelectItem value="America/Chicago">Central Time</SelectItem>
                      <SelectItem value="America/Denver">Mountain Time</SelectItem>
                      <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex gap-2 text-blue-800">
                  <Award className="h-4 w-4 mt-0.5" />
                  <div className="text-sm">
                    <strong>Professional Tips:</strong> A complete and detailed profile helps you attract the right clients. 
                    Include your therapeutic approach, what makes your practice unique, and the types of clients you work best with.
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end mt-6">
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </>
          )}
        </Button>
      </div>
    </div>
  );
}