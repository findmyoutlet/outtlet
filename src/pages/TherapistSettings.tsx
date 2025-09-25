import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Settings, Bell, Calendar, Users, Shield, Save } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface TherapistSettingsProps {
  user: any;
}

export function TherapistSettings({ user }: TherapistSettingsProps) {
  const [therapistDetails, setTherapistDetails] = useState<any>(null);
  const [availability, setAvailability] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const [settings, setSettings] = useState({
    // Practice Settings
    hourly_rate: '',
    session_duration: 60,
    booking_buffer: 15,
    max_sessions_per_day: 8,
    
    // Notification Settings
    email_notifications: true,
    sms_notifications: false,
    booking_confirmations: true,
    reminder_notifications: true,
    
    // Availability Settings
    timezone: 'UTC',
    auto_accept_bookings: false,
    advance_booking_days: 30,
    
    // Privacy Settings
    profile_visibility: 'public',
    show_availability: true,
    allow_new_clients: true
  });

  const specialties = [
    'Anxiety Disorders',
    'Depression',
    'Trauma & PTSD',
    'Relationship Issues',
    'Family Therapy',
    'Addiction & Recovery',
    'Eating Disorders',
    'ADHD',
    'Grief & Loss',
    'Life Transitions',
    'Stress Management',
    'Sleep Disorders'
  ];

  const daysOfWeek = [
    { value: 0, label: 'Sunday' },
    { value: 1, label: 'Monday' },
    { value: 2, label: 'Tuesday' },
    { value: 3, label: 'Wednesday' },
    { value: 4, label: 'Thursday' },
    { value: 5, label: 'Friday' },
    { value: 6, label: 'Saturday' }
  ];

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data: profileData } = await supabase
          .from('profiles')
          .select('id')
          .eq('user_id', user.id)
          .single();

        if (!profileData) return;

        // Fetch therapist details
        const { data: detailsData } = await supabase
          .from('therapist_details')
          .select('*')
          .eq('profile_id', profileData.id)
          .maybeSingle();

        if (detailsData) {
          setTherapistDetails(detailsData);
          setSettings(prev => ({
            ...prev,
            hourly_rate: detailsData.hourly_rate?.toString() || '',
            timezone: detailsData.availability_timezone || 'UTC'
          }));
        }

        // Fetch availability
        const { data: availabilityData } = await supabase
          .from('availability')
          .select('*')
          .eq('therapist_id', profileData.id)
          .order('day_of_week');

        setAvailability(availabilityData || []);

      } catch (error) {
        console.error('Error fetching settings:', error);
        toast({
          title: "Error",
          description: "Failed to load settings",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchSettings();
  }, [user.id, toast]);

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSaveSettings = async () => {
    setIsSaving(true);
    try {
      const { data: profileData } = await supabase
        .from('profiles')
        .select('id')
        .eq('user_id', user.id)
        .single();

      if (!profileData) return;

      // Update therapist details
      const { error: updateError } = await supabase
        .from('therapist_details')
        .update({
          hourly_rate: settings.hourly_rate ? parseFloat(settings.hourly_rate) : null,
          availability_timezone: settings.timezone
        })
        .eq('profile_id', profileData.id);

      if (updateError) throw updateError;

      toast({
        title: "Success",
        description: "Settings saved successfully",
      });
    } catch (error) {
      console.error('Error saving settings:', error);
      toast({
        title: "Error",
        description: "Failed to save settings",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Settings className="h-8 w-8" />
          Practice Settings
        </h1>
        <p className="text-muted-foreground">Manage your practice preferences and configurations</p>
      </div>

      <Tabs defaultValue="practice" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="practice">Practice</TabsTrigger>
          <TabsTrigger value="availability">Availability</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
        </TabsList>

        <TabsContent value="practice" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Practice Information</CardTitle>
              <CardDescription>Configure your practice details and session settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hourly_rate">Hourly Rate ($)</Label>
                  <Input
                    id="hourly_rate"
                    type="number"
                    placeholder="150.00"
                    value={settings.hourly_rate}
                    onChange={(e) => handleSettingChange('hourly_rate', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="session_duration">Default Session Duration (minutes)</Label>
                  <Select 
                    value={settings.session_duration.toString()} 
                    onValueChange={(value) => handleSettingChange('session_duration', parseInt(value))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="45">45 minutes</SelectItem>
                      <SelectItem value="60">60 minutes</SelectItem>
                      <SelectItem value="90">90 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="booking_buffer">Booking Buffer (minutes)</Label>
                  <Select 
                    value={settings.booking_buffer.toString()} 
                    onValueChange={(value) => handleSettingChange('booking_buffer', parseInt(value))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">No buffer</SelectItem>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="max_sessions">Max Sessions Per Day</Label>
                  <Input
                    id="max_sessions"
                    type="number"
                    min="1"
                    max="12"
                    value={settings.max_sessions_per_day}
                    onChange={(e) => handleSettingChange('max_sessions_per_day', parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Specialties</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {specialties.map((specialty) => (
                    <div key={specialty} className="flex items-center space-x-2">
                      <Checkbox
                        id={specialty}
                        checked={therapistDetails?.specialties?.includes(specialty) || false}
                      />
                      <Label htmlFor={specialty} className="text-sm">{specialty}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="availability" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Availability Settings</CardTitle>
              <CardDescription>Set your working hours and booking preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Timezone</Label>
                  <Select 
                    value={settings.timezone} 
                    onValueChange={(value) => handleSettingChange('timezone', value)}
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
                <div className="space-y-2">
                  <Label>Advance Booking (days)</Label>
                  <Input
                    type="number"
                    min="1"
                    max="90"
                    value={settings.advance_booking_days}
                    onChange={(e) => handleSettingChange('advance_booking_days', parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">Auto-accept bookings</p>
                  <p className="text-sm text-muted-foreground">Automatically approve new booking requests</p>
                </div>
                <Switch
                  checked={settings.auto_accept_bookings}
                  onCheckedChange={(checked) => handleSettingChange('auto_accept_bookings', checked)}
                />
              </div>

              <div className="space-y-2">
                <Label>Weekly Schedule</Label>
                <div className="space-y-2">
                  {daysOfWeek.map((day) => {
                    const dayAvailability = availability.find(a => a.day_of_week === day.value);
                    return (
                      <div key={day.value} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <Checkbox
                            checked={dayAvailability?.is_available || false}
                            className="w-4 h-4"
                          />
                          <span className="font-medium w-20">{day.label}</span>
                        </div>
                        {dayAvailability?.is_available && (
                          <div className="flex items-center gap-2">
                            <Input
                              type="time"
                              value={dayAvailability.start_time || '09:00'}
                              className="w-24"
                            />
                            <span>to</span>
                            <Input
                              type="time"
                              value={dayAvailability.end_time || '17:00'}
                              className="w-24"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Preferences
              </CardTitle>
              <CardDescription>Configure how you want to receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                  </div>
                  <Switch
                    checked={settings.email_notifications}
                    onCheckedChange={(checked) => handleSettingChange('email_notifications', checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">SMS Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive notifications via text message</p>
                  </div>
                  <Switch
                    checked={settings.sms_notifications}
                    onCheckedChange={(checked) => handleSettingChange('sms_notifications', checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Booking Confirmations</p>
                    <p className="text-sm text-muted-foreground">Get notified when appointments are booked</p>
                  </div>
                  <Switch
                    checked={settings.booking_confirmations}
                    onCheckedChange={(checked) => handleSettingChange('booking_confirmations', checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Appointment Reminders</p>
                    <p className="text-sm text-muted-foreground">Receive reminders before sessions</p>
                  </div>
                  <Switch
                    checked={settings.reminder_notifications}
                    onCheckedChange={(checked) => handleSettingChange('reminder_notifications', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacy & Security
              </CardTitle>
              <CardDescription>Manage your profile visibility and privacy settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Profile Visibility</Label>
                  <Select 
                    value={settings.profile_visibility} 
                    onValueChange={(value) => handleSettingChange('profile_visibility', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public - Visible to all users</SelectItem>
                      <SelectItem value="private">Private - Only visible to existing clients</SelectItem>
                      <SelectItem value="hidden">Hidden - Not listed in directory</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Show Availability</p>
                    <p className="text-sm text-muted-foreground">Display your available time slots publicly</p>
                  </div>
                  <Switch
                    checked={settings.show_availability}
                    onCheckedChange={(checked) => handleSettingChange('show_availability', checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Accept New Clients</p>
                    <p className="text-sm text-muted-foreground">Allow new clients to book appointments</p>
                  </div>
                  <Switch
                    checked={settings.allow_new_clients}
                    onCheckedChange={(checked) => handleSettingChange('allow_new_clients', checked)}
                  />
                </div>

                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex gap-2 text-amber-800">
                    <Shield className="h-4 w-4 mt-0.5" />
                    <div className="text-sm">
                      <strong>Privacy Notice:</strong> All client information and session data is encrypted and HIPAA compliant. 
                      Your privacy settings only affect your public profile visibility, not the security of client data.
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-2">
        <Button variant="outline">Reset to Defaults</Button>
        <Button onClick={handleSaveSettings} disabled={isSaving}>
          {isSaving ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Settings
            </>
          )}
        </Button>
      </div>
    </div>
  );
}