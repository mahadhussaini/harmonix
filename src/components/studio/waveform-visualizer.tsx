"use client"

import { useEffect, useRef } from 'react'
import WaveSurfer from 'wavesurfer.js'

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

interface WaveformVisualizerProps {
  tracks: AudioTrack[]
  currentTime: number
  isPlaying: boolean
}

export function WaveformVisualizer({ tracks, currentTime, isPlaying }: WaveformVisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const waveSurferRef = useRef<WaveSurfer | null>(null)

  useEffect(() => {
    if (!containerRef.current || tracks.length === 0) return

    // Create a combined audio buffer from all tracks
    // In a real implementation, this would mix all tracks
    const primaryTrack = tracks[0]

    if (waveSurferRef.current) {
      waveSurferRef.current.destroy()
    }

    waveSurferRef.current = WaveSurfer.create({
      container: containerRef.current,
      waveColor: 'rgba(147, 51, 234, 0.6)',
      progressColor: 'rgba(236, 72, 153, 0.8)',
      cursorColor: 'rgba(147, 51, 234, 1)',
      barWidth: 2,
      barRadius: 1,
      height: 120,
      normalize: true,
      backend: 'WebAudio'
    })

    waveSurferRef.current.load(primaryTrack.url)

    waveSurferRef.current.on('ready', () => {
      if (isPlaying) {
        waveSurferRef.current?.play()
      }
    })

    return () => {
      if (waveSurferRef.current) {
        waveSurferRef.current.destroy()
        waveSurferRef.current = null
      }
    }
  }, [tracks, isPlaying])

  useEffect(() => {
    if (waveSurferRef.current && currentTime >= 0) {
      waveSurferRef.current.seekTo(currentTime / (waveSurferRef.current.getDuration() || 1))
    }
  }, [currentTime])

  if (tracks.length === 0) {
    return (
      <div className="h-32 bg-muted/30 rounded-lg flex items-center justify-center text-muted-foreground">
        No tracks to visualize
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Main Waveform */}
      <div
        ref={containerRef}
        className="waveform-container rounded-lg overflow-hidden"
      />

      {/* Track Labels */}
      <div className="flex justify-between text-xs text-muted-foreground px-2">
        {tracks.map((track, index) => (
          <div key={track.id} className="flex items-center space-x-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{
                backgroundColor: `hsl(${index * 60}, 70%, 50%)`
              }}
            />
            <span className="truncate max-w-[100px]">{track.name}</span>
          </div>
        ))}
      </div>

      {/* Visual Indicators */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span>Active</span>
          </div>
          <div>
            Tracks: {tracks.length} | Duration: {Math.max(...tracks.map(t => t.duration)).toFixed(1)}s
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-purple-500/20 rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-purple-500 rounded-full" />
          </div>
          <span>Playhead</span>
        </div>
      </div>
    </div>
  )
}
