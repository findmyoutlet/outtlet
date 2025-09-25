import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Save, RefreshCw } from "lucide-react";

interface MatchingPreferencesData {
  specialties: string[];
  therapistGender: string;
  ageRange: string;
  maxPrice: number[];
  maxDistance: number[];
  sessionFrequency: string;
  sessionDuration: string;
  communicationStyle: string;
  therapyGoals: string[];
  additionalNotes: string;
  languages: string[];
  availability: string[];
}

const mockPreferences: MatchingPreferencesData = {
  specialties: ["Anxiety", "Depression"],
  therapistGender: "no-preference",
  ageRange: "30-50",
  maxPrice: [150],
  maxDistance: [15],
  sessionFrequency: "weekly",
  sessionDuration: "50-min",
  communicationStyle: "direct",
  therapyGoals: ["Manage Anxiety", "Improve Sleep"],
  additionalNotes: "I prefer a therapist who uses CBT approaches and has experience with work-related stress.",
  languages: ["English"],
  availability: ["weekday-evenings", "weekends"]
};

const specialtyOptions = [
  "Anxiety", "Depression", "Trauma", "PTSD", "Relationship Issues", "Family Therapy", 
  "Addiction", "Eating Disorders", "OCD", "ADHD", "Life Coaching", "Grief Counseling",
  "Anger Management", "Stress Management", "Career Counseling", "LGBTQ+ Issues"
];

const therapyGoalOptions = [
  "Manage Anxiety", "Overcome Depression", "Process Trauma", "Improve Relationships",
  "Better Communication", "Stress Management", "Improve Sleep", "Build Self-Esteem",
  "Anger Management", "Work-Life Balance", "Grief Processing", "Addiction Recovery",
  "Career Guidance", "Family Issues", "Personal Growth"
];

const languageOptions = [
  "English", "Spanish", "French", "German", "Italian", "Portuguese", "Russian",
  "Mandarin", "Japanese", "Korean", "Arabic", "Hindi", "Dutch", "Swedish"
];

export default function MatchingPreferences() {
  const [preferences, setPreferences] = useState<MatchingPreferencesData>(mockPreferences);
  const [isLoading, setIsLoading] = useState(false);

  const handleSpecialtyToggle = (specialty: string) => {
    setPreferences(prev => ({
      ...prev,
      specialties: prev.specialties.includes(specialty)
        ? prev.specialties.filter(s => s !== specialty)
        : [...prev.specialties, specialty]
    }));
  };

  const handleGoalToggle = (goal: string) => {
    setPreferences(prev => ({
      ...prev,
      therapyGoals: prev.therapyGoals.includes(goal)
        ? prev.therapyGoals.filter(g => g !== goal)
        : [...prev.therapyGoals, goal]
    }));
  };

  const handleLanguageToggle = (language: string) => {
    setPreferences(prev => ({
      ...prev,
      languages: prev.languages.includes(language)
        ? prev.languages.filter(l => l !== language)
        : [...prev.languages, language]
    }));
  };

  const handleAvailabilityToggle = (slot: string) => {
    setPreferences(prev => ({
      ...prev,
      availability: prev.availability.includes(slot)
        ? prev.availability.filter(a => a !== slot)
        : [...prev.availability, slot]
    }));
  };

  const handleSavePreferences = async () => {
    setIsLoading(true);
    // Mock save functionality
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    alert("Preferences saved successfully!");
  };

  const handleFindMatches = () => {
    alert(`Finding therapists based on your preferences...
Specialties: ${preferences.specialties.join(", ")}
Max Price: $${preferences.maxPrice[0]}
Max Distance: ${preferences.maxDistance[0]} miles`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Matching Preferences</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSavePreferences} disabled={isLoading}>
            {isLoading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            Save Preferences
          </Button>
          <Button onClick={handleFindMatches}>Find Matches</Button>
        </div>
      </div>

      <div className="grid gap-6">
        {/* Specialties */}
        <Card>
          <CardHeader>
            <CardTitle>Therapy Focus Areas</CardTitle>
            <p className="text-sm text-muted-foreground">
              Select the areas you'd like to work on (choose up to 5)
            </p>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {specialtyOptions.map((specialty) => (
                <Badge
                  key={specialty}
                  variant={preferences.specialties.includes(specialty) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => handleSpecialtyToggle(specialty)}
                >
                  {specialty}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Therapy Goals */}
        <Card>
          <CardHeader>
            <CardTitle>Your Therapy Goals</CardTitle>
            <p className="text-sm text-muted-foreground">
              What would you like to achieve through therapy?
            </p>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {therapyGoalOptions.map((goal) => (
                <Badge
                  key={goal}
                  variant={preferences.therapyGoals.includes(goal) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => handleGoalToggle(goal)}
                >
                  {goal}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Budget & Location */}
        <Card>
          <CardHeader>
            <CardTitle>Budget & Location</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label className="text-sm font-medium mb-2 block">
                Maximum Price per Session: ${preferences.maxPrice[0]}
              </Label>
              <Slider
                value={preferences.maxPrice}
                onValueChange={(value) => setPreferences(prev => ({ ...prev, maxPrice: value }))}
                max={300}
                min={50}
                step={25}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>$50</span>
                <span>$300</span>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">
                Maximum Distance: {preferences.maxDistance[0]} miles
              </Label>
              <Slider
                value={preferences.maxDistance}
                onValueChange={(value) => setPreferences(prev => ({ ...prev, maxDistance: value }))}
                max={50}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>1 mile</span>
                <span>50+ miles</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Therapist Preferences */}
        <Card>
          <CardHeader>
            <CardTitle>Therapist Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label className="text-sm font-medium mb-3 block">Therapist Gender</Label>
              <RadioGroup
                value={preferences.therapistGender}
                onValueChange={(value) => setPreferences(prev => ({ ...prev, therapistGender: value }))}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no-preference" id="no-preference" />
                  <Label htmlFor="no-preference">No preference</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female">Female</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male">Male</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="non-binary" id="non-binary" />
                  <Label htmlFor="non-binary">Non-binary</Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label className="text-sm font-medium mb-3 block">Preferred Age Range</Label>
              <Select 
                value={preferences.ageRange}
                onValueChange={(value) => setPreferences(prev => ({ ...prev, ageRange: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="no-preference">No preference</SelectItem>
                  <SelectItem value="20-35">20-35 years</SelectItem>
                  <SelectItem value="30-50">30-50 years</SelectItem>
                  <SelectItem value="40-60">40-60 years</SelectItem>
                  <SelectItem value="50+">50+ years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium mb-3 block">Communication Style</Label>
              <RadioGroup
                value={preferences.communicationStyle}
                onValueChange={(value) => setPreferences(prev => ({ ...prev, communicationStyle: value }))}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="direct" id="direct" />
                  <Label htmlFor="direct">Direct and straightforward</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="gentle" id="gentle" />
                  <Label htmlFor="gentle">Gentle and supportive</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="challenging" id="challenging" />
                  <Label htmlFor="challenging">Challenging and goal-oriented</Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
        </Card>

        {/* Session Preferences */}
        <Card>
          <CardHeader>
            <CardTitle>Session Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label className="text-sm font-medium mb-3 block">Session Frequency</Label>
              <Select 
                value={preferences.sessionFrequency}
                onValueChange={(value) => setPreferences(prev => ({ ...prev, sessionFrequency: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="bi-weekly">Bi-weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="as-needed">As needed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium mb-3 block">Session Duration</Label>
              <Select 
                value={preferences.sessionDuration}
                onValueChange={(value) => setPreferences(prev => ({ ...prev, sessionDuration: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30-min">30 minutes</SelectItem>
                  <SelectItem value="45-min">45 minutes</SelectItem>
                  <SelectItem value="50-min">50 minutes</SelectItem>
                  <SelectItem value="60-min">60 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium mb-3 block">Preferred Availability</Label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "weekday-mornings", label: "Weekday Mornings" },
                  { id: "weekday-afternoons", label: "Weekday Afternoons" },
                  { id: "weekday-evenings", label: "Weekday Evenings" },
                  { id: "weekends", label: "Weekends" },
                ].map((slot) => (
                  <div key={slot.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={slot.id}
                      checked={preferences.availability.includes(slot.id)}
                      onCheckedChange={() => handleAvailabilityToggle(slot.id)}
                    />
                    <Label htmlFor={slot.id} className="text-sm">{slot.label}</Label>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Languages */}
        <Card>
          <CardHeader>
            <CardTitle>Languages</CardTitle>
            <p className="text-sm text-muted-foreground">
              Select languages you'd like your therapist to speak
            </p>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {languageOptions.map((language) => (
                <Badge
                  key={language}
                  variant={preferences.languages.includes(language) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => handleLanguageToggle(language)}
                >
                  {language}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Additional Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Notes</CardTitle>
            <p className="text-sm text-muted-foreground">
              Any other preferences or requirements for your therapist?
            </p>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Share any additional preferences, past therapy experiences, or specific requirements..."
              value={preferences.additionalNotes}
              onChange={(e) => setPreferences(prev => ({ ...prev, additionalNotes: e.target.value }))}
              rows={4}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}