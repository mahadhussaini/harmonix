"use client"

import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react'

interface AudioControlsProps {
  isPlaying: boolean
  onPlayPause: () => void
  currentTime: number
  duration: number
  masterVolume: number
  onVolumeChange: (volume: number) => void
}

export function AudioControls({
  isPlaying,
  onPlayPause,
  currentTime,
  duration,
  masterVolume,
  onVolumeChange
}: AudioControlsProps) {
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = Math.floor(seconds % 60)
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const handleSeek = (value: number[]) => {
    // In a real implementation, this would seek all audio contexts
    console.log('Seeking to:', value[0])
  }

  const handleVolumeChange = (value: number[]) => {
    onVolumeChange(value[0])
  }

  return (
    <div className="space-y-4">
      {/* Timeline */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
        <Slider
          value={[currentTime]}
          onValueChange={handleSeek}
          max={duration || 100}
          step={0.1}
          className="w-full"
        />
      </div>

      {/* Transport Controls */}
      <div className="flex items-center justify-center space-x-2">
        <Button variant="outline" size="icon">
          <SkipBack className="w-4 h-4" />
        </Button>

        <Button
          onClick={onPlayPause}
          size="icon"
          className="h-12 w-12"
          variant="music"
        >
          {isPlaying ? (
            <Pause className="w-6 h-6" />
          ) : (
            <Play className="w-6 h-6 ml-1" />
          )}
        </Button>

        <Button variant="outline" size="icon">
          <SkipForward className="w-4 h-4" />
        </Button>
      </div>

      {/* Master Volume */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon">
          {masterVolume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </Button>
        <Slider
          value={[masterVolume]}
          onValueChange={handleVolumeChange}
          max={1}
          step={0.01}
          className="flex-1"
        />
        <span className="text-sm text-muted-foreground w-12">
          {Math.round(masterVolume * 100)}%
        </span>
      </div>

      {/* Status */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-muted-foreground">Ready</span>
          </div>
          <div className="text-muted-foreground">
            BPM: 120 | Key: C Major
          </div>
        </div>
        <div className="text-muted-foreground">
          {duration > 0 ? `${formatTime(duration)} total` : 'No tracks loaded'}
        </div>
      </div>
    </div>
  )
}
