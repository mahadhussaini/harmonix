"use client"

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  MIDIController,
  VirtualInstrument,
  createVirtualInstrument,
  MIDINote
} from '@/lib/midi'
import { AudioEffectsProcessor } from '@/lib/audio-effects'
import {
  Keyboard,
  Usb,
  Volume2,
  Settings,
  Plus,
  Trash2,
  Play,
  Square
} from 'lucide-react'

interface MIDIPanelProps {
  processor: AudioEffectsProcessor | null
}

export function MIDIPanel({ processor }: MIDIPanelProps) {
  const [midiController, setMidiController] = useState<MIDIController | null>(null)
  const [instruments, setInstruments] = useState<VirtualInstrument[]>([])
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [midiInputs, setMidiInputs] = useState<any[]>([])
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [midiOutputs, setMidiOutputs] = useState<any[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [recordedNotes, setRecordedNotes] = useState<MIDINote[]>([])
  const [keyboardOctave, setKeyboardOctave] = useState(4)
  const [audioError, setAudioError] = useState<string | null>(null)
  const recordingStartTime = useRef<number>(0)

  const keyboardNotes = [
    { key: 'a', note: 0, name: 'C' },
    { key: 'w', note: 1, name: 'C#' },
    { key: 's', note: 2, name: 'D' },
    { key: 'e', note: 3, name: 'D#' },
    { key: 'd', note: 4, name: 'E' },
    { key: 'f', note: 5, name: 'F' },
    { key: 't', note: 6, name: 'F#' },
    { key: 'g', note: 7, name: 'G' },
    { key: 'y', note: 8, name: 'G#' },
    { key: 'h', note: 9, name: 'A' },
    { key: 'u', note: 10, name: 'A#' },
    { key: 'j', note: 11, name: 'B' },
    { key: 'k', note: 12, name: 'C' }
  ]

  const drumPads = [
    { note: 36, name: 'Kick', color: 'bg-red-500' },
    { note: 38, name: 'Snare', color: 'bg-blue-500' },
    { note: 42, name: 'Hi-Hat', color: 'bg-yellow-500' },
    { note: 46, name: 'Open HH', color: 'bg-orange-500' },
    { note: 49, name: 'Crash', color: 'bg-purple-500' },
    { note: 51, name: 'Ride', color: 'bg-green-500' },
    { note: 39, name: 'Clap', color: 'bg-pink-500' },
    { note: 54, name: 'Tamb', color: 'bg-indigo-500' }
  ]

  useEffect(() => {
    const initializeMIDI = async () => {
      if (processor) {
        try {
          const audioContext = processor.getAudioContext()
          if (audioContext) {
            const controller = new MIDIController()
            await controller.initialize(audioContext)
            setMidiController(controller)
            setMidiInputs(controller.getMIDIInputs())
            setMidiOutputs(controller.getMIDIOutputs())
            setAudioError(null) // Clear any previous errors
          } else {
            setAudioError('Audio system not initialized')
          }
        } catch (error) {
          console.error('Failed to initialize MIDI system:', error)
          setAudioError('Failed to initialize audio system. Please refresh and try again.')
        }
      }
    }

    initializeMIDI()
  }, [processor])

  useEffect(() => {
    if (!midiController || !processor?.getAudioContext()) return

    // Add instruments to MIDI controller
    instruments.forEach(instrument => {
      midiController.addInstrument(instrument)
    })

    return () => {
      instruments.forEach(instrument => {
        midiController.removeInstrument(instrument.id)
      })
    }
  }, [midiController, instruments, processor])

  // Keyboard event handlers
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!midiController) return

      const midiNote = MIDIController.keyboardToMIDI(event.key)
      if (midiNote !== null) {
        const adjustedNote = midiNote + (keyboardOctave - 4) * 12
        const note: MIDINote = {
          note: adjustedNote,
          velocity: 100,
          channel: 0,
          timestamp: Date.now()
        }

        midiController['handleNoteOn'](note)

        if (isRecording) {
          setRecordedNotes(prev => [...prev, {
            ...note,
            timestamp: Date.now() - recordingStartTime.current
          }])
        }
      }
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      if (!midiController) return

      const midiNote = MIDIController.keyboardToMIDI(event.key)
      if (midiNote !== null) {
        const adjustedNote = midiNote + (keyboardOctave - 4) * 12
        const note: MIDINote = {
          note: adjustedNote,
          velocity: 0,
          channel: 0,
          timestamp: Date.now()
        }

        midiController['handleNoteOff'](note)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [midiController, keyboardOctave, isRecording])

  const addInstrument = (type: 'synthesizer' | 'drumkit') => {
    if (!midiController || !processor?.getAudioContext()) return

    const audioContext = processor.getAudioContext()
    const outputNode = processor.getInputNode()

    if (audioContext && outputNode) {
      const instrument = createVirtualInstrument(type, audioContext, outputNode)
      setInstruments(prev => [...prev, instrument])
    }
  }

  const removeInstrument = (instrumentId: string) => {
    setInstruments(prev => {
      const instrument = prev.find(i => i.id === instrumentId)
      if (instrument) {
        midiController?.removeInstrument(instrumentId)
        instrument.dispose()
      }
      return prev.filter(i => i.id !== instrumentId)
    })
  }

  const toggleRecording = () => {
    if (!isRecording) {
      setRecordedNotes([])
      recordingStartTime.current = Date.now()
    }
    setIsRecording(!isRecording)
  }

  const playDrumPad = (note: number) => {
    if (!midiController) return

    const midiNote: MIDINote = {
      note,
      velocity: 100,
      channel: 9, // Drum channel
      timestamp: Date.now()
    }

    midiController['handleNoteOn'](midiNote)
  }

  // Show error message if audio system failed to initialize
  if (audioError) {
    return (
      <div className="space-y-6">
        <Card className="border-destructive/20 bg-destructive/5">
          <CardContent className="p-6">
            <div className="text-center">
              <Volume2 className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-medium mb-2">Audio System Unavailable</h3>
              <p className="text-muted-foreground mb-4">{audioError}</p>
              <Button onClick={() => window.location.reload()}>
                Refresh Page
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* MIDI Connection Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Usb className="w-5 h-5" />
            MIDI Devices
          </CardTitle>
          <CardDescription>
            Connect and manage MIDI input/output devices
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2">Input Devices</h4>
              {midiInputs.length > 0 ? (
                <div className="space-y-1">
                  {midiInputs.map((input, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                      <span className="text-sm">{input.name || `MIDI Input ${index + 1}`}</span>
                      <Badge variant="secondary">Connected</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No MIDI inputs detected</p>
              )}
            </div>

            <div>
              <h4 className="font-medium mb-2">Output Devices</h4>
              {midiOutputs.length > 0 ? (
                <div className="space-y-1">
                  {midiOutputs.map((output, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                      <span className="text-sm">{output.name || `MIDI Output ${index + 1}`}</span>
                      <Badge variant="secondary">Connected</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No MIDI outputs detected</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Virtual Instruments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Virtual Instruments
          </CardTitle>
          <CardDescription>
            Add and configure virtual instruments
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add Instrument */}
          <div className="flex gap-2">
            <Button
              onClick={() => addInstrument('synthesizer')}
              variant="outline"
              size="sm"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Synth
            </Button>
            <Button
              onClick={() => addInstrument('drumkit')}
              variant="outline"
              size="sm"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Drums
            </Button>
          </div>

          {/* Instrument List */}
          {instruments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Settings className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No instruments added yet</p>
              <p className="text-sm">Add instruments to start playing</p>
            </div>
          ) : (
            <div className="space-y-3">
              {instruments.map((instrument) => (
                <div key={instrument.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      {instrument.type === 'synthesizer' ? (
                        <Settings className="w-5 h-5" />
                      ) : (
                        <Volume2 className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-medium">{instrument.name}</h4>
                      <p className="text-sm text-muted-foreground capitalize">{instrument.type}</p>
                    </div>
                  </div>
                  <Button
                    onClick={() => removeInstrument(instrument.id)}
                    variant="ghost"
                    size="icon"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Computer Keyboard */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Keyboard className="w-5 h-5" />
            Computer Keyboard
          </CardTitle>
          <CardDescription>
            Play notes using your computer keyboard
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Octave Control */}
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium">Octave:</span>
            <Select value={keyboardOctave.toString()} onValueChange={(value) => setKeyboardOctave(parseInt(value))}>
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6, 7, 8].map(octave => (
                  <SelectItem key={octave} value={octave.toString()}>
                    C{octave}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Keyboard Layout */}
          <div className="space-y-2">
            <div className="flex justify-center">
              {keyboardNotes.slice(0, 7).map((note) => (
                <div key={note.key} className="relative">
                  <div className="w-8 h-20 bg-white border border-gray-300 rounded-b-md flex items-end justify-center pb-2 text-xs font-medium">
                    {note.name}
                  </div>
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-muted-foreground">
                    {note.key.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center ml-4">
              {keyboardNotes.slice(7).map((note) => (
                <div key={note.key} className="relative">
                  <div className="w-8 h-20 bg-white border border-gray-300 rounded-b-md flex items-end justify-center pb-2 text-xs font-medium">
                    {note.name}
                  </div>
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-muted-foreground">
                    {note.key.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recording */}
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center space-x-2">
              <Button
                onClick={toggleRecording}
                variant={isRecording ? "destructive" : "default"}
                size="sm"
              >
                {isRecording ? <Square className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                {isRecording ? 'Stop Recording' : 'Start Recording'}
              </Button>
              {recordedNotes.length > 0 && (
                <span className="text-sm text-muted-foreground">
                  {recordedNotes.length} notes recorded
                </span>
              )}
            </div>
            {recordedNotes.length > 0 && (
              <Button variant="outline" size="sm">
                Export MIDI
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Drum Pads */}
      {instruments.some(i => i.type === 'drumkit') && (
        <Card>
          <CardHeader>
            <CardTitle>Drum Pads</CardTitle>
            <CardDescription>
              Trigger drum samples with mouse or MIDI
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-3">
              {drumPads.map((pad) => (
                <Button
                  key={pad.note}
                  onClick={() => playDrumPad(pad.note)}
                  className={`h-16 ${pad.color} hover:opacity-80 text-white font-medium`}
                  variant="outline"
                >
                  {pad.name}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
