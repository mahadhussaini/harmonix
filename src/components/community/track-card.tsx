"use client"

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Play, Heart, MessageCircle, Share, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Track {
  id: string
  title: string
  artist: string
  avatar: string
  cover: string
  duration: string
  plays: number
  likes: number
  genre: string
  isPlaying: boolean
  collaborators: string[]
}

interface TrackCardProps {
  track: Track
}

export function TrackCard({ track }: TrackCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [isPlaying, setIsPlaying] = useState(track.isPlaying)

  const handlePlay = () => {
    setIsPlaying(!isPlaying)
    // In a real implementation, this would control audio playback
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
  }

  return (
    <div className="bg-card border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
      {/* Cover Art */}
      <div className="relative aspect-square bg-muted">
        <Image
          src={track.cover}
          alt={track.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
          <Button
            onClick={handlePlay}
            size="icon"
            className="w-12 h-12 rounded-full"
            variant="music"
          >
            <Play className={cn("w-6 h-6", isPlaying && "ml-1")} />
          </Button>
        </div>
        <div className="absolute top-2 right-2">
          <Badge variant="secondary">{track.genre}</Badge>
        </div>
      </div>

      {/* Track Info */}
      <div className="p-4">
        <div className="flex items-center space-x-2 mb-2">
          <Avatar className="w-6 h-6">
            <AvatarImage src={track.avatar} alt={track.artist} />
            <AvatarFallback>{track.artist[0]}</AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground truncate">
            {track.artist}
          </span>
          {track.collaborators.length > 0 && (
            <div className="flex items-center text-xs text-muted-foreground">
              <Users className="w-3 h-3 mr-1" />
              +{track.collaborators.length}
            </div>
          )}
        </div>

        <h3 className="font-medium text-sm mb-1 truncate">{track.title}</h3>

        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
          <span>{track.duration}</span>
          <span>{track.plays.toLocaleString()} plays</span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={cn("gap-1", isLiked && "text-red-500")}
            >
              <Heart className={cn("w-3 h-3", isLiked && "fill-current")} />
              {track.likes}
            </Button>
            <Button variant="ghost" size="sm" className="gap-1">
              <MessageCircle className="w-3 h-3" />
              12
            </Button>
          </div>
          <Button variant="ghost" size="sm">
            <Share className="w-3 h-3" />
          </Button>
        </div>
      </div>
    </div>
  )
}
