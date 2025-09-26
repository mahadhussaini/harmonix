"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Users,
  Music
} from 'lucide-react'
import { CollaborationRoom } from '@/components/collaboration/collaboration-room'

interface Session {
  id: string
  name: string
  participants: number
  host: string
  genre: string
  isLive: boolean
}

const activeSessions: Session[] = [
  {
    id: '1',
    name: 'Summer Vibes Jam',
    participants: 3,
    host: 'Alex Johnson',
    genre: 'Electronic',
    isLive: true
  },
  {
    id: '2',
    name: 'Rock Anthem Session',
    participants: 5,
    host: 'Sarah Chen',
    genre: 'Rock',
    isLive: true
  }
]

export default function CollaborationPage() {
  const [selectedSession, setSelectedSession] = useState<Session | null>(null)

  const handleJoinSession = (session: Session) => {
    setSelectedSession(session)
  }

  if (selectedSession) {
    return (
      <CollaborationRoom
        session={selectedSession}
        onLeave={() => setSelectedSession(null)}
      />
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Collaboration</h1>
        <p className="text-muted-foreground mt-2">
          Join live jam sessions and work together on music
        </p>
      </div>

      {/* Active Sessions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {activeSessions.map((session) => (
          <Card key={session.id} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                    <Music className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium">{session.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      Hosted by {session.host}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm text-green-600">LIVE</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Badge variant="outline" className="gap-1">
                    <Users className="w-3 h-3" />
                    {session.participants}
                  </Badge>
                  <Badge variant="secondary">{session.genre}</Badge>
                </div>
                <Button
                  onClick={() => handleJoinSession(session)}
                  variant="music"
                >
                  Join Session
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Join */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Join</CardTitle>
          <CardDescription>
            Enter a room code to join a private session
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-2">
            <Input
              placeholder="Enter room code..."
              className="flex-1"
            />
            <Button variant="outline">Join</Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Collaborators */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Collaborators</CardTitle>
          <CardDescription>
            People you&apos;ve worked with recently
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Alex Johnson', role: 'Producer', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
              { name: 'Sarah Chen', role: 'Vocalist', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face' },
              { name: 'Mike Davis', role: 'Guitarist', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
              { name: 'Emma Wilson', role: 'Drummer', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' }
            ].map((collaborator, index) => (
              <div key={index} className="text-center">
                <Avatar className="w-16 h-16 mx-auto mb-2">
                  <AvatarImage src={collaborator.avatar} alt={collaborator.name} />
                  <AvatarFallback>{collaborator.name[0]}</AvatarFallback>
                </Avatar>
                <h4 className="font-medium text-sm">{collaborator.name}</h4>
                <p className="text-xs text-muted-foreground">{collaborator.role}</p>
                <Button size="sm" variant="outline" className="mt-2 w-full">
                  Invite
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
