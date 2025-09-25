import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Heart, Star, MapPin, Clock, Video, MessageCircle, Filter, Search } from "lucide-react";

interface Therapist {
  id: string;
  name: string;
  title: string;
  specialties: string[];
  rating: number;
  reviews: number;
  location: string;
  distance: number;
  price: number;
  availability: string;
  image: string;
  experience: number;
  languages: string[];
  approach: string[];
  matchScore: number;
}

const mockTherapists: Therapist[] = [
  {
    id: "1",
    name: "Dr. Sarah Chen",
    title: "Licensed Clinical Psychologist",
    specialties: ["Anxiety", "Depression", "CBT"],
    rating: 4.9,
    reviews: 127,
    location: "San Francisco, CA",
    distance: 2.3,
    price: 150,
    availability: "Available Today",
    image: "/placeholder.svg",
    experience: 8,
    languages: ["English", "Mandarin"],
    approach: ["Cognitive Behavioral Therapy", "Mindfulness"],
    matchScore: 95
  },
  {
    id: "2",
    name: "Dr. Michael Rodriguez",
    title: "Licensed Marriage & Family Therapist",
    specialties: ["Couples Therapy", "Family Therapy", "Communication"],
    rating: 4.8,
    reviews: 89,
    location: "Oakland, CA",
    distance: 5.1,
    price: 120,
    availability: "Next available: Tomorrow",
    image: "/placeholder.svg",
    experience: 12,
    languages: ["English", "Spanish"],
    approach: ["Emotionally Focused Therapy", "Family Systems"],
    matchScore: 88
  },
  {
    id: "3",
    name: "Dr. Emily Johnson",
    title: "Licensed Clinical Social Worker",
    specialties: ["Trauma", "PTSD", "EMDR"],
    rating: 4.9,
    reviews: 203,
    location: "Berkeley, CA",
    distance: 8.7,
    price: 135,
    availability: "Available This Week",
    image: "/placeholder.svg",
    experience: 15,
    languages: ["English"],
    approach: ["EMDR", "Trauma-Informed Care", "Somatic Therapy"],
    matchScore: 82
  },
  {
    id: "4",
    name: "Dr. David Kim",
    title: "Licensed Professional Counselor",
    specialties: ["Anxiety", "Social Anxiety", "Life Coaching"],
    rating: 4.7,
    reviews: 156,
    location: "San Jose, CA",
    distance: 12.4,
    price: 110,
    availability: "Available Next Week",
    image: "/placeholder.svg",
    experience: 6,
    languages: ["English", "Korean"],
    approach: ["Acceptance and Commitment Therapy", "Mindfulness"],
    matchScore: 79
  }
];

export default function TherapistDiscovery() {
  const [selectedTherapist, setSelectedTherapist] = useState<Therapist | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("match");
  const [maxPrice, setMaxPrice] = useState([200]);
  const [maxDistance, setMaxDistance] = useState([25]);
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredTherapists = mockTherapists
    .filter(therapist => 
      therapist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      therapist.specialties.some(specialty => 
        specialty.toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
    .filter(therapist => therapist.price <= maxPrice[0])
    .filter(therapist => therapist.distance <= maxDistance[0])
    .filter(therapist => 
      selectedSpecialties.length === 0 || 
      therapist.specialties.some(specialty => selectedSpecialties.includes(specialty))
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "match":
          return b.matchScore - a.matchScore;
        case "price":
          return a.price - b.price;
        case "rating":
          return b.rating - a.rating;
        case "distance":
          return a.distance - b.distance;
        default:
          return 0;
      }
    });

  const allSpecialties = Array.from(new Set(mockTherapists.flatMap(t => t.specialties)));

  const handleBookConsultation = (therapist: Therapist) => {
    // Mock booking functionality
    alert(`Booking consultation with ${therapist.name}`);
  };

  const handleSaveTherapist = (therapist: Therapist) => {
    // Mock save functionality
    alert(`Saved ${therapist.name} to favorites`);
  };

  if (selectedTherapist) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setSelectedTherapist(null)}>
            ← Back to Search
          </Button>
          <h2 className="text-2xl font-bold">Therapist Profile</h2>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-start gap-6">
              <Avatar className="w-24 h-24">
                <AvatarImage src={selectedTherapist.image} />
                <AvatarFallback>{selectedTherapist.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">{selectedTherapist.name}</h3>
                    <p className="text-muted-foreground mb-2">{selectedTherapist.title}</p>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{selectedTherapist.rating}</span>
                        <span className="text-muted-foreground">({selectedTherapist.reviews} reviews)</span>
                      </div>
                      <Badge variant="secondary">{selectedTherapist.matchScore}% Match</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {selectedTherapist.location} ({selectedTherapist.distance} miles)
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {selectedTherapist.experience} years experience
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">${selectedTherapist.price}</p>
                    <p className="text-sm text-muted-foreground">per session</p>
                    <p className="text-sm text-green-600 mt-1">{selectedTherapist.availability}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold mb-2">Specialties</h4>
              <div className="flex flex-wrap gap-2">
                {selectedTherapist.specialties.map((specialty) => (
                  <Badge key={specialty} variant="outline">{specialty}</Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Therapeutic Approaches</h4>
              <div className="flex flex-wrap gap-2">
                {selectedTherapist.approach.map((approach) => (
                  <Badge key={approach} variant="secondary">{approach}</Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Languages</h4>
              <p className="text-muted-foreground">{selectedTherapist.languages.join(", ")}</p>
            </div>

            <div>
              <h4 className="font-semibold mb-2">About</h4>
              <p className="text-muted-foreground">
                Dr. {selectedTherapist.name.split(' ')[1]} is a dedicated mental health professional with {selectedTherapist.experience} years of experience helping clients overcome challenges and achieve their goals. They specialize in {selectedTherapist.specialties.join(", ")} and use evidence-based approaches tailored to each client's unique needs.
              </p>
            </div>

            <div className="flex gap-4">
              <Button 
                className="flex-1" 
                onClick={() => handleBookConsultation(selectedTherapist)}
              >
                <Video className="w-4 h-4 mr-2" />
                Book Consultation
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleSaveTherapist(selectedTherapist)}
              >
                <Heart className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button variant="outline">
                <MessageCircle className="w-4 h-4 mr-2" />
                Message
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Find Your Therapist</h2>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="match">Best Match</SelectItem>
            <SelectItem value="price">Price (Low to High)</SelectItem>
            <SelectItem value="rating">Highest Rated</SelectItem>
            <SelectItem value="distance">Nearest</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {showFilters && (
        <Card>
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">
                Max Price: ${maxPrice[0]}
              </label>
              <Slider
                value={maxPrice}
                onValueChange={setMaxPrice}
                max={300}
                min={50}
                step={25}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Max Distance: {maxDistance[0]} miles
              </label>
              <Slider
                value={maxDistance}
                onValueChange={setMaxDistance}
                max={50}
                min={1}
                step={1}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Specialties</label>
              <div className="flex flex-wrap gap-2">
                {allSpecialties.map((specialty) => (
                  <Badge
                    key={specialty}
                    variant={selectedSpecialties.includes(specialty) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => {
                      setSelectedSpecialties(prev =>
                        prev.includes(specialty)
                          ? prev.filter(s => s !== specialty)
                          : [...prev, specialty]
                      );
                    }}
                  >
                    {specialty}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {filteredTherapists.map((therapist) => (
          <Card key={therapist.id} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={therapist.image} />
                  <AvatarFallback>{therapist.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{therapist.name}</h3>
                      <p className="text-muted-foreground text-sm">{therapist.title}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">${therapist.price}</p>
                      <p className="text-sm text-muted-foreground">per session</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-3 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{therapist.rating}</span>
                      <span className="text-muted-foreground">({therapist.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{therapist.distance} miles away</span>
                    </div>
                    <Badge variant="secondary">{therapist.matchScore}% Match</Badge>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {therapist.specialties.slice(0, 3).map((specialty) => (
                      <Badge key={specialty} variant="outline" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                    {therapist.specialties.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{therapist.specialties.length - 3} more
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-sm text-green-600">{therapist.availability}</p>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSaveTherapist(therapist);
                        }}
                      >
                        <Heart className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedTherapist(therapist);
                        }}
                      >
                        View Profile
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTherapists.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground">No therapists found matching your criteria.</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchTerm("");
                setSelectedSpecialties([]);
                setMaxPrice([200]);
                setMaxDistance([25]);
              }}
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}