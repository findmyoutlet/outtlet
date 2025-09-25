import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Heart, 
  MapPin, 
  Clock, 
  Users, 
  Star, 
  ChevronLeft, 
  ChevronRight,
  Filter,
  Search,
  Calendar,
  Phone,
  MessageCircle,
  Share2,
  Bookmark,
  X,
  User,
  Target,
  Users2,
  Menu
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

interface Activity {
  id: number;
  title: string;
  description: string;
  category: string;
  location: string;
  price: number;
  duration: string;
  rating: number;
  reviews: number;
  image: string;
  provider: {
    name: string;
    avatar: string;
    verified: boolean;
  };
  distance: string;
  availability: string[];
  tags: string[];
}

interface ActivityDiscoveryProps {
  user: any;
}

export default function ActivityDiscovery({ user }: ActivityDiscoveryProps) {
  const [currentActivityIndex, setCurrentActivityIndex] = useState(0);
  const [likedActivities, setLikedActivities] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Mock activities data
  const activities: Activity[] = [
    {
      id: 1,
      title: "Mindful Yoga Flow",
      description: "Gentle yoga session focused on stress relief and mindfulness. Perfect for beginners and those looking to unwind.",
      category: "Stress Relief",
      location: "Zen Studio, Downtown",
      price: 25,
      duration: "60 min",
      rating: 4.8,
      reviews: 124,
      image: "/placeholder.svg",
      provider: {
        name: "Sarah's Wellness",
        avatar: "/placeholder.svg",
        verified: true
      },
      distance: "0.8 mi",
      availability: ["Today 6:00 PM", "Tomorrow 10:00 AM", "Wed 7:30 PM"],
      tags: ["Yoga", "Meditation", "Beginner Friendly"]
    },
    {
      id: 2,
      title: "Art Therapy Workshop",
      description: "Express yourself through creative art. No experience needed - just bring your emotions and we'll provide the materials.",
      category: "Depression Support",
      location: "Creative Space, Arts District",
      price: 35,
      duration: "90 min",
      rating: 4.9,
      reviews: 89,
      image: "/placeholder.svg",
      provider: {
        name: "Art Heals Studio",
        avatar: "/placeholder.svg",
        verified: true
      },
      distance: "1.2 mi",
      availability: ["Today 2:00 PM", "Fri 6:00 PM", "Sun 11:00 AM"],
      tags: ["Art", "Creative", "Therapeutic"]
    },
    {
      id: 3,
      title: "Nature Walk & Meditation",
      description: "Connect with nature while practicing mindfulness. We'll walk through the local park and end with a guided meditation.",
      category: "Stress Relief",
      location: "Central Park",
      price: 15,
      duration: "45 min",
      rating: 4.7,
      reviews: 156,
      image: "/placeholder.svg",
      provider: {
        name: "Nature Wellness",
        avatar: "/placeholder.svg",
        verified: true
      },
      distance: "0.5 mi",
      availability: ["Today 4:00 PM", "Sat 9:00 AM", "Sun 3:00 PM"],
      tags: ["Nature", "Walking", "Meditation"]
    },
    {
      id: 4,
      title: "Support Group Meetup",
      description: "Join others who understand your journey. Share experiences, get support, and build meaningful connections.",
      category: "Community",
      location: "Community Center",
      price: 0,
      duration: "120 min",
      rating: 4.6,
      reviews: 203,
      image: "/placeholder.svg",
      provider: {
        name: "Wellness Together",
        avatar: "/placeholder.svg",
        verified: true
      },
      distance: "1.5 mi",
      availability: ["Today 7:00 PM", "Wed 6:30 PM", "Sat 2:00 PM"],
      tags: ["Support", "Community", "Free"]
    },
    {
      id: 5,
      title: "Dance Movement Therapy",
      description: "Move your body and release stress through expressive dance. No dance experience required - just come as you are.",
      category: "Stress Relief",
      location: "Movement Studio",
      price: 30,
      duration: "75 min",
      rating: 4.8,
      reviews: 97,
      image: "/placeholder.svg",
      provider: {
        name: "Dance for Wellness",
        avatar: "/placeholder.svg",
        verified: true
      },
      distance: "2.1 mi",
      availability: ["Today 8:00 PM", "Thu 7:00 PM", "Sun 4:00 PM"],
      tags: ["Dance", "Movement", "Expression"]
    }
  ];

  const currentActivity = activities[currentActivityIndex];

  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'right') {
      // Like activity
      setLikedActivities(prev => [...prev, currentActivity.id]);
      toast({
        title: "Activity Liked! 💚",
        description: `Added ${currentActivity.title} to your favorites`,
      });
    }
    
    // Move to next activity
    if (currentActivityIndex < activities.length - 1) {
      setCurrentActivityIndex(prev => prev + 1);
    } else {
      // End of activities
      toast({
        title: "That's all for now!",
        description: "Check your favorites or try different filters",
      });
    }
  };

  const handleBookActivity = () => {
    toast({
      title: "Booking Request Sent!",
      description: `We've sent your booking request for ${currentActivity.title}`,
    });
  };

  const categories = [
    { name: "Stress Relief", icon: "🧘", color: "bg-blue-100 text-blue-800" },
    { name: "Depression Support", icon: "🎨", color: "bg-purple-100 text-purple-800" },
    { name: "Community", icon: "👥", color: "bg-green-100 text-green-800" },
    { name: "Physical Wellness", icon: "🏃", color: "bg-orange-100 text-orange-800" },
    { name: "Creative Expression", icon: "🎭", color: "bg-pink-100 text-pink-800" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Find Your Outlet</h1>
              <p className="text-sm text-muted-foreground">Discover wellness activities near you</p>
            </div>
            <div className="flex items-center space-x-2">
              {/* Mobile Menu Button */}
              <Button 
                variant="outline" 
                size="sm" 
                className="md:hidden"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
              >
                <Menu className="h-4 w-4" />
              </Button>
              
              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigate('/checkin')}
                >
                  <Target className="h-4 w-4 mr-2" />
                  Check-in
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigate('/community')}
                >
                  <Users2 className="h-4 w-4 mr-2" />
                  Community
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigate('/profile')}
                >
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </Button>
              </div>
            </div>
          </div>
          
          {/* Mobile Navigation Menu */}
          {showMobileMenu && (
            <div className="md:hidden mt-4 pb-4 border-t pt-4">
              <div className="flex flex-col space-y-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    navigate('/checkin');
                    setShowMobileMenu(false);
                  }}
                  className="justify-start"
                >
                  <Target className="h-4 w-4 mr-2" />
                  Check-in
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    navigate('/community');
                    setShowMobileMenu(false);
                  }}
                  className="justify-start"
                >
                  <Users2 className="h-4 w-4 mr-2" />
                  Community
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    navigate('/profile');
                    setShowMobileMenu(false);
                  }}
                  className="justify-start"
                >
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Categories */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Badge 
              key={category.name}
              variant="outline" 
              className={`whitespace-nowrap ${category.color} border-0`}
            >
              <span className="mr-1">{category.icon}</span>
              {category.name}
            </Badge>
          ))}
        </div>
      </div>

      {/* Activity Card */}
      <div className="container mx-auto px-4 pb-8">
        {currentActivity && (
          <Card className="max-w-md mx-auto shadow-2xl border-0 overflow-hidden">
            {/* Activity Image */}
            <div className="relative h-80 bg-gradient-to-br from-primary/20 to-secondary/20">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-foreground">
                  <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{currentActivity.title}</h3>
                </div>
              </div>
              
              {/* Category Badge */}
              <div className="absolute top-4 left-4">
                <Badge className="bg-white/90 text-foreground">
                  {currentActivity.category}
                </Badge>
              </div>

              {/* Price */}
              <div className="absolute top-4 right-4">
                <Badge className="bg-primary text-white">
                  ${currentActivity.price}
                </Badge>
              </div>
            </div>

            <CardContent className="p-6 space-y-4">
              {/* Provider Info */}
              <div className="flex items-center space-x-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={currentActivity.provider.avatar} />
                  <AvatarFallback>
                    {currentActivity.provider.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <p className="font-medium">{currentActivity.provider.name}</p>
                    {currentActivity.provider.verified && (
                      <Badge variant="outline" className="text-xs">Verified</Badge>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {currentActivity.distance}
                    </div>
                    <div className="flex items-center">
                      <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                      {currentActivity.rating} ({currentActivity.reviews})
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground">
                {currentActivity.description}
              </p>

              {/* Details */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-muted-foreground">
                  <Clock className="h-4 w-4 mr-1" />
                  {currentActivity.duration}
                </div>
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-1" />
                  {currentActivity.location}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {currentActivity.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* Availability */}
              <div>
                <p className="text-sm font-medium mb-2">Available Times:</p>
                <div className="flex flex-wrap gap-2">
                  {currentActivity.availability.map((time) => (
                    <Badge key={time} variant="outline" className="text-xs">
                      {time}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2 pt-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => handleSwipe('left')}
                >
                  <X className="h-4 w-4 mr-2" />
                  Pass
                </Button>
                <Button 
                  size="sm" 
                  className="flex-1"
                  onClick={handleBookActivity}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Now
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleSwipe('right')}
                >
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Swipe Instructions */}
        <div className="text-center mt-6 space-y-2">
          <p className="text-sm text-muted-foreground">
            Swipe left to pass, right to like, or use the buttons above
          </p>
          <div className="flex justify-center space-x-4 text-xs text-muted-foreground">
            <span>Activity {currentActivityIndex + 1} of {activities.length}</span>
            <span>•</span>
            <span>{likedActivities.length} liked</span>
          </div>
        </div>
      </div>
    </div>
  );
}
