import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  PhoneOff, 
  Users, 
  Settings,
  Monitor,
  MessageCircle,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Camera,
  CameraOff
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface VideoCallInterfaceProps {
  userType: 'client' | 'therapist';
  callType: 'session' | 'consultation';
  onEndCall?: () => void;
}

interface Participant {
  id: number;
  name: string;
  avatar: string;
  isHost: boolean;
  isMuted: boolean;
  isVideoOn: boolean;
}

export default function VideoCallInterface({ 
  userType, 
  callType = 'session',
  onEndCall 
}: VideoCallInterfaceProps) {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);
  const [sessionTime, setSessionTime] = useState(0);
  const [callQuality, setCallQuality] = useState<'excellent' | 'good' | 'fair' | 'poor'>('excellent');

  const { toast } = useToast();

  // Mock participants
  const participants: Participant[] = userType === 'client' 
    ? [
        {
          id: 1,
          name: 'Dr. Sarah Johnson',
          avatar: '/placeholder.svg',
          isHost: true,
          isMuted: false,
          isVideoOn: true
        },
        {
          id: 2,
          name: 'You',
          avatar: '/placeholder.svg',
          isHost: false,
          isMuted: !isMicOn,
          isVideoOn: isVideoOn
        }
      ]
    : [
        {
          id: 1,
          name: 'John D.',
          avatar: '/placeholder.svg',
          isHost: false,
          isMuted: false,
          isVideoOn: true
        },
        {
          id: 2,
          name: 'You (Dr. Johnson)',
          avatar: '/placeholder.svg',
          isHost: true,
          isMuted: !isMicOn,
          isVideoOn: isVideoOn
        }
      ];

  // Session timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Simulate call quality changes
  useEffect(() => {
    const qualityTimer = setInterval(() => {
      const qualities: Array<'excellent' | 'good' | 'fair' | 'poor'> = ['excellent', 'good', 'fair'];
      const randomQuality = qualities[Math.floor(Math.random() * qualities.length)];
      setCallQuality(randomQuality);
    }, 10000);

    return () => clearInterval(qualityTimer);
  }, []);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn);
    toast({
      title: isVideoOn ? "Camera turned off" : "Camera turned on",
      description: isVideoOn ? "Your video is now disabled" : "Your video is now enabled"
    });
  };

  const toggleMic = () => {
    setIsMicOn(!isMicOn);
    toast({
      title: isMicOn ? "Microphone muted" : "Microphone unmuted",
      description: isMicOn ? "You are now muted" : "You can now be heard"
    });
  };

  const toggleSpeaker = () => {
    setIsSpeakerOn(!isSpeakerOn);
    toast({
      title: isSpeakerOn ? "Speaker muted" : "Speaker unmuted",
      description: isSpeakerOn ? "Audio output disabled" : "Audio output enabled"
    });
  };

  const handleEndCall = () => {
    if (onEndCall) {
      onEndCall();
    }
    toast({
      title: "Session ended",
      description: `Your ${callType} session has ended. Duration: ${formatTime(sessionTime)}`
    });
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'text-green-500';
      case 'good': return 'text-yellow-500';
      case 'fair': return 'text-orange-500';
      case 'poor': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className={`flex flex-col h-full bg-background ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-card border-b">
        <div className="flex items-center space-x-4">
          <Badge variant="secondary" className="capitalize">
            {callType} Session
          </Badge>
          <div className="text-sm text-muted-foreground">
            Duration: {formatTime(sessionTime)}
          </div>
          <Badge 
            variant="outline" 
            className={`text-xs ${getQualityColor(callQuality)}`}
          >
            {callQuality.toUpperCase()}
          </Badge>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setShowParticipants(!showParticipants)}
          >
            <Users className="h-4 w-4 mr-2" />
            {participants.length}
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setIsFullscreen(!isFullscreen)}
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Video Area */}
      <div className="flex-1 relative bg-black">
        {/* Main video (other participant) */}
        <div className="absolute inset-0 flex items-center justify-center">
          {participants.find(p => !p.name.includes('You'))?.isVideoOn ? (
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <div className="text-center text-white">
                <Avatar className="h-32 w-32 mx-auto mb-4">
                  <AvatarImage src={participants.find(p => !p.name.includes('You'))?.avatar} />
                  <AvatarFallback className="text-4xl">
                    {participants.find(p => !p.name.includes('You'))?.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <p className="text-xl font-medium">
                  {participants.find(p => !p.name.includes('You'))?.name}
                </p>
                <p className="text-sm opacity-75">Video call in progress</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center text-white">
              <CameraOff className="h-16 w-16 mb-4 opacity-50" />
              <p className="text-lg">Camera is off</p>
            </div>
          )}
        </div>

        {/* Picture-in-picture (self) */}
        <Card className="absolute top-4 right-4 w-48 h-36 overflow-hidden">
          <CardContent className="p-0 h-full bg-gradient-to-br from-secondary/20 to-primary/20">
            {isVideoOn ? (
              <div className="h-full flex items-center justify-center text-white">
                <div className="text-center">
                  <Avatar className="h-16 w-16 mx-auto mb-2">
                    <AvatarImage src={participants.find(p => p.name.includes('You'))?.avatar} />
                    <AvatarFallback>You</AvatarFallback>
                  </Avatar>
                  <p className="text-sm">You</p>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <CameraOff className="h-8 w-8 mx-auto mb-2" />
                  <p className="text-xs">Camera off</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Participants sidebar */}
        {showParticipants && (
          <Card className="absolute top-4 left-4 w-64">
            <CardContent className="p-4">
              <h3 className="font-medium mb-3">Participants ({participants.length})</h3>
              <div className="space-y-2">
                {participants.map((participant) => (
                  <div key={participant.id} className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={participant.avatar} />
                      <AvatarFallback className="text-xs">
                        {participant.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{participant.name}</p>
                      {participant.isHost && (
                        <Badge variant="secondary" className="text-xs">Host</Badge>
                      )}
                    </div>
                    <div className="flex space-x-1">
                      {participant.isMuted ? (
                        <MicOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Mic className="h-4 w-4 text-green-500" />
                      )}
                      {participant.isVideoOn ? (
                        <Video className="h-4 w-4 text-green-500" />
                      ) : (
                        <VideoOff className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Control Bar */}
      <div className="bg-card border-t p-4">
        <div className="flex justify-center items-center space-x-4">
          {/* Left controls */}
          <div className="flex space-x-2">
            <Button
              variant={isMicOn ? "secondary" : "destructive"}
              size="icon"
              onClick={toggleMic}
            >
              {isMicOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
            </Button>
            
            <Button
              variant={isVideoOn ? "secondary" : "destructive"}
              size="icon"
              onClick={toggleVideo}
            >
              {isVideoOn ? <Camera className="h-4 w-4" /> : <CameraOff className="h-4 w-4" />}
            </Button>
          </div>

          {/* Center controls */}
          <div className="flex space-x-2">
            <Button
              variant="destructive"
              onClick={handleEndCall}
              className="px-6"
            >
              <PhoneOff className="h-4 w-4 mr-2" />
              End Call
            </Button>
          </div>

          {/* Right controls */}
          <div className="flex space-x-2">
            <Button
              variant={isSpeakerOn ? "secondary" : "outline"}
              size="icon"
              onClick={toggleSpeaker}
            >
              {isSpeakerOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </Button>
            
            <Button variant="ghost" size="icon">
              <MessageCircle className="h-4 w-4" />
            </Button>
            
            <Button variant="ghost" size="icon">
              <Monitor className="h-4 w-4" />
            </Button>
            
            <Button variant="ghost" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {/* Session info */}
        <div className="mt-4 text-center text-sm text-muted-foreground">
          <p>
            {userType === 'client' 
              ? `Therapy session with ${participants.find(p => !p.name.includes('You'))?.name}`
              : `Session with ${participants.find(p => !p.name.includes('You'))?.name}`
            }
          </p>
          <p>Secure, encrypted connection • {formatTime(sessionTime)}</p>
        </div>
      </div>
    </div>
  );
}