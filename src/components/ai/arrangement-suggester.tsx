"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sparkles } from 'lucide-react'

const songTypes = ['Pop', 'Rock', 'Electronic', 'Jazz', 'Classical', 'Hip Hop']
const moods = ['Energetic', 'Calm', 'Romantic', 'Dark', 'Uplifting', 'Melancholic']

export function AIArrangementSuggester() {
  const [songType, setSongType] = useState('')
  const [mood, setMood] = useState('')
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
            Arrangement Suggestions
          </CardTitle>
          <CardDescription>
            Get AI-powered arrangement ideas for your songs
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Song Type</label>
              <Select value={songType} onValueChange={setSongType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {songTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Mood</label>
              <Select value={mood} onValueChange={setMood}>
                <SelectTrigger>
                  <SelectValue placeholder="Select mood" />
                </SelectTrigger>
                <SelectContent>
                  {moods.map((m) => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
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
            {isGenerating ? 'Analyzing...' : 'Get Arrangement Ideas'}
          </Button>

          <div className="text-center text-sm text-muted-foreground">
          </div>
        </CardContent>
      </Card>

    </div>
  )
}
