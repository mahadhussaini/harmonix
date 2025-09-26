"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Search,
  TrendingUp,
  Heart,
  MessageCircle,
  Share,
  Play,
  Users,
  Music,
  Filter,
  Star
} from 'lucide-react'
import { TrackCard } from '@/components/community/track-card'
import { ArtistProfile } from '@/components/community/artist-profile'

const trendingTracks = [
  {
    id: '1',
    title: 'Midnight City',
    artist: 'The Synthesizers',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    duration: '4:23',
    plays: 15420,
    likes: 2340,
    genre: 'Electronic',
    isPlaying: false,
    collaborators: ['Alex Johnson', 'Sarah Chen']
  },
  {
    id: '2',
    title: 'Ocean Waves',
    artist: 'Calm Collective',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
    cover: 'https://images.unsplash.com/photo-1458560871784-56d23406c091?w=300&h=300&fit=crop',
    duration: '3:45',
    plays: 8930,
    likes: 1876,
    genre: 'Ambient',
    isPlaying: false,
    collaborators: ['Mike Davis']
  },
  {
    id: '3',
    title: 'Rock Revolution',
    artist: 'Guitar Heroes',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    duration: '5:12',
    plays: 12100,
    likes: 2987,
    genre: 'Rock',
    isPlaying: false,
    collaborators: ['Emma Wilson', 'John Smith']
  }
]

const featuredArtists = [
  {
    id: '1',
    name: 'Alex Johnson',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    role: 'Producer',
    followers: 1234,
    tracks: 45,
    genres: ['Electronic', 'Pop'],
    isFollowing: false
  },
  {
    id: '2',
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    role: 'Vocalist',
    followers: 2156,
    tracks: 32,
    genres: ['R&B', 'Pop'],
    isFollowing: true
  },
  {
    id: '3',
    name: 'Mike Davis',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    role: 'Guitarist',
    followers: 987,
    tracks: 28,
    genres: ['Rock', 'Blues'],
    isFollowing: false
  }
]

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('tracks')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Discover</h1>
          <p className="text-muted-foreground mt-2">
            Explore music, connect with artists, and find inspiration
          </p>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search tracks, artists, genres..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tracks" className="gap-2">
            <Music className="w-4 h-4" />
            Tracks
          </TabsTrigger>
          <TabsTrigger value="artists" className="gap-2">
            <Users className="w-4 h-4" />
            Artists
          </TabsTrigger>
          <TabsTrigger value="feed" className="gap-2">
            <TrendingUp className="w-4 h-4" />
            Community Feed
          </TabsTrigger>
        </TabsList>

        <TabsContent value="tracks" className="space-y-6">
          {/* Trending Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Trending Now</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {trendingTracks.map((track) => (
                <TrackCard key={track.id} track={track} />
              ))}
            </div>
          </div>

          {/* Genre Sections */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Electronic</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {trendingTracks.slice(0, 3).map((track) => (
                <TrackCard key={`electronic-${track.id}`} track={track} />
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="artists" className="space-y-6">
          {/* Featured Artists */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Star className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Featured Artists</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredArtists.map((artist) => (
                <ArtistProfile key={artist.id} artist={artist} />
              ))}
            </div>
          </div>

          {/* Rising Artists */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Rising Stars</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredArtists.slice(0, 2).map((artist) => (
                <ArtistProfile key={`rising-${artist.id}`} artist={artist} />
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="feed" className="space-y-6">
          {/* Community Feed */}
          <div className="space-y-4">
            {[
              {
                id: '1',
                type: 'track_release',
                user: 'Alex Johnson',
                avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
                content: 'Just released a new electronic track!',
                track: 'Neon Dreams',
                time: '2 hours ago',
                likes: 24,
                comments: 8
              },
              {
                id: '2',
                type: 'collaboration',
                user: 'Sarah Chen',
                avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
                content: 'Looking for a guitarist for a rock project',
                time: '4 hours ago',
                likes: 12,
                comments: 15
              },
              {
                id: '3',
                type: 'achievement',
                user: 'Mike Davis',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
                content: 'Reached 10,000 plays on "Electric Soul"!',
                time: '6 hours ago',
                likes: 45,
                comments: 22
              }
            ].map((post) => (
              <Card key={post.id}>
                <CardContent className="p-4">
                  <div className="flex space-x-3">
                    <Avatar>
                      <AvatarImage src={post.avatar} alt={post.user} />
                      <AvatarFallback>{post.user[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-medium">{post.user}</span>
                        <span className="text-sm text-muted-foreground">{post.time}</span>
                      </div>
                      <p className="mb-3">{post.content}</p>
                      {post.track && (
                        <div className="bg-muted p-3 rounded-lg mb-3">
                          <div className="flex items-center space-x-2">
                            <Music className="w-4 h-4" />
                            <span className="font-medium">{post.track}</span>
                            <Button size="sm" variant="ghost">
                              <Play className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      )}
                      <div className="flex items-center space-x-4">
                        <Button variant="ghost" size="sm" className="gap-1">
                          <Heart className="w-3 h-3" />
                          {post.likes}
                        </Button>
                        <Button variant="ghost" size="sm" className="gap-1">
                          <MessageCircle className="w-3 h-3" />
                          {post.comments}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
