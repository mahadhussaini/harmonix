"use client"

import { useState, useRef, useCallback, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Upload, Volume2, Mic, Save, Download, Music, Settings } from 'lucide-react'
import { TrackLayer } from '@/components/studio/track-layer'
import { WaveformVisualizer } from '@/components/studio/waveform-visualizer'
import { AudioControls } from '@/components/studio/audio-controls'
import { EffectsPanel } from '@/components/studio/effects-panel'
import { MIDIPanel } from '@/components/studio/midi-panel'
import { AudioEffectsProcessor, AudioEffect } from '@/lib/audio-effects'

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

export default function StudioPage() {
  const [tracks, setTracks] = useState<AudioTrack[]>([])
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime] = useState(0)
  const [masterVolume, setMasterVolume] = useState(0.8)
  const [effectsProcessor, setEffectsProcessor] = useState<AudioEffectsProcessor | null>(null)
  const [activeTab, setActiveTab] = useState('tracks')
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Initialize audio effects processor
  useEffect(() => {
    const initializeAudio = async () => {
      try {
        const processor = new AudioEffectsProcessor()
        await processor.initialize()
        setEffectsProcessor(processor)
      } catch (error) {
        console.error('Failed to initialize audio system:', error)
        // Could show a user-friendly error message here
      }
    }

    initializeAudio()
  }, [])

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    Array.from(files).forEach((file) => {
      if (file.type.startsWith('audio/')) {
        const url = URL.createObjectURL(file)
        const audio = new Audio(url)

        audio.onloadedmetadata = () => {
          const newTrack: AudioTrack = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            name: file.name,
            file,
            url,
            duration: audio.duration,
            volume: 0.8,
            muted: false,
            solo: false
          }

          setTracks(prev => [...prev, newTrack])
        }
      }
    })
  }, [])

  const handleTrackUpdate = (trackId: string, updates: Partial<AudioTrack>) => {
    setTracks(prev => prev.map(track =>
      track.id === trackId ? { ...track, ...updates } : track
    ))
  }

  const handleRemoveTrack = (trackId: string) => {
    setTracks(prev => prev.filter(track => track.id !== trackId))
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
    // In a real implementation, this would control all audio contexts
  }

  const handleExport = () => {
    // Mock export functionality
    console.log('Exporting project with', tracks.length, 'tracks')
  }

  const handleSave = () => {
    // Mock save functionality
    console.log('Saving project...')
  }

  // Effects handlers
  const handleEffectAdd = (effect: AudioEffect) => {
    console.log('Added effect:', effect)
  }

  const handleEffectUpdate = (effectId: string, parameters: Record<string, number>) => {
    console.log('Updated effect:', effectId, parameters)
  }

  const handleEffectRemove = (effectId: string) => {
    console.log('Removed effect:', effectId)
  }

  const handleEffectToggle = (effectId: string) => {
    console.log('Toggled effect:', effectId)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Studio</h1>
          <p className="text-muted-foreground mt-2">
            Build your tracks with professional audio tools
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={handleSave}>
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          <Button variant="music" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Transport Controls */}
      <Card>
        <CardContent className="p-3 lg:p-4">
          <AudioControls
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            currentTime={currentTime}
            duration={tracks.length > 0 ? Math.max(...tracks.map(t => t.duration)) : 0}
            masterVolume={masterVolume}
            onVolumeChange={setMasterVolume}
          />
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 h-auto">
          <TabsTrigger value="tracks" className="gap-1 lg:gap-2 text-xs lg:text-sm">
            <Music className="w-3 h-3 lg:w-4 lg:h-4" />
            <span className="hidden sm:inline">Tracks</span>
          </TabsTrigger>
          <TabsTrigger value="effects" className="gap-1 lg:gap-2 text-xs lg:text-sm">
            <Settings className="w-3 h-3 lg:w-4 lg:h-4" />
            <span className="hidden sm:inline">Effects</span>
          </TabsTrigger>
          <TabsTrigger value="midi" className="gap-1 lg:gap-2 text-xs lg:text-sm">
            <Volume2 className="w-3 h-3 lg:w-4 lg:h-4" />
            <span className="hidden sm:inline">MIDI</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="tracks" className="space-y-4 lg:space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6">
            {/* Track List */}
            <div className="xl:col-span-2 space-y-3 lg:space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Tracks ({tracks.length})</CardTitle>
                  <CardDescription>
                    Layer your audio files and adjust their properties
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {tracks.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <Music className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No tracks yet. Upload some audio files to get started.</p>
                    </div>
                  ) : (
                    tracks.map((track, index) => (
                      <TrackLayer
                        key={track.id}
                        track={track}
                        index={index}
                        onUpdate={handleTrackUpdate}
                        onRemove={handleRemoveTrack}
                      />
                    ))
                  )}
                </CardContent>
              </Card>

              {/* Waveform Visualizer */}
              {tracks.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Waveform</CardTitle>
                    <CardDescription>
                      Visual representation of your mixed audio
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <WaveformVisualizer
                      tracks={tracks}
                      currentTime={currentTime}
                      isPlaying={isPlaying}
                    />
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Upload */}
              <Card>
                <CardHeader>
                  <CardTitle>Add Tracks</CardTitle>
                  <CardDescription>
                    Upload audio files to your project
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="audio/*"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full"
                    variant="outline"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Audio Files
                  </Button>

                  <div className="text-sm text-muted-foreground">
                    Supported formats: MP3, WAV, FLAC, M4A
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Mic className="w-4 h-4 mr-2" />
                    Record New Track
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-start"
                    onClick={() => setActiveTab('effects')}
                  >
                    <Volume2 className="w-4 h-4 mr-2" />
                    Add Effect
                  </Button>
                </CardContent>
              </Card>

              {/* AI Assistant */}
              <Card>
                <CardHeader>
                  <CardTitle>AI Assistant</CardTitle>
                  <CardDescription>
                    Get AI-powered suggestions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="music" size="sm" className="w-full">
                    Generate Harmony
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    Suggest Arrangement
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    Auto-Master
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="effects" className="space-y-6">
          <EffectsPanel
            processor={effectsProcessor}
            onEffectAdd={handleEffectAdd}
            onEffectUpdate={handleEffectUpdate}
            onEffectRemove={handleEffectRemove}
            onEffectToggle={handleEffectToggle}
          />
        </TabsContent>

        <TabsContent value="midi" className="space-y-6">
          <MIDIPanel processor={effectsProcessor} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
