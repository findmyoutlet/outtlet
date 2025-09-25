import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  MapPin, 
  Calendar, 
  Clock, 
  Heart, 
  MessageCircle, 
  Plus,
  Search,
  Filter,
  Star,
  UserPlus,
  Share2,
  Bookmark,
  TrendingUp,
  Globe,
  Lock
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CommunityProps {
  user: any;
}

interface Meetup {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  organizer: {
    name: string;
    avatar: string;
  };
  attendees: number;
  maxAttendees: number;
  category: string;
  tags: string[];
  isOnline: boolean;
  price: number;
  image: string;
}

interface Group {
  id: string;
  name: string;
  description: string;
  members: number;
  category: string;
  isPrivate: boolean;
  tags: string[];
  recentActivity: string;
  organizer: {
    name: string;
    avatar: string;
  };
  image: string;
}

interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  tags: string[];
}

export default function Community({ user }: CommunityProps) {
  const [activeTab, setActiveTab] = useState('meetups');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { toast } = useToast();

  // Mock data
  const [meetups, setMeetups] = useState<Meetup[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    // Mock meetups
    const mockMeetups: Meetup[] = [
      {
        id: '1',
        title: 'Mindful Morning Yoga',
        description: 'Start your day with gentle yoga and meditation in the park. All levels welcome!',
        date: '2024-12-22',
        time: '8:00 AM',
        location: 'Central Park, NYC',
        organizer: {
          name: 'Sarah Wellness',
          avatar: '/placeholder.svg'
        },
        attendees: 12,
        maxAttendees: 20,
        category: 'Physical Wellness',
        tags: ['Yoga', 'Meditation', 'Outdoor'],
        isOnline: false,
        price: 15,
        image: '/placeholder.svg'
      },
      {
        id: '2',
        title: 'Art Therapy Support Group',
        description: 'Express yourself through art while connecting with others on similar journeys.',
        date: '2024-12-23',
        time: '2:00 PM',
        location: 'Creative Space Studio',
        organizer: {
          name: 'Art Heals',
          avatar: '/placeholder.svg'
        },
        attendees: 8,
        maxAttendees: 12,
        category: 'Depression Support',
        tags: ['Art', 'Support', 'Creative'],
        isOnline: false,
        price: 25,
        image: '/placeholder.svg'
      },
      {
        id: '3',
        title: 'Virtual Stress Relief Workshop',
        description: 'Learn practical techniques to manage stress in your daily life.',
        date: '2024-12-24',
        time: '7:00 PM',
        location: 'Online',
        organizer: {
          name: 'Wellness Together',
          avatar: '/placeholder.svg'
        },
        attendees: 45,
        maxAttendees: 100,
        category: 'Stress Relief',
        tags: ['Online', 'Workshop', 'Stress Management'],
        isOnline: true,
        price: 0,
        image: '/placeholder.svg'
      }
    ];

    // Mock groups
    const mockGroups: Group[] = [
      {
        id: '1',
        name: 'Yoga & Mindfulness Community',
        description: 'A supportive community for yoga practitioners and mindfulness enthusiasts.',
        members: 234,
        category: 'Physical Wellness',
        isPrivate: false,
        tags: ['Yoga', 'Meditation', 'Mindfulness'],
        recentActivity: '2 hours ago',
        organizer: {
          name: 'Zen Studio',
          avatar: '/placeholder.svg'
        },
        image: '/placeholder.svg'
      },
      {
        id: '2',
        name: 'Depression Support Circle',
        description: 'A safe space for sharing experiences and supporting each other through difficult times.',
        members: 89,
        category: 'Depression Support',
        isPrivate: true,
        tags: ['Support', 'Mental Health', 'Community'],
        recentActivity: '1 day ago',
        organizer: {
          name: 'Mental Health Advocates',
          avatar: '/placeholder.svg'
        },
        image: '/placeholder.svg'
      },
      {
        id: '3',
        name: 'Creative Expression Hub',
        description: 'Share your creative journey and connect with fellow artists and creators.',
        members: 156,
        category: 'Creative Expression',
        isPrivate: false,
        tags: ['Art', 'Creative', 'Expression'],
        recentActivity: '3 hours ago',
        organizer: {
          name: 'Art Collective',
          avatar: '/placeholder.svg'
        },
        image: '/placeholder.svg'
      }
    ];

    // Mock posts
    const mockPosts: Post[] = [
      {
        id: '1',
        author: {
          name: 'Alex Johnson',
          avatar: '/placeholder.svg'
        },
        content: 'Just completed my first week of daily meditation! Feeling more centered and focused. Anyone else starting their mindfulness journey?',
        timestamp: '2 hours ago',
        likes: 12,
        comments: 5,
        isLiked: false,
        tags: ['Meditation', 'Mindfulness', 'Progress']
      },
      {
        id: '2',
        author: {
          name: 'Maria Santos',
          avatar: '/placeholder.svg'
        },
        content: 'Art therapy session today was incredible. Sometimes words aren\'t enough, but colors and shapes can express what we can\'t say. 🎨',
        timestamp: '4 hours ago',
        likes: 18,
        comments: 8,
        isLiked: true,
        tags: ['Art Therapy', 'Expression', 'Healing']
      },
      {
        id: '3',
        author: {
          name: 'David Chen',
          avatar: '/placeholder.svg'
        },
        content: 'Looking for a walking buddy in the downtown area. Nature walks have been so helpful for my anxiety. Anyone interested?',
        timestamp: '6 hours ago',
        likes: 7,
        comments: 3,
        isLiked: false,
        tags: ['Walking', 'Nature', 'Anxiety', 'Meetup']
      }
    ];

    setMeetups(mockMeetups);
    setGroups(mockGroups);
    setPosts(mockPosts);
  }, []);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Stress Relief', label: 'Stress Relief' },
    { value: 'Depression Support', label: 'Depression Support' },
    { value: 'Physical Wellness', label: 'Physical Wellness' },
    { value: 'Creative Expression', label: 'Creative Expression' },
    { value: 'Community', label: 'Community' }
  ];

  const handleJoinMeetup = (meetupId: string) => {
    toast({
      title: "Joined Meetup! 🎉",
      description: "You've successfully joined this meetup. We'll send you a reminder closer to the date.",
    });
  };

  const handleJoinGroup = (groupId: string) => {
    toast({
      title: "Joined Group! 👥",
      description: "Welcome to the community! You can now participate in discussions and events.",
    });
  };

  const handleLikePost = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1
          }
        : post
    ));
  };

  const filteredMeetups = meetups.filter(meetup => {
    const matchesSearch = meetup.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         meetup.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || meetup.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredGroups = groups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || group.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Community</h1>
              <p className="text-muted-foreground">Connect with others, join meetups, and find support</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Create Meetup
              </Button>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Start Group
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Search and Filters */}
        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search meetups, groups, or posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={selectedCategory === category.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.value)}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="meetups">Meetups</TabsTrigger>
            <TabsTrigger value="groups">Groups</TabsTrigger>
            <TabsTrigger value="feed">Community Feed</TabsTrigger>
          </TabsList>

          <TabsContent value="meetups" className="space-y-6">
            <div className="grid gap-6">
              {filteredMeetups.map((meetup) => (
                <Card key={meetup.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex">
                      {/* Image */}
                      <div className="w-48 h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                        <div className="text-center text-foreground">
                          <Calendar className="h-12 w-12 mx-auto mb-2" />
                          <p className="text-sm font-medium">{meetup.category}</p>
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold mb-2">{meetup.title}</h3>
                            <p className="text-muted-foreground mb-4">{meetup.description}</p>
                          </div>
                          <Badge variant="outline">
                            {meetup.isOnline ? 'Online' : 'In-Person'}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">
                              {new Date(meetup.date).toLocaleDateString()} at {meetup.time}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">{meetup.location}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">
                              {meetup.attendees}/{meetup.maxAttendees} attendees
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">
                              {meetup.price === 0 ? 'Free' : `$${meetup.price}`}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={meetup.organizer.avatar} />
                              <AvatarFallback className="text-xs">
                                {meetup.organizer.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-muted-foreground">
                              Organized by {meetup.organizer.name}
                            </span>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Bookmark className="h-4 w-4 mr-2" />
                              Save
                            </Button>
                            <Button size="sm" onClick={() => handleJoinMeetup(meetup.id)}>
                              <UserPlus className="h-4 w-4 mr-2" />
                              Join
                            </Button>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1 mt-3">
                          {meetup.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="groups" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {filteredGroups.map((group) => (
                <Card key={group.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={group.image} />
                          <AvatarFallback>
                            {group.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold">{group.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {group.members} members
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {group.isPrivate ? (
                          <Lock className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Globe className="h-4 w-4 text-muted-foreground" />
                        )}
                        <Badge variant="outline">
                          {group.category}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">{group.description}</p>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <Avatar className="h-5 w-5">
                          <AvatarImage src={group.organizer.avatar} />
                          <AvatarFallback className="text-xs">
                            {group.organizer.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs text-muted-foreground">
                          by {group.organizer.name}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        Active {group.recentActivity}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {group.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <Button size="sm" onClick={() => handleJoinGroup(group.id)}>
                        <UserPlus className="h-4 w-4 mr-2" />
                        Join
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="feed" className="space-y-6">
            <div className="space-y-6">
              {posts.map((post) => (
                <Card key={post.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Avatar>
                        <AvatarImage src={post.author.avatar} />
                        <AvatarFallback>
                          {post.author.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-semibold">{post.author.name}</h4>
                          <span className="text-sm text-muted-foreground">
                            {post.timestamp}
                          </span>
                        </div>
                        <p className="text-foreground mb-4">{post.content}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <button
                              onClick={() => handleLikePost(post.id)}
                              className={`flex items-center space-x-1 ${
                                post.isLiked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
                              }`}
                            >
                              <Heart className={`h-4 w-4 ${post.isLiked ? 'fill-current' : ''}`} />
                              <span className="text-sm">{post.likes}</span>
                            </button>
                            <button className="flex items-center space-x-1 text-muted-foreground hover:text-primary">
                              <MessageCircle className="h-4 w-4" />
                              <span className="text-sm">{post.comments}</span>
                            </button>
                            <button className="flex items-center space-x-1 text-muted-foreground hover:text-primary">
                              <Share2 className="h-4 w-4" />
                              <span className="text-sm">Share</span>
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {post.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}



