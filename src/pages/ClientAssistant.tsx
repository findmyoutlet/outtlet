import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Bot, Send, Mic, MicOff, BookOpen, Target, Heart, Brain } from "lucide-react";

interface ClientAssistantProps {
  user: any;
}

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
  type: 'text' | 'suggestion';
}

export function ClientAssistant({ user }: ClientAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: `Hello ${user?.user_metadata?.first_name || 'there'}! I'm your AI therapy assistant. I'm here to help you with coping strategies, mood tracking, and general mental health support. How are you feeling today?`,
      sender: 'assistant',
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const quickSuggestions = [
    { text: "I'm feeling anxious", icon: Brain },
    { text: "Help me relax", icon: Heart },
    { text: "Breathing exercises", icon: Target },
    { text: "Mood tracking", icon: BookOpen }
  ];

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: generateResponse(content),
        sender: 'assistant',
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('anxious') || lowerInput.includes('anxiety')) {
      return "I understand you're feeling anxious. Here's a quick grounding exercise: Name 5 things you can see, 4 things you can touch, 3 things you can hear, 2 things you can smell, and 1 thing you can taste. This can help bring you back to the present moment. Would you like me to guide you through some breathing exercises as well?";
    }
    
    if (lowerInput.includes('sad') || lowerInput.includes('depressed')) {
      return "I'm sorry you're feeling this way. It's important to acknowledge these feelings. Remember that it's okay to not be okay sometimes. Have you tried doing something small that usually brings you joy? Even tiny steps can help. Would you like to talk about what's been weighing on your mind?";
    }
    
    if (lowerInput.includes('stress') || lowerInput.includes('overwhelmed')) {
      return "Feeling overwhelmed is very common. Let's break things down into smaller, manageable pieces. What's the most pressing thing on your mind right now? Sometimes writing down our thoughts can help clarify what we're dealing with.";
    }
    
    if (lowerInput.includes('breathing') || lowerInput.includes('relax')) {
      return "Great choice! Let's do a simple breathing exercise together: Breathe in slowly for 4 counts, hold for 4 counts, then breathe out for 6 counts. Repeat this 4-5 times. Focus on the sensation of your breath. This activates your body's relaxation response.";
    }
    
    return "Thank you for sharing that with me. I'm here to listen and support you. While I can provide coping strategies and general guidance, remember that I'm not a replacement for professional therapy. If you're having thoughts of self-harm, please reach out to your therapist or a crisis helpline immediately. How else can I help you today?";
  };

  const handleQuickSuggestion = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Bot className="h-8 w-8 text-primary" />
          AI Therapy Assistant
        </h1>
        <p className="text-muted-foreground mt-2">
          Your personal mental health companion for 24/7 support and guidance
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Chat Area */}
        <Card className="lg:col-span-3">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8 bg-primary">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  <Bot className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg">AI Assistant</CardTitle>
                <CardDescription>Available 24/7 for support</CardDescription>
              </div>
              <Badge variant="secondary" className="ml-auto">Online</Badge>
            </div>
          </CardHeader>
          
          <CardContent className="p-0">
            <ScrollArea className="h-[500px] p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {message.sender === 'assistant' && (
                      <Avatar className="h-8 w-8 bg-primary">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          <Bot className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <div className={`max-w-[80%] rounded-lg p-3 ${
                      message.sender === 'user' 
                        ? 'bg-primary text-primary-foreground ml-auto' 
                        : 'bg-muted'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                      }`}>
                        {formatTime(message.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex gap-3 justify-start">
                    <Avatar className="h-8 w-8 bg-primary">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        <Bot className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-muted rounded-lg p-3">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
            
            {/* Input Area */}
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Input
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage(newMessage);
                    }
                  }}
                  className="flex-1"
                />
                <Button
                  size="icon"
                  onClick={() => setIsRecording(!isRecording)}
                  variant={isRecording ? "destructive" : "outline"}
                >
                  {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
                <Button onClick={() => handleSendMessage(newMessage)}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions Sidebar */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Help</CardTitle>
            <CardDescription>Common topics I can help with</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {quickSuggestions.map((suggestion, index) => (
              <Button
                key={index}
                variant="outline"
                className="w-full justify-start h-auto p-3"
                onClick={() => handleQuickSuggestion(suggestion.text)}
              >
                <suggestion.icon className="h-4 w-4 mr-2" />
                <span className="text-left">{suggestion.text}</span>
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Disclaimer */}
      <Card className="mt-6 border-amber-200 bg-amber-50">
        <CardContent className="pt-6">
          <div className="flex gap-2 text-amber-800">
            <div className="text-sm">
              <strong>Important:</strong> This AI assistant provides general mental health support and coping strategies. 
              It is not a replacement for professional therapy or medical advice. If you're experiencing a mental health crisis, 
              please contact your therapist, call 988 (Suicide & Crisis Lifeline), or seek immediate professional help.
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}