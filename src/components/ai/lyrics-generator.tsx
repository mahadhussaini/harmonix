"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Sparkles } from 'lucide-react'

export function AILyricsGenerator() {
  const [theme, setTheme] = useState('')
  const [style, setStyle] = useState('')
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
            Generate Lyrics
          </CardTitle>
          <CardDescription>
            Create poetic lyrics for your songs
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Theme/Topic</label>
              <Input
                placeholder="Love, heartbreak, freedom..."
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Style</label>
              <Input
                placeholder="Poetic, raw, storytelling..."
                value={style}
                onChange={(e) => setStyle(e.target.value)}
              />
            </div>
          </div>

          <Button
            onClick={handleGenerate}
            disabled={isGenerating || !theme}
            className="w-full"
            variant="music"
          >
            {isGenerating ? 'Writing lyrics...' : 'Generate Lyrics'}
          </Button>

          <div className="text-center text-sm text-muted-foreground">
          </div>
        </CardContent>
      </Card>

    </div>
  )
}
