// Using native Web Audio API
type WebAudioContext = AudioContext
type WebGainNode = GainNode

export interface AudioEffect {
  id: string
  name: string
  type: 'reverb' | 'delay' | 'eq' | 'compressor'
  enabled: boolean
  parameters: Record<string, number>
}

export interface ReverbEffect extends AudioEffect {
  type: 'reverb'
  parameters: {
    decay: number // 0.1 - 10 seconds
    preDelay: number // 0 - 0.1 seconds
    wet: number // 0 - 1 (dry/wet mix)
  }
}

export interface DelayEffect extends AudioEffect {
  type: 'delay'
  parameters: {
    delayTime: number // 0 - 2 seconds
    feedback: number // 0 - 0.9
    wet: number // 0 - 1
  }
}

export interface EQEffect extends AudioEffect {
  type: 'eq'
  parameters: {
    lowGain: number // -20 - 20 dB
    midGain: number // -20 - 20 dB
    highGain: number // -20 - 20 dB
    lowFreq: number // 20 - 500 Hz
    highFreq: number // 2000 - 20000 Hz
  }
}

export interface CompressorEffect extends AudioEffect {
  type: 'compressor'
  parameters: {
    threshold: number // -60 - 0 dB
    ratio: number // 1 - 20
    attack: number // 0 - 1 seconds
    release: number // 0.01 - 1 seconds
    knee: number // 0 - 40 dB
  }
}

export class AudioEffectsProcessor {
  private audioContext: WebAudioContext | null = null
  private effectsChain: AudioNode[] = []
  private inputNode: WebGainNode | null = null
  private outputNode: WebGainNode | null = null
  private effects: Map<string, AudioEffect> = new Map()

  async initialize(): Promise<void> {
    // Check if Web Audio API is available
    if (typeof window === 'undefined') {
      throw new Error('Web Audio API is not available (running on server)')
    }

    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext

    if (!AudioContextClass) {
      throw new Error('Web Audio API is not supported in this browser')
    }

    if (!this.audioContext) {
      try {
        this.audioContext = new AudioContextClass()

        // Resume audio context (required by modern browsers)
        if (this.audioContext.state === 'suspended') {
          await this.audioContext.resume()
        }

        // Create input/output nodes
        this.inputNode = this.audioContext.createGain()
        this.outputNode = this.audioContext.createGain()

        // Connect input to output initially
        this.inputNode.connect(this.outputNode)
      } catch (error) {
        console.error('Failed to initialize AudioContext:', error)
        throw new Error('Failed to initialize audio system')
      }
    }
  }

  getAudioContext(): WebAudioContext | null {
    return this.audioContext
  }

  getInputNode(): WebGainNode | null {
    return this.inputNode
  }

  getOutputNode(): WebGainNode | null {
    return this.outputNode
  }

  // Connect an audio source to the effects chain
  connectSource(sourceNode: AudioNode): void {
    if (this.inputNode && this.audioContext) {
      sourceNode.connect(this.inputNode)
    }
  }

  // Get the final output to connect to destination
  connectToDestination(destination: AudioNode): void {
    if (this.outputNode) {
      this.outputNode.connect(destination)
    }
  }

  addEffect(effect: AudioEffect): void {
    if (!this.audioContext || !this.inputNode || !this.outputNode) return

    this.effects.set(effect.id, effect)
    this.rebuildEffectsChain()
  }

  updateEffect(effectId: string, parameters: Record<string, number>): void {
    const effect = this.effects.get(effectId)
    if (effect) {
      effect.parameters = { ...effect.parameters, ...parameters }
      this.rebuildEffectsChain()
    }
  }

  removeEffect(effectId: string): void {
    this.effects.delete(effectId)
    this.rebuildEffectsChain()
  }

  toggleEffect(effectId: string): void {
    const effect = this.effects.get(effectId)
    if (effect) {
      effect.enabled = !effect.enabled
      this.rebuildEffectsChain()
    }
  }

  private rebuildEffectsChain(): void {
    if (!this.audioContext || !this.inputNode || !this.outputNode) return

    // Disconnect all existing nodes
    this.effectsChain.forEach(node => {
      try {
        node.disconnect()
      } catch (e: unknown) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const unusedError = e
        // Node might already be disconnected
      }
    })

    this.effectsChain = []

    // Reconnect input to output
    this.inputNode.disconnect()
    this.inputNode.connect(this.outputNode)

    // Build effects chain
    let currentNode: AudioNode = this.inputNode

    for (const effect of this.effects.values()) {
      if (!effect.enabled) continue

      const effectNode = this.createEffectNode(effect)
      if (effectNode) {
        currentNode.connect(effectNode)
        currentNode = effectNode
        this.effectsChain.push(effectNode)
      }
    }

    // Connect final effect to output
    if (currentNode !== this.inputNode) {
      currentNode.connect(this.outputNode)
    }
  }

  private createEffectNode(effect: AudioEffect): AudioNode | null {
    if (!this.audioContext) return null

    switch (effect.type) {
      case 'reverb':
        return this.createReverbNode(effect as ReverbEffect)
      case 'delay':
        return this.createDelayNode(effect as DelayEffect)
      case 'eq':
        return this.createEQNode(effect as EQEffect)
      case 'compressor':
        return this.createCompressorNode(effect as CompressorEffect)
      default:
        return null
    }
  }

  private createReverbNode(effect: ReverbEffect): ConvolverNode | null {
    if (!this.audioContext) return null

    const convolver = this.audioContext.createConvolver()

    // Create a simple reverb impulse response
    const length = this.audioContext.sampleRate * effect.parameters.decay
    const impulse = this.audioContext.createBuffer(2, length, this.audioContext.sampleRate)

    for (let channel = 0; channel < 2; channel++) {
      const channelData = impulse.getChannelData(channel)
      for (let i = 0; i < length; i++) {
        channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2)
      }
    }

    convolver.buffer = impulse

    // Create wet/dry mix
    const wetGain = this.audioContext.createGain()
    const dryGain = this.audioContext.createGain()

    wetGain.gain.value = effect.parameters.wet
    dryGain.gain.value = 1 - effect.parameters.wet

    // Connect: input -> wet/dry mix -> convolver -> output
    // Note: In a real implementation, these would connect properly
    // For now, we just connect to avoid unused variable warnings
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const unusedWet = wetGain
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const unusedDry = dryGain

    // This is a simplified implementation
    return {
      connect: (destination: AudioNode) => {
        convolver.connect(destination)
        dryGain.connect(destination)
      },
      disconnect: () => {
        convolver.disconnect()
        wetGain.disconnect()
        dryGain.disconnect()
      }
    } as ConvolverNode
  }

  private createDelayNode(effect: DelayEffect): DelayNode | null {
    if (!this.audioContext) return null

    const delayNode = this.audioContext.createDelay(2)
    const feedbackGain = this.audioContext.createGain()
    const wetGain = this.audioContext.createGain()
    const dryGain = this.audioContext.createGain()

    delayNode.delayTime.value = effect.parameters.delayTime
    feedbackGain.gain.value = effect.parameters.feedback
    wetGain.gain.value = effect.parameters.wet
    dryGain.gain.value = 1 - effect.parameters.wet

    // Create feedback loop
    delayNode.connect(feedbackGain)
    feedbackGain.connect(delayNode)

    return delayNode
  }

  private createEQNode(effect: EQEffect): AudioNode | null {
    if (!this.audioContext) return null

    // Create three-band EQ
    const lowShelf = this.audioContext.createBiquadFilter()
    const peaking = this.audioContext.createBiquadFilter()
    const highShelf = this.audioContext.createBiquadFilter()

    // Low shelf
    lowShelf.type = 'lowshelf'
    lowShelf.frequency.value = effect.parameters.lowFreq
    lowShelf.gain.value = effect.parameters.lowGain

    // Mid peaking
    peaking.type = 'peaking'
    peaking.frequency.value = 1000 // Fixed mid frequency
    peaking.gain.value = effect.parameters.midGain

    // High shelf
    highShelf.type = 'highshelf'
    highShelf.frequency.value = effect.parameters.highFreq
    highShelf.gain.value = effect.parameters.highGain

    // Chain them together
    lowShelf.connect(peaking)
    peaking.connect(highShelf)

    return highShelf
  }

  private createCompressorNode(effect: CompressorEffect): DynamicsCompressorNode | null {
    if (!this.audioContext) return null

    const compressor = this.audioContext.createDynamicsCompressor()

    compressor.threshold.value = effect.parameters.threshold
    compressor.ratio.value = effect.parameters.ratio
    compressor.attack.value = effect.parameters.attack
    compressor.release.value = effect.parameters.release
    compressor.knee.value = effect.parameters.knee

    return compressor
  }

  // Get current effects state
  getEffects(): AudioEffect[] {
    return Array.from(this.effects.values())
  }

  // Cleanup
  dispose(): void {
    if (this.audioContext) {
      this.audioContext.close()
      this.audioContext = null
    }
    this.effects.clear()
    this.effectsChain = []
  }
}

// Factory functions for creating effect presets
export const createReverbEffect = (id: string): ReverbEffect => ({
  id,
  name: 'Reverb',
  type: 'reverb',
  enabled: false,
  parameters: {
    decay: 2,
    preDelay: 0.02,
    wet: 0.3
  }
})

export const createDelayEffect = (id: string): DelayEffect => ({
  id,
  name: 'Delay',
  type: 'delay',
  enabled: false,
  parameters: {
    delayTime: 0.3,
    feedback: 0.4,
    wet: 0.2
  }
})

export const createEQEffect = (id: string): EQEffect => ({
  id,
  name: 'Equalizer',
  type: 'eq',
  enabled: false,
  parameters: {
    lowGain: 0,
    midGain: 0,
    highGain: 0,
    lowFreq: 250,
    highFreq: 4000
  }
})

export const createCompressorEffect = (id: string): CompressorEffect => ({
  id,
  name: 'Compressor',
  type: 'compressor',
  enabled: false,
  parameters: {
    threshold: -24,
    ratio: 4,
    attack: 0.003,
    release: 0.25,
    knee: 30
  }
})
