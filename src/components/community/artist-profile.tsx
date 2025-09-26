"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { UserPlus, UserMinus, Music, Users, MessageCircle } from 'lucide-react'

interface Artist {
  id: string
  name: string
  avatar: string
  role: string
  followers: number
  tracks: number
  genres: string[]
  isFollowing: boolean
}

interface ArtistProfileProps {
  artist: Artist
}

export function ArtistProfile({ artist }: ArtistProfileProps) {
  const [isFollowing, setIsFollowing] = useState(artist.isFollowing)

  const handleFollow = () => {
    setIsFollowing(!isFollowing)
  }

  return (
    <div className="bg-card border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center space-x-4 mb-4">
        <Avatar className="w-16 h-16">
          <AvatarImage src={artist.avatar} alt={artist.name} />
          <AvatarFallback>{artist.name[0]}</AvatarFallback>
        </Avatar>

        <div className="flex-1">
          <h3 className="font-medium">{artist.name}</h3>
          <p className="text-sm text-muted-foreground">{artist.role}</p>
          <div className="flex items-center space-x-4 mt-1">
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              <Users className="w-3 h-3" />
              <span>{artist.followers.toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              <Music className="w-3 h-3" />
              <span>{artist.tracks} tracks</span>
            </div>
          </div>
        </div>

        <Button
          onClick={handleFollow}
          variant={isFollowing ? "outline" : "music"}
          size="sm"
          className="gap-1"
        >
          {isFollowing ? (
            <>
              <UserMinus className="w-3 h-3" />
              Following
            </>
          ) : (
            <>
              <UserPlus className="w-3 h-3" />
              Follow
            </>
          )}
        </Button>
      </div>

      {/* Genres */}
      <div className="flex flex-wrap gap-1 mb-4">
        {artist.genres.map((genre) => (
          <Badge key={genre} variant="secondary" className="text-xs">
            {genre}
          </Badge>
        ))}
      </div>

      {/* Actions */}
      <div className="flex space-x-2">
        <Button variant="outline" size="sm" className="flex-1 gap-1">
          <Music className="w-3 h-3" />
          View Tracks
        </Button>
        <Button variant="outline" size="sm" className="gap-1">
          <MessageCircle className="w-3 h-3" />
          Message
        </Button>
      </div>
    </div>
  )
}
