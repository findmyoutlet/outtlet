import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare, Send, Search, Filter, Paperclip, Phone, Video } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: number;
  sender_type: 'client' | 'therapist';
  sender_name: string;
  content: string;
  created_at: string;
  is_read: boolean;
  message_type: 'text' | 'file' | 'system';
}

interface MessagesProps {
  user: any;
  userType: 'client' | 'therapist';
}

export function Messages({ user, userType }: MessagesProps) {
  const [conversations, setConversations] = useState<any[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<any>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchConversations = async () => {
      if (!user?.id) return;

      try {
        // Get user's profile ID
        const { data: profile } = await supabase
          .from('profiles')
          .select('id')
          .eq('user_id', user.id)
          .single();

        if (!profile) return;

        // Fetch conversations based on user type
        const { data, error } = await supabase
          .from('messages')
          .select(`
            id,
            sender_id,
            recipient_id,
            content,
            created_at,
            is_read,
            profiles!messages_sender_id_fkey(first_name, last_name, avatar_url, user_type),
            recipient_profiles:profiles!messages_recipient_id_fkey(first_name, last_name, avatar_url, user_type)
          `)
          .or(`sender_id.eq.${profile.id},recipient_id.eq.${profile.id}`)
          .order('created_at', { ascending: false });

        if (error) throw error;

        // Group messages by conversation partner
        const conversationMap = new Map();
        
        data?.forEach(message => {
          const isCurrentUserSender = message.sender_id === profile.id;
          const partnerId = isCurrentUserSender ? message.recipient_id : message.sender_id;
          const partnerProfile = isCurrentUserSender ? message.recipient_profiles : message.profiles;
          
          if (!conversationMap.has(partnerId)) {
            const partnerName = partnerProfile ? `${partnerProfile.first_name} ${partnerProfile.last_name}` : 'Unknown';
            conversationMap.set(partnerId, {
              id: partnerId,
              partner_name: partnerName,
              partner_avatar: partnerProfile?.avatar_url,
              partner_type: partnerProfile?.user_type,
              last_message: message.content,
              last_message_time: message.created_at,
              unread_count: 0,
              messages: []
            });
          }
          
          // Count unread messages
          if (!message.is_read && message.recipient_id === profile.id) {
            const conversation = conversationMap.get(partnerId);
            conversation.unread_count++;
          }
        });

        const conversationsArray = Array.from(conversationMap.values());
        setConversations(conversationsArray);
        
        if (conversationsArray.length > 0) {
          setSelectedConversation(conversationsArray[0]);
        }
      } catch (error) {
        console.error('Error fetching conversations:', error);
        toast({
          title: "Error",
          description: "Failed to load conversations. Please try again.",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchConversations();
  }, [user?.id, userType, toast]);

  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedConversation || !user?.id) return;

      try {
        // Get user's profile ID
        const { data: profile } = await supabase
          .from('profiles')
          .select('id')
          .eq('user_id', user.id)
          .single();

        if (!profile) return;

        // Fetch messages between current user and selected conversation partner
        const { data, error } = await supabase
          .from('messages')
          .select(`
            id,
            sender_id,
            recipient_id,
            content,
            created_at,
            is_read,
            profiles!messages_sender_id_fkey(first_name, last_name, user_type)
          `)
          .or(`and(sender_id.eq.${profile.id},recipient_id.eq.${selectedConversation.id}),and(sender_id.eq.${selectedConversation.id},recipient_id.eq.${profile.id})`)
          .order('created_at', { ascending: true });

        if (error) throw error;

        // Format messages
        const formattedMessages: Message[] = data?.map(msg => ({
          id: Number(msg.id),
          sender_type: msg.sender_id === profile.id ? userType : (userType === 'client' ? 'therapist' : 'client'),
          sender_name: msg.profiles ? `${msg.profiles.first_name} ${msg.profiles.last_name}` : 'Unknown',
          content: msg.content,
          created_at: msg.created_at,
          is_read: msg.is_read,
          message_type: 'text'
        })) || [];

        setMessages(formattedMessages);
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };

    fetchMessages();
  }, [selectedConversation, userType, user?.id]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation || !user?.id) return;

    try {
      // Get user's profile ID
      const { data: profile } = await supabase
        .from('profiles')
        .select('id')
        .eq('user_id', user.id)
        .single();

      if (!profile) return;

      // Insert new message
      const { error } = await supabase
        .from('messages')
        .insert({
          sender_id: profile.id,
          recipient_id: selectedConversation.id,
          content: newMessage,
          is_read: false
        });

      if (error) throw error;

      // Add message to local state immediately for better UX
      const message: Message = {
        id: Date.now(),
        sender_type: userType,
        sender_name: user?.user_metadata?.first_name + ' ' + user?.user_metadata?.last_name,
        content: newMessage,
        created_at: new Date().toISOString(),
        is_read: false,
        message_type: 'text'
      };

      setMessages([...messages, message]);
      setNewMessage("");

      // Update conversation last message
      setConversations(prev => prev.map(conv => 
        conv.id === selectedConversation.id 
          ? { ...conv, last_message: newMessage, last_message_time: new Date().toISOString() }
          : conv
      ));

      toast({
        title: "Message sent",
        description: "Your message has been delivered successfully."
      });
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const filteredConversations = conversations.filter(conv => {
    const name = userType === 'client' ? conv.therapist_name : conv.client_name;
    const matchesSearch = searchTerm === "" || name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === "all" || 
      (filter === "unread" && conv.unread_count > 0) ||
      (filter === "read" && conv.unread_count === 0);
    
    return matchesSearch && matchesFilter;
  });

  const unreadCount = conversations.reduce((sum, conv) => sum + conv.unread_count, 0);

  if (loading) {
    return (
      <div className="h-[calc(100vh-8rem)] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex">
      {/* Conversations List */}
      <div className="w-1/3 border-r flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Messages</h2>
            <Badge variant="secondary">{unreadCount} unread</Badge>
          </div>
          
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Messages</SelectItem>
                <SelectItem value="unread">Unread</SelectItem>
                <SelectItem value="read">Read</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2">
            {filteredConversations.map((conversation) => {
              const name = conversation.partner_name;
              const specialty = conversation.partner_type === 'therapist' ? 'Therapist' : null;
              const avatar = conversation.partner_avatar;
              
              return (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation)}
                  className={`p-3 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors ${
                    selectedConversation?.id === conversation.id ? 'bg-muted' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={avatar} />
                      <AvatarFallback>
                        {name.split(' ').map((n: string) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium truncate">{name}</h4>
                        <span className="text-xs text-muted-foreground">
                          {formatTime(conversation.last_message_time)}
                        </span>
                      </div>
                      {specialty && (
                        <p className="text-xs text-muted-foreground mb-1">{specialty}</p>
                      )}
                      <p className="text-sm text-muted-foreground truncate">
                        {conversation.last_message}
                      </p>
                      {conversation.unread_count > 0 && (
                        <Badge variant="destructive" className="text-xs mt-1">
                          {conversation.unread_count}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={selectedConversation.partner_avatar} />
                    <AvatarFallback>
                      {selectedConversation.partner_name.split(' ').map((n: string) => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">
                      {selectedConversation.partner_name}
                    </h3>
                    {selectedConversation.partner_type === 'therapist' && (
                      <p className="text-sm text-muted-foreground">Therapist</p>
                    )}
                  </div>
                </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <Video className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender_type === userType ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] ${message.sender_type === userType ? 'order-2' : 'order-1'}`}>
                      <div
                        className={`p-3 rounded-lg ${
                          message.sender_type === userType
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 px-1">
                        {formatTime(message.created_at)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <div className="flex-1 flex gap-2">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Select a conversation</h3>
              <p className="text-muted-foreground">
                Choose a conversation from the list to start messaging
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}