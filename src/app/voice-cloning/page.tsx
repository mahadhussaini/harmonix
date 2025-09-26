"use client"

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Mic,
  MicOff,
  Play,
  Download,
  Sparkles,
  Volume2,
  Waves,
  Settings,
  Save
} from 'lucide-react'

interface VoiceClone {
  id: string
  name: string
  description: string
  sampleUrl?: string
  status: 'recording' | 'processing' | 'ready' | 'failed'
  createdAt: Date
  quality: number // 0-100
}

interface GeneratedVoice {
  id: string
  text: string
  audioUrl: string
  duration: number
  cloneId: string
  createdAt: Date
}

export default function VoiceCloningPage() {
  const [voiceClones, setVoiceClones] = useState<VoiceClone[]>([])
  const [generatedVoices, setGeneratedVoices] = useState<GeneratedVoice[]>([])
  const [selectedClone, setSelectedClone] = useState<VoiceClone | null>(null)
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [textToGenerate, setTextToGenerate] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [cloneName, setCloneName] = useState('')
  const [cloneDescription, setCloneDescription] = useState('')

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null)

  // Mock data - in real implementation, fetch from API
  useEffect(() => {
    const mockClones: VoiceClone[] = [
      {
        id: '1',
        name: 'My Singing Voice',
        description: 'Trained on my vocal recordings',
        status: 'ready',
        createdAt: new Date('2024-01-15'),
        quality: 85
      },
      {
        id: '2',
        name: 'Rap Flow',
        description: 'Fast-paced rap delivery',
        status: 'ready',
        createdAt: new Date('2024-01-10'),
        quality: 78
      }
    ]
    setVoiceClones(mockClones)
  }, [])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' })
        const audioUrl = URL.createObjectURL(audioBlob)
        processRecording(audioUrl)
        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)

      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1)
      }, 1000)

    } catch (error) {
      console.error('Error starting recording:', error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current)
      }
    }
  }

  const processRecording = async (audioUrl: string) => {
    // Mock processing - in real implementation, send to AI service
    const newClone: VoiceClone = {
      id: Date.now().toString(),
      name: cloneName || `Voice Clone ${voiceClones.length + 1}`,
      description: cloneDescription || 'AI-generated voice clone',
      sampleUrl: audioUrl,
      status: 'processing',
      createdAt: new Date(),
      quality: 0
    }

    setVoiceClones(prev => [...prev, newClone])
    setCloneName('')
    setCloneDescription('')

    // Simulate processing time
    setTimeout(() => {
      setVoiceClones(prev => prev.map(clone =>
        clone.id === newClone.id
          ? { ...clone, status: 'ready' as const, quality: Math.floor(Math.random() * 20) + 80 }
          : clone
      ))
    }, 5000)
  }

  const generateVoice = async () => {
    if (!selectedClone || !textToGenerate.trim()) return

    setIsGenerating(true)

    // Mock generation - in real implementation, send to AI service
    await new Promise(resolve => setTimeout(resolve, 3000))

    const newVoice: GeneratedVoice = {
      id: Date.now().toString(),
      text: textToGenerate,
      audioUrl: 'mock-audio-url', // Would be actual audio URL from AI service
      duration: textToGenerate.length * 0.1, // Rough estimate
      cloneId: selectedClone.id,
      createdAt: new Date()
    }

    setGeneratedVoices(prev => [newVoice, ...prev])
    setTextToGenerate('')
    setIsGenerating(false)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Voice Cloning</h1>
          <p className="text-muted-foreground mt-2">
            Create and use AI-powered voice clones for your music
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Voice Clones */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mic className="w-5 h-5" />
              Your Voice Clones
            </CardTitle>
            <CardDescription>
              Create and manage AI voice clones
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Create New Clone */}
            <div className="space-y-3 p-4 border rounded-lg">
              <h4 className="font-medium">Create New Voice Clone</h4>
              <div className="space-y-2">
                <Input
                  placeholder="Clone name (e.g., My Singing Voice)"
                  value={cloneName}
                  onChange={(e) => setCloneName(e.target.value)}
                />
                <Textarea
                  placeholder="Description (optional)"
                  value={cloneDescription}
                  onChange={(e) => setCloneDescription(e.target.value)}
                  rows={2}
                />
              </div>

              <div className="flex items-center space-x-2">
                {!isRecording ? (
                  <Button onClick={startRecording} variant="music">
                    <Mic className="w-4 h-4 mr-2" />
                    Start Recording
                  </Button>
                ) : (
                  <Button onClick={stopRecording} variant="destructive">
                    <MicOff className="w-4 h-4 mr-2" />
                    Stop Recording ({formatTime(recordingTime)})
                  </Button>
                )}
                <span className="text-sm text-muted-foreground">
                  Record 30-60 seconds of clear speech
                </span>
              </div>
            </div>

            {/* Existing Clones */}
            <div className="space-y-3">
              {voiceClones.map((clone) => (
                <div
                  key={clone.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedClone?.id === clone.id ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
                  }`}
                  onClick={() => setSelectedClone(clone)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{clone.name}</h4>
                    <div className="flex items-center space-x-2">
                      <Badge
                        variant={
                          clone.status === 'ready' ? 'default' :
                          clone.status === 'processing' ? 'secondary' :
                          clone.status === 'failed' ? 'destructive' : 'outline'
                        }
                      >
                        {clone.status}
                      </Badge>
                      {clone.quality > 0 && (
                        <span className="text-sm text-muted-foreground">
                          {clone.quality}% quality
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-2">
                    {clone.description}
                  </p>

                  {clone.status === 'processing' && (
                    <Progress value={Math.random() * 100} className="mb-2" />
                  )}

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Created {clone.createdAt.toLocaleDateString()}</span>
                    {clone.sampleUrl && (
                      <Button variant="ghost" size="sm">
                        <Play className="w-3 h-3 mr-1" />
                        Preview
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Voice Generation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Generate Voice
            </CardTitle>
            <CardDescription>
              Use your voice clones to generate new content
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedClone ? (
              <>
                <div className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Mic className="w-4 h-4 text-primary" />
                    <span className="font-medium">{selectedClone.name}</span>
                    <Badge variant="secondary">{selectedClone.quality}% quality</Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Text to generate</label>
                  <Textarea
                    placeholder="Enter the text you want the AI to speak..."
                    value={textToGenerate}
                    onChange={(e) => setTextToGenerate(e.target.value)}
                    rows={4}
                  />
                </div>

                <Button
                  onClick={generateVoice}
                  disabled={!textToGenerate.trim() || isGenerating}
                  className="w-full"
                  variant="music"
                >
                  {isGenerating ? (
                    <>
                      <Settings className="w-4 h-4 mr-2 animate-spin" />
                      Generating Voice...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Voice
                    </>
                  )}
                </Button>
              </>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Mic className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Select a voice clone to start generating</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Generated Voices */}
      {generatedVoices.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Volume2 className="w-5 h-5" />
              Generated Voices
            </CardTitle>
            <CardDescription>
              Your AI-generated voice content
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {generatedVoices.map((voice) => (
                <div key={voice.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium mb-1">{voice.text}</p>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <span>{formatTime(voice.duration)}</span>
                      <span>•</span>
                      <span>Generated {voice.createdAt.toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="icon">
                      <Play className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Save className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <Waves className="w-12 h-12 mx-auto mb-4 text-blue-500" />
            <h3 className="font-medium mb-2">High-Quality Cloning</h3>
            <p className="text-sm text-muted-foreground">
              Advanced AI models ensure natural-sounding voice clones
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Sparkles className="w-12 h-12 mx-auto mb-4 text-purple-500" />
            <h3 className="font-medium mb-2">Creative Generation</h3>
            <p className="text-sm text-muted-foreground">
              Generate harmonies, ad-libs, and creative vocal lines
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Settings className="w-12 h-12 mx-auto mb-4 text-green-500" />
            <h3 className="font-medium mb-2">Real-time Processing</h3>
            <p className="text-sm text-muted-foreground">
              Instant voice generation with customizable parameters
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
