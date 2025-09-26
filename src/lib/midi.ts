// Using standard Web Audio API types
// import { AudioContext, OscillatorNode, GainNode } from 'standardized-audio-context'

// Use browser native Web MIDI API types


export interface MIDINote {
  note: number // MIDI note number (0-127)
  velocity: number // Velocity (0-127)
  channel: number // MIDI channel (0-15)
  timestamp: number // When the note was received
}

export interface VirtualInstrument {
  id: string
  name: string
  type: 'synthesizer' | 'sampler' | 'drumkit'
  playNote: (note: MIDINote) => void
  stopNote: (note: MIDINote) => void
  setParameter: (parameter: string, value: number) => void
  dispose: () => void
}

export class MIDIController {
  private audioContext: AudioContext | null = null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private midiAccess: any = null // Web MIDI API MIDIAccess
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private midiInputs: any[] = [] // Web MIDI API MIDIInput[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private midiOutputs: any[] = [] // Web MIDI API MIDIOutput[]
  private instruments: Map<string, VirtualInstrument> = new Map()
  private activeNotes: Map<string, OscillatorNode | GainNode> = new Map()

  async initialize(audioContext?: AudioContext): Promise<void> {
    // Use provided AudioContext or create a new one
    if (audioContext) {
      this.audioContext = audioContext
    } else if (!this.audioContext) {
      // Check if Web Audio API is available
      if (typeof window === 'undefined') {
        throw new Error('Web Audio API is not available (running on server)')
      }

      const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext

      if (!AudioContextClass) {
        throw new Error('Web Audio API is not supported in this browser')
      }

      try {
        this.audioContext = new AudioContextClass()

        // Resume audio context (required by modern browsers)
        if (this.audioContext.state === 'suspended') {
          await this.audioContext.resume()
        }
      } catch (error) {
        console.error('Failed to initialize AudioContext:', error)
        throw new Error('Failed to initialize audio system for MIDI')
      }
    }

    // Request MIDI access
    if ('navigator' in window && 'requestMIDIAccess' in navigator) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this.midiAccess = await (navigator as any).requestMIDIAccess()
        this.setupMIDIPorts()
      } catch (error) {
        console.warn('MIDI access denied or not available:', error)
      }
    }
  }

  private setupMIDIPorts(): void {
    if (!this.midiAccess) return

    // Setup inputs
    this.midiInputs = Array.from(this.midiAccess.inputs.values())
    this.midiInputs.forEach(input => {
      input.onmidimessage = this.handleMIDIMessage.bind(this)
    })

    // Setup outputs
    this.midiOutputs = Array.from(this.midiAccess.outputs.values())

    // Listen for port changes
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    this.midiAccess.onstatechange = (event: any) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const unusedEvent = event
      this.setupMIDIPorts()
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private handleMIDIMessage(event: any): void {
    const [status, data1, data2] = event.data
    const channel = status & 0x0F
    const command = status & 0xF0

    const midiNote: MIDINote = {
      note: data1,
      velocity: data2,
      channel,
      timestamp: event.timeStamp
    }

    switch (command) {
      case 0x90: // Note On
        if (data2 > 0) {
          this.handleNoteOn(midiNote)
        } else {
          this.handleNoteOff(midiNote)
        }
        break
      case 0x80: // Note Off
        this.handleNoteOff(midiNote)
        break
      case 0xB0: // Control Change
        this.handleControlChange(channel, data1, data2)
        break
    }
  }

  private handleNoteOn(note: MIDINote): void {
    // Trigger all instruments
    this.instruments.forEach(instrument => {
      instrument.playNote(note)
    })
  }

  private handleNoteOff(note: MIDINote): void {
    // Stop all instruments
    this.instruments.forEach(instrument => {
      instrument.stopNote(note)
    })
  }

  private handleControlChange(channel: number, controller: number, value: number): void {
    // Handle control changes (knobs, sliders, etc.)
    console.log('Control change:', { channel, controller, value })
  }

  addInstrument(instrument: VirtualInstrument): void {
    this.instruments.set(instrument.id, instrument)
  }

  removeInstrument(instrumentId: string): void {
    const instrument = this.instruments.get(instrumentId)
    if (instrument) {
      instrument.dispose()
      this.instruments.delete(instrumentId)
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getMIDIInputs(): any[] {
    return this.midiInputs
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getMIDIOutputs(): any[] {
    return this.midiOutputs
  }

  getAudioContext(): AudioContext | null {
    return this.audioContext
  }

  // Convert MIDI note number to frequency
  static midiToFrequency(note: number): number {
    return 440 * Math.pow(2, (note - 69) / 12)
  }

  // Convert computer keyboard to MIDI notes (QWERTY layout)
  static keyboardToMIDI(key: string): number | null {
    const keyMap: { [key: string]: number } = {
      'a': 60, // C4
      'w': 61, // C#4
      's': 62, // D4
      'e': 63, // D#4
      'd': 64, // E4
      'f': 65, // F4
      't': 66, // F#4
      'g': 67, // G4
      'y': 68, // G#4
      'h': 69, // A4
      'u': 70, // A#4
      'j': 71, // B4
      'k': 72, // C5
    }
    return keyMap[key.toLowerCase()] || null
  }

  dispose(): void {
    this.instruments.forEach(instrument => instrument.dispose())
    this.instruments.clear()
    this.activeNotes.clear()

    if (this.audioContext) {
      this.audioContext.close()
      this.audioContext = null
    }
  }
}

// Basic synthesizer instrument
export class BasicSynthesizer implements VirtualInstrument {
  id: string
  name: string
  type: 'synthesizer'
  private audioContext: AudioContext
  private outputNode: GainNode
  private activeOscillators: Map<number, { oscillator: OscillatorNode; gain: GainNode }> = new Map()
  private attack: number = 0.01
  private decay: number = 0.1
  private sustain: number = 0.7
  private release: number = 0.3

  constructor(audioContext: AudioContext, outputNode: GainNode) {
    this.id = `synth-${Date.now()}`
    this.name = 'Basic Synth'
    this.type = 'synthesizer'
    this.audioContext = audioContext
    this.outputNode = outputNode
  }

  playNote(note: MIDINote): void {
    const frequency = MIDIController.midiToFrequency(note.note)
    const velocity = note.velocity / 127

    // Create oscillator and gain nodes
    const oscillator = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()

    // Configure oscillator
    oscillator.type = 'sawtooth'
    oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime)

    // Configure envelope
    const now = this.audioContext.currentTime
    gainNode.gain.setValueAtTime(0, now)
    gainNode.gain.linearRampToValueAtTime(velocity, now + this.attack)
    gainNode.gain.linearRampToValueAtTime(velocity * this.sustain, now + this.attack + this.decay)

    // Connect nodes
    oscillator.connect(gainNode)
    gainNode.connect(this.outputNode)

    // Start oscillator
    oscillator.start(now)

    // Store reference
    this.activeOscillators.set(note.note, { oscillator, gain: gainNode })
  }

  stopNote(note: MIDINote): void {
    const activeNote = this.activeOscillators.get(note.note)
    if (activeNote) {
      const now = this.audioContext.currentTime
      activeNote.gain.gain.cancelScheduledValues(now)
      activeNote.gain.gain.setValueAtTime(activeNote.gain.gain.value, now)
      activeNote.gain.gain.linearRampToValueAtTime(0, now + this.release)

      // Stop and cleanup after release
      setTimeout(() => {
        activeNote.oscillator.stop()
        activeNote.oscillator.disconnect()
        activeNote.gain.disconnect()
      }, this.release * 1000)

      this.activeOscillators.delete(note.note)
    }
  }

  setParameter(parameter: string, value: number): void {
    switch (parameter) {
      case 'attack':
        this.attack = value
        break
      case 'decay':
        this.decay = value
        break
      case 'sustain':
        this.sustain = value
        break
      case 'release':
        this.release = value
        break
    }
  }

  dispose(): void {
    this.activeOscillators.forEach(({ oscillator, gain }) => {
      try {
        oscillator.stop()
        oscillator.disconnect()
        gain.disconnect()
      } catch (e: unknown) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const unusedError = e
        // Already stopped
      }
    })
    this.activeOscillators.clear()
  }
}

// Drum kit instrument
export class DrumKit implements VirtualInstrument {
  id: string
  name: string
  type: 'drumkit'
  private audioContext: AudioContext
  private outputNode: GainNode
  private samples: Map<number, AudioBuffer> = new Map()

  constructor(audioContext: AudioContext, outputNode: GainNode) {
    this.id = `drums-${Date.now()}`
    this.name = 'Drum Kit'
    this.type = 'drumkit'
    this.audioContext = audioContext
    this.outputNode = outputNode
    this.initializeSamples()
  }

  private async initializeSamples(): Promise<void> {
    // In a real implementation, you would load actual drum samples
    // For now, we'll create synthetic drum sounds
    const drumSounds = [
      { note: 36, type: 'kick' },
      { note: 38, type: 'snare' },
      { note: 42, type: 'hihat_closed' },
      { note: 46, type: 'hihat_open' },
      { note: 49, type: 'crash' }
    ]

    for (const drum of drumSounds) {
      const buffer = this.createDrumSample(drum.type)
      this.samples.set(drum.note, buffer)
    }
  }

  private createDrumSample(type: string): AudioBuffer {
    const sampleRate = this.audioContext.sampleRate
    const duration = 1 // 1 second
    const length = sampleRate * duration
    const buffer = this.audioContext.createBuffer(1, length, sampleRate)
    const data = buffer.getChannelData(0)

    switch (type) {
      case 'kick':
        // Simple kick drum synthesis
        for (let i = 0; i < length; i++) {
          const t = i / sampleRate
          const envelope = Math.exp(-t * 8)
          const frequency = 60 * Math.exp(-t * 4)
          data[i] = Math.sin(2 * Math.PI * frequency * t) * envelope * 0.8
        }
        break

      case 'snare':
        // Simple snare synthesis
        for (let i = 0; i < length; i++) {
          const t = i / sampleRate
          const envelope = Math.exp(-t * 12)
          const noise = (Math.random() - 0.5) * 2
          const tone = Math.sin(2 * Math.PI * 200 * t) * Math.exp(-t * 6)
          data[i] = (noise * 0.7 + tone * 0.3) * envelope * 0.6
        }
        break

      case 'hihat_closed':
        // Hi-hat synthesis
        for (let i = 0; i < length; i++) {
          const t = i / sampleRate
          const envelope = Math.exp(-t * 15)
          const noise = (Math.random() - 0.5) * 2
          data[i] = noise * envelope * 0.3
        }
        break

      default:
        // Default noise
        for (let i = 0; i < length; i++) {
          data[i] = (Math.random() - 0.5) * 0.1
        }
    }

    return buffer
  }

  playNote(note: MIDINote): void {
    const sample = this.samples.get(note.note)
    if (!sample) return

    const source = this.audioContext.createBufferSource()
    const gainNode = this.audioContext.createGain()

    source.buffer = sample
    source.connect(gainNode)
    gainNode.connect(this.outputNode)

    // Velocity affects volume
    const velocity = note.velocity / 127
    gainNode.gain.setValueAtTime(velocity, this.audioContext.currentTime)

    source.start(this.audioContext.currentTime)

    // Auto-stop after sample duration
    setTimeout(() => {
      try {
        source.stop()
        source.disconnect()
        gainNode.disconnect()
      } catch (e: unknown) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const unusedError = e
        // Already stopped
      }
    }, 1000)
  }

  stopNote(note: MIDINote): void {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const unusedNote = note
    // Drum samples are typically one-shot, so no need to stop manually
  }

  setParameter(parameter: string, value: number): void {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const unusedParam = parameter
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const unusedValue = value
    // Could implement volume controls, etc.
  }

  dispose(): void {
    this.samples.clear()
  }
}

// Utility function to create a virtual instrument
export function createVirtualInstrument(
  type: 'synthesizer' | 'drumkit',
  audioContext: AudioContext,
  outputNode: GainNode
): VirtualInstrument {
  switch (type) {
    case 'synthesizer':
      return new BasicSynthesizer(audioContext, outputNode)
    case 'drumkit':
      return new DrumKit(audioContext, outputNode)
    default:
      throw new Error(`Unknown instrument type: ${type}`)
  }
}
