import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, Shield, Clock, DollarSign, Users, Star, CheckCircle, ArrowRight, Phone, Mail, MapPin, LogOut, User, Settings } from "lucide-react";
import AuthModal from "@/components/AuthModal";
import { useToast } from "@/hooks/use-toast";
import { MyOutletLogo } from "@/components/ui/myoutlet-logo";

interface LandingProps {
  onAuthSuccess: (user: any) => void;
}

export default function Landing({ onAuthSuccess }: LandingProps) {
  const [userType, setUserType] = useState<'consumer' | 'business' | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('login');
  const [currentUser, setCurrentUser] = useState<any>(null);
  const { toast } = useToast();

  const handleGetStarted = (type: 'consumer' | 'business') => {
    setUserType(type);
    setAuthModalTab('signup');
    setAuthModalOpen(true);
  };

  const handleAuth = (user: any) => {
    setCurrentUser(user);
    // Trigger the parent callback
    if (onAuthSuccess) {
      onAuthSuccess(user);
    }
    // Redirect to discovery page after successful auth
    setTimeout(() => {
      window.location.href = '/discover';
    }, 1000);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    toast({
      title: "Logged out",
      description: "You have been successfully logged out",
    });
  };

  const openAuthModal = (tab: string) => {
    setAuthModalTab(tab);
    setAuthModalOpen(true);
  };

  const stats = [
    { label: "Activity Providers", value: "1,200+" },
    { label: "Activities Booked", value: "50K+" },
    { label: "User Satisfaction", value: "96%" },
    { label: "Cities Covered", value: "150+" }
  ];

  const features = [
    {
      icon: Shield,
      title: "Safe & Secure Platform",
      description: "Your privacy and safety are our priority. All activities and providers are verified and reviewed for quality."
    },
    {
      icon: DollarSign,
      title: "Affordable Options",
      description: "Find activities that fit your budget with transparent pricing and various price ranges to choose from."
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "Book activities when it works for you - evenings, weekends, or whenever you need your outlet."
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Connect with others on similar journeys, join meetups, and find friends who understand your needs."
    }
  ];

  const services = [
    {
      icon: Heart,
      title: "Stress Relief Activities",
      description: "Discover activities designed to help you manage stress and find your perfect outlet for relaxation.",
      features: ["Yoga & Meditation", "Art Therapy", "Nature Walks", "Music Sessions"],
      highlight: "Most Popular"
    },
    {
      icon: DollarSign,
      title: "Depression Support", 
      description: "Connect with activities and communities that provide support and help combat depression.",
      features: ["Support Groups", "Exercise Programs", "Creative Workshops", "Social Meetups"],
      highlight: "New"
    },
    {
      icon: Shield,
      title: "Community Meetups",
      description: "Join local meetups and find friends who understand your journey. Build connections and support each other.",
      features: ["Local Events", "Friend Matching", "Group Activities", "Progress Sharing"],
      highlight: "Community Driven"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Working Professional",
      content: "Outlet helped me find the perfect stress relief activities. The yoga classes and art therapy sessions have been life-changing for my mental wellness.",
      rating: 5,
      avatar: "SM"
    },
    {
      name: "Mike Johnson",
      role: "Activity Provider",
      content: "As a yoga instructor, Outlet has connected me with so many people seeking mental wellness. The platform makes it easy to share what I love with those who need it.",
      rating: 5,
      avatar: "MJ"
    },
    {
      name: "Maria Chen",
      role: "Community Member",
      content: "The meetups and community features helped me find friends who understand my journey. I finally found my outlet through the support groups and activities.",
      rating: 5,
      avatar: "MC"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <MyOutletLogo size="md" />
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#how-it-works" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">How It Works</a>
              <a href="#activities" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">Activities</a>
              <a href="#testimonials" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">Reviews</a>
            </nav>
            <div className="flex items-center space-x-4">
              {currentUser ? (
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-foreground/70 hidden sm:inline">
                    Welcome, {currentUser.name}
                  </span>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={currentUser.avatar} />
                    <AvatarFallback>
                      {currentUser.name.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </div>
              ) : (
                <>
                  <Button 
                    variant="ghost" 
                    className="hidden sm:inline-flex" 
                    onClick={() => openAuthModal('login')}
                  >
                    Sign In
                  </Button>
                  <Button 
                    className="bg-primary hover:bg-primary/90 text-white" 
                    onClick={() => openAuthModal('signup')}
                  >
                    Get Started
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/3"></div>
        <div className="container relative mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/20 text-primary border border-primary/30 mb-6">
                <span className="text-sm font-medium">Creative Space. Creative Minds.</span>
              </div>
              
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-foreground mb-6">
                Find Your
                <span className="block text-primary">Outlet Here</span>
              </h1>
              
              <p className="text-xl text-foreground/80 mb-8 max-w-2xl mx-auto lg:mx-0">
                Discover wellness activities, connect with your community, and find your perfect outlet for stress relief, 
                depression support, and mental wellness through our space-themed platform.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-3"
                  onClick={() => handleGetStarted('consumer')}
                >
                  Discover Activities
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-3"
                  onClick={() => {
                    if (currentUser) {
                      window.location.href = '/business-onboarding';
                    } else {
                      handleGetStarted('business');
                    }
                  }}
                >
                  List Your Activities
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Right Column - Visual */}
            <div className="relative">
              <div className="relative mx-auto max-w-md">
                {/* Main Card */}
                <div className="bg-white rounded-2xl shadow-xl p-8 border">
                  <div className="flex items-center space-x-3 mb-6">
                    <MyOutletLogo size="md" showText={false} />
                    <div>
                      <h3 className="font-semibold text-foreground">MYOUTLET</h3>
                      <p className="text-sm text-foreground/70">Your personal space</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 p-3 rounded-lg bg-primary/10">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      <span className="text-sm text-foreground font-medium">Yoga & Meditation</span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg bg-primary/10">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      <span className="text-sm text-foreground font-medium">Art Therapy</span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg bg-primary/10">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      <span className="text-sm text-foreground font-medium">Community Groups</span>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-20">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">How It Works</h2>
            <p className="text-lg text-foreground/70">
              Three simple steps to find your perfect mental wellness outlet
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 relative">
            {/* Connection Lines */}
            <div className="hidden lg:block absolute top-16 left-1/2 transform -translate-x-1/2 w-full h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20"></div>
            
            {[
              {
                step: "01",
                title: "Create Your Profile",
                description: "Tell us about your mental wellness goals, interests, and what you're looking for in an outlet",
                icon: User,
                color: "bg-primary/10"
              },
              {
                step: "02", 
                title: "Discover Activities",
                description: "Browse curated activities in your area - from yoga classes to support groups to creative workshops",
                icon: Users,
                color: "bg-secondary/10"
              },
              {
                step: "03",
                title: "Connect & Grow",
                description: "Book activities, join communities, and track your mental wellness journey with personalized insights",
                icon: Heart,
                color: "bg-primary/10"
              }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${item.color} mb-6 relative z-10`}>
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2">
                    <span className="text-2xl font-bold text-primary">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-20">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Why Choose Outlet?</h2>
            <p className="text-lg text-foreground/70">
              A comprehensive platform designed for your mental wellness journey
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 rounded-xl border hover:shadow-md transition-shadow">
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-foreground/70">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="activities" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-20">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Activity Categories</h2>
            <p className="text-lg text-foreground/70">
              Discover activities designed to support your mental wellness journey
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5"></div>
                  <CardHeader className="relative text-center pb-4">
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-2xl mb-3">{service.title}</CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="relative">
                    <ul className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary to-primary/90 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6 text-white drop-shadow-lg">
              Ready to Find Your Outlet?
            </h2>
            <p className="text-xl text-white mb-10 max-w-2xl mx-auto drop-shadow-md">
              Join thousands who've found their perfect outlet for mental wellness and stress relief.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg" 
                variant="secondary" 
                className="text-primary bg-white hover:bg-white/90 px-8 py-4 text-lg font-semibold" 
                onClick={() => openAuthModal('signup')}
              >
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-bold shadow-xl"
                onClick={() => openAuthModal('signup')}
              >
                Learn More
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Auth Modal */}
      <AuthModal 
        open={authModalOpen} 
        onOpenChange={setAuthModalOpen} 
        onAuth={handleAuth}
        defaultTab={authModalTab}
        userType={userType}
      />

      {/* Footer */}
      <footer className="bg-foreground text-background">
        <div className="container mx-auto px-4 lg:px-8 py-16">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="md:col-span-2">
              <div className="mb-6">
                <MyOutletLogo size="lg" />
              </div>
              <p className="text-background/80 text-base mb-6 max-w-md">
                Creative Space. Creative Minds. Making mental wellness activities accessible and connecting you with your perfect outlet.
              </p>
              <div className="flex space-x-4">
                <Button 
                  size="sm" 
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white hover:text-black"
                  onClick={() => alert('Call us: 1-800-OUTLET')}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call Us
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white hover:text-black"
                  onClick={() => alert('Email us: support@outlet.com')}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Email
                </Button>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-6 text-background">For Users</h4>
              <ul className="space-y-3 text-background/80">
                <li><a href="#" className="hover:text-background transition-colors">Find Activities</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Community Meetups</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Check-ins</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Support Resources</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-6 text-background">For Providers</h4>
              <ul className="space-y-3 text-background/80">
                <li><a href="#" className="hover:text-background transition-colors">List Activities</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Manage Bookings</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Provider Tools</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Support Center</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-background/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-background/80">
            <p>&copy; 2024 Outlet. All rights reserved.</p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <a href="/privacy" className="hover:text-background transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-background transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-background transition-colors">Contact Us</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}