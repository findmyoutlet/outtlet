import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { 
  Send, 
  Paperclip, 
  Smile, 
  Phone, 
  Video, 
  MoreVertical,
  Clock,
  CheckCheck,
  Mic,
  MicOff,
  Image,
  FileText
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: number;
  sender: string;
  message: string;
  timestamp: string;
  isTherapist?: boolean;
  isRead?: boolean;
  type?: 'text' | 'image' | 'file' | 'voice';
  duration?: string;
}

interface Contact {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline: boolean;
  isTherapist?: boolean;
}

interface MessagingInterfaceProps {
  userType: 'client' | 'therapist';
}

export default function MessagingInterface({ userType }: MessagingInterfaceProps) {
  const [selectedContact, setSelectedContact] = useState<number | null>(1);
  const [newMessage, setNewMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: userType === 'client' ? 'Dr. Sarah Johnson' : 'John D.',
      message: 'Hi! How are you feeling today? Remember to practice the breathing exercises we discussed.',
      timestamp: '10:30 AM',
      isTherapist: userType === 'client',
      isRead: true,
      type: 'text'
    },
    {
      id: 2,
      sender: userType === 'client' ? 'You' : 'Dr. Sarah Johnson',
      message: "I've been doing much better. The techniques are really helping!",
      timestamp: '10:32 AM',
      isTherapist: userType === 'therapist',
      isRead: true,
      type: 'text'
    },
    {
      id: 3,
      sender: userType === 'client' ? 'Dr. Sarah Johnson' : 'John D.',
      message: "That's wonderful to hear! Let's continue building on this progress in our next session.",
      timestamp: '10:35 AM',
      isTherapist: userType === 'client',
      isRead: true,
      type: 'text'
    }
  ]);

  const contacts: Contact[] = userType === 'client' 
    ? [
        {
          id: 1,
          name: 'Dr. Sarah Johnson',
          avatar: '/placeholder.svg',
          lastMessage: 'That\'s wonderful to hear!',
          lastMessageTime: '10:35 AM',
          unreadCount: 0,
          isOnline: true,
          isTherapist: true
        },
        {
          id: 2,
          name: 'Support Team',
          avatar: '/placeholder.svg',
          lastMessage: 'Your insurance claim has been processed',
          lastMessageTime: 'Yesterday',
          unreadCount: 1,
          isOnline: false,
          isTherapist: false
        }
      ]
    : [
        {
          id: 1,
          name: 'John D.',
          avatar: '/placeholder.svg',
          lastMessage: 'I\'ve been doing much better',
          lastMessageTime: '10:32 AM',
          unreadCount: 0,
          isOnline: true,
          isTherapist: false
        },
        {
          id: 2,
          name: 'Sarah M.',
          avatar: '/placeholder.svg',
          lastMessage: 'Thank you for the session notes',
          lastMessageTime: '9:45 AM',
          unreadCount: 2,
          isOnline: false,
          isTherapist: false
        },
        {
          id: 3,
          name: 'Mike R.',
          avatar: '/placeholder.svg',
          lastMessage: 'Looking forward to our next meeting',
          lastMessageTime: 'Yesterday',
          unreadCount: 0,
          isOnline: true,
          isTherapist: false
        }
      ];

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Mock real-time message simulation
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.1 && selectedContact) { // 10% chance every 3 seconds
        const selectedContactData = contacts.find(c => c.id === selectedContact);
        if (selectedContactData) {
          const newMsg: Message = {
            id: Date.now(),
            sender: selectedContactData.name,
            message: "This is a simulated real-time message!",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isTherapist: selectedContactData.isTherapist,
            isRead: false,
            type: 'text'
          };
          setMessages(prev => [...prev, newMsg]);
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedContact, contacts]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedContact) return;

    const message: Message = {
      id: Date.now(),
      sender: 'You',
      message: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isTherapist: userType === 'therapist',
      isRead: false,
      type: 'text'
    };

    setMessages(prev => [...prev, message]);
    setNewMessage("");

    toast({
      title: "Message sent",
      description: "Your message has been delivered successfully.",
    });
  };

  const startVoiceRecording = () => {
    setIsRecording(true);
    toast({
      title: "Voice recording started",
      description: "Speak your message now...",
    });
  };

  const stopVoiceRecording = () => {
    setIsRecording(false);
    const voiceMessage: Message = {
      id: Date.now(),
      sender: 'You',
      message: 'Voice message',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isTherapist: userType === 'therapist',
      isRead: false,
      type: 'voice',
      duration: '0:15'
    };

    setMessages(prev => [...prev, voiceMessage]);
    toast({
      title: "Voice message sent",
      description: "Your voice message has been sent successfully.",
    });
  };

  const selectedContactData = contacts.find(c => c.id === selectedContact);

  return (
    <div className="flex h-[600px] bg-background border rounded-lg overflow-hidden">
      {/* Contacts Sidebar */}
      <div className="w-1/3 bg-card border-r">
        <div className="p-4 border-b">
          <h3 className="font-semibold text-lg">Messages</h3>
          <p className="text-sm text-muted-foreground">
            {userType === 'client' ? 'Chat with your care team' : 'Client communications'}
          </p>
        </div>
        
        <ScrollArea className="h-[calc(600px-80px)]">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              onClick={() => setSelectedContact(contact.id)}
              className={`p-4 cursor-pointer hover:bg-accent/50 transition-colors ${
                selectedContact === contact.id ? 'bg-accent/30 border-l-4 border-primary' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={contact.avatar} />
                    <AvatarFallback>{contact.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  {contact.isOnline && (
                    <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 border-2 border-background rounded-full"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <p className="font-medium truncate">{contact.name}</p>
                    <p className="text-xs text-muted-foreground">{contact.lastMessageTime}</p>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{contact.lastMessage}</p>
                  {contact.isTherapist && (
                    <Badge variant="secondary" className="text-xs mt-1">Therapist</Badge>
                  )}
                </div>
                
                {contact.unreadCount > 0 && (
                  <Badge className="h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {contact.unreadCount}
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedContactData ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b bg-card flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={selectedContactData.avatar} />
                  <AvatarFallback>{selectedContactData.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{selectedContactData.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {selectedContactData.isOnline ? 'Online' : 'Last seen recently'}
                  </p>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button variant="ghost" size="icon">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Video className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'You' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] ${message.sender === 'You' ? 'order-2' : 'order-1'}`}>
                      <div
                        className={`p-3 rounded-lg ${
                          message.sender === 'You'
                            ? 'bg-primary text-primary-foreground ml-2'
                            : 'bg-muted mr-2'
                        }`}
                      >
                        {message.type === 'voice' ? (
                          <div className="flex items-center space-x-2">
                            <Mic className="h-4 w-4" />
                            <span className="text-sm">{message.message}</span>
                            <span className="text-xs opacity-70">{message.duration}</span>
                          </div>
                        ) : (
                          <p className="text-sm">{message.message}</p>
                        )}
                      </div>
                      
                      <div className={`flex items-center mt-1 text-xs text-muted-foreground ${
                        message.sender === 'You' ? 'justify-end' : 'justify-start'
                      }`}>
                        <Clock className="h-3 w-3 mr-1" />
                        <span>{message.timestamp}</span>
                        {message.sender === 'You' && (
                          <CheckCheck className={`h-3 w-3 ml-1 ${message.isRead ? 'text-primary' : ''}`} />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t bg-card">
              <div className="flex items-end space-x-2">
                <Button variant="ghost" size="icon" className="mb-1">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="mb-1">
                  <Image className="h-4 w-4" />
                </Button>
                
                <div className="flex-1">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="resize-none"
                  />
                </div>
                
                <Button
                  variant="ghost"
                  size="icon"
                  className={`mb-1 ${isRecording ? 'text-red-500' : ''}`}
                  onMouseDown={startVoiceRecording}
                  onMouseUp={stopVoiceRecording}
                  onMouseLeave={stopVoiceRecording}
                >
                  {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
                
                <Button onClick={handleSendMessage} className="mb-1">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-muted/10">
            <div className="text-center">
              <p className="text-muted-foreground">Select a conversation to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}