import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Camera, 
  Edit, 
  Save, 
  X, 
  Heart,
  Calendar,
  Star,
  Settings,
  Shield,
  Eye,
  EyeOff
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface UserProfileProps {
  user: any;
  userType: 'consumer' | 'business';
}

interface ConsumerProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar: string;
  bio: string;
  interests: string[];
  wellnessGoals: string[];
  location: string;
  dateOfBirth: string;
  isPrivate: boolean;
  joinedDate: string;
}

interface BusinessProfile {
  id: string;
  businessName: string;
  email: string;
  phone: string;
  avatar: string;
  description: string;
  locations: string[];
  services: string[];
  pricing: {
    min: number;
    max: number;
  };
  rating: number;
  reviews: number;
  isVerified: boolean;
  joinedDate: string;
}

export default function UserProfile({ user, userType }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [showPrivateInfo, setShowPrivateInfo] = useState(false);
  const { toast } = useToast();

  // Mock profile data - in real app, this would come from database
  const [consumerProfile, setConsumerProfile] = useState<ConsumerProfile>({
    id: user?.id || '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@email.com',
    phone: '(555) 123-4567',
    avatar: '/placeholder.svg',
    bio: 'Passionate about wellness and finding new ways to manage stress through activities and community.',
    interests: ['Yoga', 'Art Therapy', 'Nature Walks', 'Meditation'],
    wellnessGoals: ['Reduce stress', 'Improve sleep', 'Build community connections'],
    location: 'San Francisco, CA',
    dateOfBirth: '1990-05-15',
    isPrivate: true,
    joinedDate: '2024-01-15'
  });

  const [businessProfile, setBusinessProfile] = useState<BusinessProfile>({
    id: user?.id || '1',
    businessName: 'Zen Wellness Studio',
    email: 'info@zenwellness.com',
    phone: '(555) 987-6543',
    avatar: '/placeholder.svg',
    description: 'A holistic wellness center offering yoga, meditation, and art therapy classes for stress relief and mental wellness.',
    locations: ['Downtown Studio', 'Arts District Location'],
    services: ['Yoga Classes', 'Meditation Sessions', 'Art Therapy', 'Wellness Workshops'],
    pricing: { min: 25, max: 85 },
    rating: 4.8,
    reviews: 124,
    isVerified: true,
    joinedDate: '2023-11-20'
  });

  const [editForm, setEditForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    bio: '',
    location: '',
    interests: [] as string[],
    wellnessGoals: [] as string[]
  });

  useEffect(() => {
    if (userType === 'consumer') {
      setEditForm({
        firstName: consumerProfile.firstName,
        lastName: consumerProfile.lastName,
        email: consumerProfile.email,
        phone: consumerProfile.phone,
        bio: consumerProfile.bio,
        location: consumerProfile.location,
        interests: consumerProfile.interests,
        wellnessGoals: consumerProfile.wellnessGoals
      });
    } else {
      setEditForm({
        firstName: businessProfile.businessName,
        lastName: '',
        email: businessProfile.email,
        phone: businessProfile.phone,
        bio: businessProfile.description,
        location: businessProfile.locations.join(', '),
        interests: businessProfile.services,
        wellnessGoals: []
      });
    }
  }, [userType, consumerProfile, businessProfile]);

  const handleSave = () => {
    if (userType === 'consumer') {
      setConsumerProfile(prev => ({
        ...prev,
        firstName: editForm.firstName,
        lastName: editForm.lastName,
        email: editForm.email,
        phone: editForm.phone,
        bio: editForm.bio,
        location: editForm.location,
        interests: editForm.interests,
        wellnessGoals: editForm.wellnessGoals
      }));
    } else {
      setBusinessProfile(prev => ({
        ...prev,
        businessName: editForm.firstName,
        email: editForm.email,
        phone: editForm.phone,
        description: editForm.bio,
        locations: editForm.location.split(',').map(l => l.trim()),
        services: editForm.interests
      }));
    }
    
    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your profile has been successfully updated.",
    });
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form to original values
    if (userType === 'consumer') {
      setEditForm({
        firstName: consumerProfile.firstName,
        lastName: consumerProfile.lastName,
        email: consumerProfile.email,
        phone: consumerProfile.phone,
        bio: consumerProfile.bio,
        location: consumerProfile.location,
        interests: consumerProfile.interests,
        wellnessGoals: consumerProfile.wellnessGoals
      });
    }
  };

  const addInterest = (interest: string) => {
    if (interest && !editForm.interests.includes(interest)) {
      setEditForm(prev => ({
        ...prev,
        interests: [...prev.interests, interest]
      }));
    }
  };

  const removeInterest = (interest: string) => {
    setEditForm(prev => ({
      ...prev,
      interests: prev.interests.filter(i => i !== interest)
    }));
  };

  const addGoal = (goal: string) => {
    if (goal && !editForm.wellnessGoals.includes(goal)) {
      setEditForm(prev => ({
        ...prev,
        wellnessGoals: [...prev.wellnessGoals, goal]
      }));
    }
  };

  const removeGoal = (goal: string) => {
    setEditForm(prev => ({
      ...prev,
      wellnessGoals: prev.wellnessGoals.filter(g => g !== goal)
    }));
  };

  const currentProfile = userType === 'consumer' ? consumerProfile : businessProfile;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={currentProfile.avatar} />
                <AvatarFallback className="text-2xl">
                  {userType === 'consumer' 
                    ? `${currentProfile.firstName[0]}${currentProfile.lastName[0]}`
                    : currentProfile.businessName.split(' ').map(n => n[0]).join('')
                  }
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">
                  {userType === 'consumer' 
                    ? `${currentProfile.firstName} ${currentProfile.lastName}`
                    : currentProfile.businessName
                  }
                </h1>
                <p className="text-muted-foreground">
                  {userType === 'consumer' ? 'Wellness Seeker' : 'Activity Provider'}
                </p>
                {userType === 'business' && (
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {currentProfile.rating} ⭐ ({currentProfile.reviews} reviews)
                    </Badge>
                    {currentProfile.isVerified && (
                      <Badge className="text-xs bg-green-100 text-green-800">
                        Verified
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {userType === 'consumer' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowPrivateInfo(!showPrivateInfo)}
                >
                  {showPrivateInfo ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  {showPrivateInfo ? 'Hide' : 'Show'} Private Info
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? <X className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>
                  {userType === 'consumer' 
                    ? 'Your profile is private and can only be viewed by admins. Your name and photo will be displayed for bookings.'
                    : 'Your business information will be visible to users searching for activities.'
                  }
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {isEditing ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">
                          {userType === 'consumer' ? 'First Name' : 'Business Name'}
                        </Label>
                        <Input
                          id="firstName"
                          value={editForm.firstName}
                          onChange={(e) => setEditForm(prev => ({ ...prev, firstName: e.target.value }))}
                        />
                      </div>
                      {userType === 'consumer' && (
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            value={editForm.lastName}
                            onChange={(e) => setEditForm(prev => ({ ...prev, lastName: e.target.value }))}
                          />
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={editForm.phone}
                        onChange={(e) => setEditForm(prev => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={editForm.location}
                        onChange={(e) => setEditForm(prev => ({ ...prev, location: e.target.value }))}
                        placeholder={userType === 'consumer' ? 'City, State' : 'Business locations (comma separated)'}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">
                        {userType === 'consumer' ? 'Bio' : 'Business Description'}
                      </Label>
                      <Textarea
                        id="bio"
                        value={editForm.bio}
                        onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                        rows={4}
                      />
                    </div>

                    {/* Interests/Services */}
                    <div className="space-y-2">
                      <Label>
                        {userType === 'consumer' ? 'Interests' : 'Services Offered'}
                      </Label>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {editForm.interests.map((interest) => (
                          <Badge key={interest} variant="secondary" className="flex items-center gap-1">
                            {interest}
                            <button
                              onClick={() => removeInterest(interest)}
                              className="ml-1 hover:text-destructive"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                      <Input
                        placeholder="Add interest/service and press Enter"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addInterest(e.currentTarget.value);
                            e.currentTarget.value = '';
                          }
                        }}
                      />
                    </div>

                    {/* Wellness Goals (Consumer only) */}
                    {userType === 'consumer' && (
                      <div className="space-y-2">
                        <Label>Wellness Goals</Label>
                        <div className="flex flex-wrap gap-2 mb-2">
                          {editForm.wellnessGoals.map((goal) => (
                            <Badge key={goal} variant="outline" className="flex items-center gap-1">
                              {goal}
                              <button
                                onClick={() => removeGoal(goal)}
                                className="ml-1 hover:text-destructive"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </Badge>
                          ))}
                        </div>
                        <Input
                          placeholder="Add wellness goal and press Enter"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              addGoal(e.currentTarget.value);
                              e.currentTarget.value = '';
                            }
                          }}
                        />
                      </div>
                    )}

                    <div className="flex space-x-2">
                      <Button onClick={handleSave}>
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button variant="outline" onClick={handleCancel}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm text-muted-foreground">
                          {userType === 'consumer' ? 'Name' : 'Business Name'}
                        </Label>
                        <p className="font-medium">
                          {userType === 'consumer' 
                            ? `${currentProfile.firstName} ${currentProfile.lastName}`
                            : currentProfile.businessName
                          }
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm text-muted-foreground">Email</Label>
                        <p className="font-medium">{currentProfile.email}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm text-muted-foreground">Phone</Label>
                        <p className="font-medium">{currentProfile.phone}</p>
                      </div>
                      <div>
                        <Label className="text-sm text-muted-foreground">Location</Label>
                        <p className="font-medium">
                          {userType === 'consumer' 
                            ? currentProfile.location
                            : currentProfile.locations.join(', ')
                          }
                        </p>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm text-muted-foreground">
                        {userType === 'consumer' ? 'Bio' : 'Description'}
                      </Label>
                      <p className="font-medium">{currentProfile.bio}</p>
                    </div>

                    <div>
                      <Label className="text-sm text-muted-foreground">
                        {userType === 'consumer' ? 'Interests' : 'Services'}
                      </Label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {(userType === 'consumer' ? currentProfile.interests : currentProfile.services).map((item) => (
                          <Badge key={item} variant="secondary">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {userType === 'consumer' && (
                      <div>
                        <Label className="text-sm text-muted-foreground">Wellness Goals</Label>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {currentProfile.wellnessGoals.map((goal) => (
                            <Badge key={goal} variant="outline">
                              {goal}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {showPrivateInfo && userType === 'consumer' && (
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Private Information (Admin Only)</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <Label className="text-muted-foreground">Date of Birth</Label>
                            <p>{new Date(currentProfile.dateOfBirth).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <Label className="text-muted-foreground">Member Since</Label>
                            <p>{new Date(currentProfile.joinedDate).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>
                  {userType === 'consumer' ? 'My Activity History' : 'Business Analytics'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="h-12 w-12 mx-auto mb-4" />
                  <p>
                    {userType === 'consumer' 
                      ? 'Your activity history will appear here'
                      : 'Your business analytics will appear here'
                    }
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Settings className="h-12 w-12 mx-auto mb-4" />
                  <p>Account settings and preferences will appear here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}



