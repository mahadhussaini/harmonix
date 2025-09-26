"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import {
  AudioEffectsProcessor,
  AudioEffect,
  createReverbEffect,
  createDelayEffect,
  createEQEffect,
  createCompressorEffect
} from '@/lib/audio-effects'
import {
  Waves,
  Clock,
  Sliders,
  Zap,
  Plus,
  Trash2,
  Power,
  Settings
} from 'lucide-react'

interface EffectsPanelProps {
  processor: AudioEffectsProcessor | null
  onEffectAdd: (effect: AudioEffect) => void
  onEffectUpdate: (effectId: string, parameters: Record<string, number>) => void
  onEffectRemove: (effectId: string) => void
  onEffectToggle: (effectId: string) => void
}

const effectPresets = [
  {
    type: 'reverb' as const,
    name: 'Reverb',
    icon: Waves,
    description: 'Add space and ambiance',
    create: createReverbEffect
  },
  {
    type: 'delay' as const,
    name: 'Delay',
    icon: Clock,
    description: 'Create echo effects',
    create: createDelayEffect
  },
  {
    type: 'eq' as const,
    name: 'Equalizer',
    icon: Sliders,
    description: 'Shape frequency response',
    create: createEQEffect
  },
  {
    type: 'compressor' as const,
    name: 'Compressor',
    icon: Zap,
    description: 'Control dynamics',
    create: createCompressorEffect
  }
]

export function EffectsPanel({
  processor,
  onEffectAdd,
  onEffectUpdate,
  onEffectRemove,
  onEffectToggle
}: EffectsPanelProps) {
  const [effects, setEffects] = useState<AudioEffect[]>([])
  const [showAddMenu, setShowAddMenu] = useState(false)

  useEffect(() => {
    if (processor) {
      setEffects(processor.getEffects())
    }
  }, [processor])

  const handleAddEffect = (effectType: AudioEffect['type']) => {
    if (!processor) return

    const preset = effectPresets.find(p => p.type === effectType)
    if (preset) {
      const effectId = `${effectType}-${Date.now()}`
      const effect = preset.create(effectId)
      processor.addEffect(effect)
      onEffectAdd(effect)
      setEffects(processor.getEffects())
      setShowAddMenu(false)
    }
  }

  const handleParameterChange = (effectId: string, paramKey: string, value: number) => {
    if (!processor) return

    processor.updateEffect(effectId, { [paramKey]: value })
    onEffectUpdate(effectId, { [paramKey]: value })

    // Update local state
    setEffects(prev => prev.map(effect =>
      effect.id === effectId
        ? { ...effect, parameters: { ...effect.parameters, [paramKey]: value } }
        : effect
    ))
  }

  const handleToggleEffect = (effectId: string) => {
    if (!processor) return

    processor.toggleEffect(effectId)
    onEffectToggle(effectId)

    setEffects(prev => prev.map(effect =>
      effect.id === effectId
        ? { ...effect, enabled: !effect.enabled }
        : effect
    ))
  }

  const handleRemoveEffect = (effectId: string) => {
    if (!processor) return

    processor.removeEffect(effectId)
    onEffectRemove(effectId)
    setEffects(prev => prev.filter(effect => effect.id !== effectId))
  }

  const renderEffectControls = (effect: AudioEffect) => {
    switch (effect.type) {
      case 'reverb':
        return (
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium">Decay ({effect.parameters.decay.toFixed(1)}s)</label>
              <Slider
                value={[effect.parameters.decay]}
                onValueChange={(value) => handleParameterChange(effect.id, 'decay', value[0])}
                min={0.1}
                max={10}
                step={0.1}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Pre-delay ({effect.parameters.preDelay.toFixed(3)}s)</label>
              <Slider
                value={[effect.parameters.preDelay]}
                onValueChange={(value) => handleParameterChange(effect.id, 'preDelay', value[0])}
                min={0}
                max={0.1}
                step={0.001}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Wet Mix ({Math.round(effect.parameters.wet * 100)}%)</label>
              <Slider
                value={[effect.parameters.wet]}
                onValueChange={(value) => handleParameterChange(effect.id, 'wet', value[0])}
                min={0}
                max={1}
                step={0.01}
                className="mt-1"
              />
            </div>
          </div>
        )

      case 'delay':
        return (
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium">Delay Time ({effect.parameters.delayTime.toFixed(2)}s)</label>
              <Slider
                value={[effect.parameters.delayTime]}
                onValueChange={(value) => handleParameterChange(effect.id, 'delayTime', value[0])}
                min={0}
                max={2}
                step={0.01}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Feedback ({Math.round(effect.parameters.feedback * 100)}%)</label>
              <Slider
                value={[effect.parameters.feedback]}
                onValueChange={(value) => handleParameterChange(effect.id, 'feedback', value[0])}
                min={0}
                max={0.9}
                step={0.01}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Wet Mix ({Math.round(effect.parameters.wet * 100)}%)</label>
              <Slider
                value={[effect.parameters.wet]}
                onValueChange={(value) => handleParameterChange(effect.id, 'wet', value[0])}
                min={0}
                max={1}
                step={0.01}
                className="mt-1"
              />
            </div>
          </div>
        )

      case 'eq':
        return (
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium">Low Gain ({effect.parameters.lowGain.toFixed(1)}dB)</label>
              <Slider
                value={[effect.parameters.lowGain]}
                onValueChange={(value) => handleParameterChange(effect.id, 'lowGain', value[0])}
                min={-20}
                max={20}
                step={0.1}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Mid Gain ({effect.parameters.midGain.toFixed(1)}dB)</label>
              <Slider
                value={[effect.parameters.midGain]}
                onValueChange={(value) => handleParameterChange(effect.id, 'midGain', value[0])}
                min={-20}
                max={20}
                step={0.1}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">High Gain ({effect.parameters.highGain.toFixed(1)}dB)</label>
              <Slider
                value={[effect.parameters.highGain]}
                onValueChange={(value) => handleParameterChange(effect.id, 'highGain', value[0])}
                min={-20}
                max={20}
                step={0.1}
                className="mt-1"
              />
            </div>
          </div>
        )

      case 'compressor':
        return (
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium">Threshold ({effect.parameters.threshold.toFixed(1)}dB)</label>
              <Slider
                value={[effect.parameters.threshold]}
                onValueChange={(value) => handleParameterChange(effect.id, 'threshold', value[0])}
                min={-60}
                max={0}
                step={0.1}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Ratio ({effect.parameters.ratio.toFixed(1)}:1)</label>
              <Slider
                value={[effect.parameters.ratio]}
                onValueChange={(value) => handleParameterChange(effect.id, 'ratio', value[0])}
                min={1}
                max={20}
                step={0.1}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Attack ({effect.parameters.attack.toFixed(3)}s)</label>
              <Slider
                value={[effect.parameters.attack]}
                onValueChange={(value) => handleParameterChange(effect.id, 'attack', value[0])}
                min={0}
                max={1}
                step={0.001}
                className="mt-1"
              />
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Audio Effects
        </CardTitle>
        <CardDescription>
          Add and configure audio effects for your tracks
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Effects List */}
        <div className="space-y-3">
          {effects.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Settings className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No effects added yet</p>
              <p className="text-sm">Add effects below to enhance your audio</p>
            </div>
          ) : (
            effects.map((effect) => (
              <Card key={effect.id} className={`border-2 ${effect.enabled ? 'border-primary' : 'border-muted'}`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <Button
                        variant={effect.enabled ? "default" : "outline"}
                        size="sm"
                        onClick={() => handleToggleEffect(effect.id)}
                        className="gap-1"
                      >
                        <Power className="w-3 h-3" />
                        {effect.enabled ? 'ON' : 'OFF'}
                      </Button>
                      <div>
                        <h4 className="font-medium">{effect.name}</h4>
                        <Badge variant="secondary" className="text-xs">
                          {effect.type.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveEffect(effect.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  {effect.enabled && renderEffectControls(effect)}
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Add Effect Menu */}
        <div className="space-y-3">
          <Button
            onClick={() => setShowAddMenu(!showAddMenu)}
            className="w-full"
            variant="outline"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Effect
          </Button>

          {showAddMenu && (
            <div className="grid grid-cols-2 gap-2">
              {effectPresets.map((preset) => {
                const Icon = preset.icon
                return (
                  <Button
                    key={preset.type}
                    onClick={() => handleAddEffect(preset.type)}
                    variant="outline"
                    className="h-auto p-3 flex flex-col items-center gap-2"
                  >
                    <Icon className="w-6 h-6" />
                    <div className="text-center">
                      <div className="font-medium text-sm">{preset.name}</div>
                      <div className="text-xs text-muted-foreground">{preset.description}</div>
                    </div>
                  </Button>
                )
              })}
            </div>
          )}
        </div>

        {/* Effect Presets */}
        <div className="border-t pt-4">
          <h4 className="font-medium mb-3">Quick Presets</h4>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="ghost" size="sm" className="text-xs">
              Warm Mix
            </Button>
            <Button variant="ghost" size="sm" className="text-xs">
              Vocal Enhancement
            </Button>
            <Button variant="ghost" size="sm" className="text-xs">
              EDM Punch
            </Button>
            <Button variant="ghost" size="sm" className="text-xs">
              Vintage Tape
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
