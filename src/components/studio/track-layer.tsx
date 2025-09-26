"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Volume2, VolumeX, Headphones, Trash2, Play, Pause } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AudioTrack {
  id: string
  name: string
  file: File
  url: string
  duration: number
  volume: number
  muted: boolean
  solo: boolean
}

interface TrackLayerProps {
  track: AudioTrack
  index: number
  onUpdate: (trackId: string, updates: Partial<AudioTrack>) => void
  onRemove: (trackId: string) => void
}

export function TrackLayer({ track, index, onUpdate, onRemove }: TrackLayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  const handleVolumeChange = (value: number[]) => {
    onUpdate(track.id, { volume: value[0] })
  }

  const handleMuteToggle = () => {
    onUpdate(track.id, { muted: !track.muted })
  }

  const handleSoloToggle = () => {
    onUpdate(track.id, { solo: !track.solo })
  }

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = Math.floor(seconds % 60)
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  return (
    <div className="flex items-center space-x-4 p-4 bg-card border rounded-lg">
      {/* Track Number */}
      <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-sm font-medium">
        {index + 1}
      </div>

      {/* Track Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-medium truncate">{track.name}</h3>
        <p className="text-sm text-muted-foreground">
          Duration: {formatDuration(track.duration)}
        </p>
      </div>

      {/* Waveform Preview */}
      <div className="flex-1 h-12 bg-muted/50 rounded relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded">
          {/* Simplified waveform visualization */}
          <div className="flex items-end justify-between h-full px-2">
            {Array.from({ length: 50 }, (_, i) => (
              <div
                key={i}
                className="bg-primary/60 w-1 rounded-sm"
                style={{
                  height: `${Math.random() * 100}%`,
                  animationDelay: `${i * 0.1}s`
                }}
              />
            ))}
          </div>
        </div>

        {/* Playhead indicator */}
        <div className="absolute top-0 bottom-0 w-0.5 bg-primary left-1/4" />
      </div>

      {/* Volume Control */}
      <div className="flex items-center space-x-2 min-w-[120px]">
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "h-8 w-8",
            track.muted && "text-destructive"
          )}
          onClick={handleMuteToggle}
        >
          {track.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </Button>

        <Slider
          value={[track.volume]}
          onValueChange={handleVolumeChange}
          max={1}
          step={0.01}
          className="flex-1"
        />

        <span className="text-xs text-muted-foreground w-8">
          {Math.round(track.volume * 100)}
        </span>
      </div>

      {/* Solo Button */}
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          "h-8 w-8",
          track.solo && "bg-yellow-500 text-yellow-900"
        )}
        onClick={handleSoloToggle}
      >
        <Headphones className="w-4 h-4" />
      </Button>

      {/* Play/Pause */}
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        onClick={() => setIsPlaying(!isPlaying)}
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </Button>

      {/* Remove */}
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-destructive hover:text-destructive"
        onClick={() => onRemove(track.id)}
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  )
}
