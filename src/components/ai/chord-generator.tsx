"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sparkles } from 'lucide-react'

const keys = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const progressions = [
  { name: 'I - IV - V - I', chords: ['C', 'F', 'G', 'C'] },
  { name: 'ii - V - I', chords: ['Dm', 'G', 'C'] },
  { name: 'I - vi - IV - V', chords: ['C', 'Am', 'F', 'G'] },
  { name: 'IV - I - V - vi', chords: ['F', 'C', 'G', 'Am'] }
]

export function AIChordGenerator() {
  const [selectedKey, setSelectedKey] = useState('')
  const [selectedProgression, setSelectedProgression] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async () => {
    setIsGenerating(true)
    try {
      // TODO: Implement AI API call
      throw new Error('')
    } catch (error) {
      setIsGenerating(false)
      throw error
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Generate Chord Progression
          </CardTitle>
          <CardDescription>
            Create harmonic chord progressions for your songs
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Key</label>
              <Select value={selectedKey} onValueChange={setSelectedKey}>
                <SelectTrigger>
                  <SelectValue placeholder="Select key" />
                </SelectTrigger>
                <SelectContent>
                  {keys.map((key) => (
                    <SelectItem key={key} value={key}>{key}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Progression Type</label>
              <Select value={selectedProgression} onValueChange={setSelectedProgression}>
                <SelectTrigger>
                  <SelectValue placeholder="Select progression" />
                </SelectTrigger>
                <SelectContent>
                  {progressions.map((prog) => (
                    <SelectItem key={prog.name} value={prog.name}>
                      {prog.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full"
            variant="music"
          >
            {isGenerating ? 'Generating...' : 'Generate Chords'}
          </Button>

          <div className="text-center text-sm text-muted-foreground">
          </div>
        </CardContent>
      </Card>

    </div>
  )
}
