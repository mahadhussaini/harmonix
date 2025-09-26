"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Sparkles,
  Music,
  FileText,
  Guitar
} from 'lucide-react'
import { AIMelodyGenerator } from '@/components/ai/melody-generator'
import { AIChordGenerator } from '@/components/ai/chord-generator'
import { AILyricsGenerator } from '@/components/ai/lyrics-generator'
import { AIArrangementSuggester } from '@/components/ai/arrangement-suggester'

export default function AIAssistantPage() {
  const [activeTab, setActiveTab] = useState('melody')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">AI Music Assistant</h1>
          <p className="text-muted-foreground mt-2">
            Generate melodies, chords, lyrics, and get creative suggestions
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="gap-1">
            <Sparkles className="w-3 h-3" />
            AI Powered
          </Badge>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Music className="w-5 h-5 text-purple-500" />
              <div>
                <p className="text-2xl font-bold">0</p>
                <p className="text-sm text-muted-foreground"></p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Guitar className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">0</p>
                <p className="text-sm text-muted-foreground"></p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold">0</p>
                <p className="text-sm text-muted-foreground"></p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-pink-500" />
              <div>
                <p className="text-2xl font-bold">0</p>
                <p className="text-sm text-muted-foreground"></p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Tools Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="melody" className="gap-2">
            <Music className="w-4 h-4" />
            Melody
          </TabsTrigger>
          <TabsTrigger value="chords" className="gap-2">
            <Guitar className="w-4 h-4" />
            Chords
          </TabsTrigger>
          <TabsTrigger value="lyrics" className="gap-2">
            <FileText className="w-4 h-4" />
            Lyrics
          </TabsTrigger>
          <TabsTrigger value="arrangement" className="gap-2">
            <Sparkles className="w-4 h-4" />
            Arrangement
          </TabsTrigger>
        </TabsList>

        <TabsContent value="melody" className="space-y-6">
          <AIMelodyGenerator />
        </TabsContent>

        <TabsContent value="chords" className="space-y-6">
          <AIChordGenerator />
        </TabsContent>

        <TabsContent value="lyrics" className="space-y-6">
          <AILyricsGenerator />
        </TabsContent>

        <TabsContent value="arrangement" className="space-y-6">
          <AIArrangementSuggester />
        </TabsContent>
      </Tabs>

      {/* Backend Status */}
      <Card>
        <CardHeader>
          <CardTitle>Backend Status</CardTitle>
          <CardDescription>
            AI generation services are not yet implemented
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Sparkles className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">
              AI music generation backend is not implemented yet. All generation features will display appropriate error messages.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
