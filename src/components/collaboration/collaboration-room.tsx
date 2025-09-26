"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  MessageCircle,
  Share,
  Users,
  Settings,
  Music,
  Play,
  Pause
} from 'lucide-react'
import { ChatPanel } from './chat-panel'

interface Session {
  id: string
  name: string
  participants: number
  host: string
  genre: string
  isLive: boolean
}

interface CollaborationRoomProps {
  session: Session
  onLeave: () => void
}

const participants = [
  { id: '1', name: 'Alex Johnson', role: 'Host', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', isMuted: false, isVideoOn: true },
  { id: '2', name: 'Sarah Chen', role: 'Vocalist', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face', isMuted: false, isVideoOn: true },
  { id: '3', name: 'Mike Davis', role: 'Guitarist', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', isMuted: true, isVideoOn: false }
]

export function CollaborationRoom({ session, onLeave }: CollaborationRoomProps) {
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showChat, setShowChat] = useState(false)

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <div className="bg-card border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={onLeave}>
              ← Back
            </Button>
            <div>
              <h1 className="text-xl font-semibold">{session.name}</h1>
              <p className="text-sm text-muted-foreground">
                {session.participants} participants • {session.genre}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              LIVE
            </Badge>
            <Button variant="ghost" size="icon">
              <Share className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Video Grid */}
          <div className="flex-1 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 h-full">
              {participants.map((participant) => (
                <Card key={participant.id} className="relative overflow-hidden">
                  <div className="aspect-video bg-muted flex items-center justify-center">
                    {participant.isVideoOn ? (
                      <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                        <Avatar className="w-16 h-16">
                          <AvatarImage src={participant.avatar} alt={participant.name} />
                          <AvatarFallback>{participant.name[0]}</AvatarFallback>
                        </Avatar>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Avatar className="w-16 h-16 mx-auto mb-2">
                          <AvatarImage src={participant.avatar} alt={participant.name} />
                          <AvatarFallback>{participant.name[0]}</AvatarFallback>
                        </Avatar>
                        <p className="text-sm text-muted-foreground">Camera off</p>
                      </div>
                    )}
                  </div>

                  {/* Participant Info */}
                  <div className="absolute bottom-2 left-2 right-2">
                    <div className="bg-black/50 rounded p-2 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-white text-sm font-medium">{participant.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          {participant.role}
                        </Badge>
                      </div>
                      {participant.isMuted && <MicOff className="w-4 h-4 text-red-400" />}
                    </div>
                  </div>
                </Card>
              ))}

              {/* Shared Screen Placeholder */}
              <Card className="relative overflow-hidden">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <div className="text-center">
                    <Music className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Screen Share</p>
                    <p className="text-xs text-muted-foreground">No one sharing</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Transport Controls */}
          <div className="border-t p-4">
            <div className="flex items-center justify-center space-x-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>

              <div className="flex items-center space-x-2">
                <Button
                  variant={isMuted ? "destructive" : "outline"}
                  size="icon"
                  onClick={() => setIsMuted(!isMuted)}
                >
                  {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </Button>

                <Button
                  variant={!isVideoOn ? "destructive" : "outline"}
                  size="icon"
                  onClick={() => setIsVideoOn(!isVideoOn)}
                >
                  {isVideoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                </Button>
              </div>

              <Button variant="destructive" size="icon" onClick={onLeave}>
                <PhoneOff className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Chat Panel */}
        {showChat && (
          <div className="w-80 border-l">
            <ChatPanel onClose={() => setShowChat(false)} />
          </div>
        )}

        {/* Chat Toggle */}
        {!showChat && (
          <div className="w-16 border-l flex flex-col items-center py-4 space-y-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowChat(true)}
              className="relative"
            >
              <MessageCircle className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
            </Button>
            <Button variant="ghost" size="icon">
              <Users className="w-5 h-5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
