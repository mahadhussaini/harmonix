"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Trophy,
  Clock,
  Users,
  Star,
  Play,
  Calendar,
  Target,
  Award,
  TrendingUp,
  Music
} from 'lucide-react'

interface Challenge {
  id: string
  title: string
  description: string
  type: 'remix' | 'original' | 'collaboration' | 'cover'
  status: 'active' | 'upcoming' | 'completed'
  startDate: string
  endDate: string
  participants: number
  maxParticipants?: number
  prize?: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  theme?: string
  submissions: number
  featured: boolean
}

interface Submission {
  id: string
  challengeId: string
  user: {
    id: string
    name: string
    avatar?: string
  }
  title: string
  votes: number
  plays: number
  submittedAt: string
}

export default function ChallengesPage() {
  const [activeTab, setActiveTab] = useState('active')

  // Mock challenges data
  const challenges: Challenge[] = [
    {
      id: '1',
      title: 'Summer Vibes Remix Contest',
      description: 'Remix our featured track with your unique summer twist. Best remixes win prizes!',
      type: 'remix',
      status: 'active',
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      participants: 234,
      maxParticipants: 500,
      prize: '$500 + Feature on Homepage',
      difficulty: 'intermediate',
      theme: 'Summer 2024',
      submissions: 89,
      featured: true
    },
    {
      id: '2',
      title: '24-Hour Beat Battle',
      description: 'Create an original beat in just 24 hours! Theme: Cyberpunk',
      type: 'original',
      status: 'upcoming',
      startDate: '2024-02-01',
      endDate: '2024-02-02',
      participants: 0,
      maxParticipants: 100,
      prize: 'Studio Equipment + Mentorship',
      difficulty: 'advanced',
      theme: 'Cyberpunk',
      submissions: 0,
      featured: false
    },
    {
      id: '3',
      title: 'Collaboration Challenge',
      description: 'Team up with another musician to create something amazing',
      type: 'collaboration',
      status: 'active',
      startDate: '2024-01-01',
      endDate: '2024-03-01',
      participants: 156,
      prize: 'Featured Artist Spot',
      difficulty: 'intermediate',
      submissions: 67,
      featured: false
    },
    {
      id: '4',
      title: 'Classic Rock Covers',
      description: 'Put your spin on legendary rock songs',
      type: 'cover',
      status: 'completed',
      startDate: '2023-12-01',
      endDate: '2024-01-01',
      participants: 312,
      submissions: 187,
      difficulty: 'beginner',
      featured: false
    }
  ]

  const submissions: Submission[] = [
    {
      id: '1',
      challengeId: '1',
      user: { id: '1', name: 'Alex Johnson', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face' },
      title: 'Tropical Sunset Remix',
      votes: 245,
      plays: 1234,
      submittedAt: '2 days ago'
    },
    {
      id: '2',
      challengeId: '1',
      user: { id: '2', name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face' },
      title: 'Beach Party Edit',
      votes: 189,
      plays: 987,
      submittedAt: '1 day ago'
    }
  ]

  const filteredChallenges = challenges.filter(challenge => {
    switch (activeTab) {
      case 'active':
        return challenge.status === 'active'
      case 'upcoming':
        return challenge.status === 'upcoming'
      case 'completed':
        return challenge.status === 'completed'
      default:
        return true
    }
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-500'
      case 'intermediate':
        return 'bg-yellow-500'
      case 'advanced':
        return 'bg-red-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500'
      case 'upcoming':
        return 'bg-blue-500'
      case 'completed':
        return 'bg-gray-500'
      default:
        return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Challenges</h1>
          <p className="text-muted-foreground mt-2">
            Join music challenges, compete with creators, and win prizes
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="gap-1">
            <Trophy className="w-3 h-3" />
            1,247 Active Participants
          </Badge>
        </div>
      </div>

      {/* Featured Challenge */}
      {challenges.find(c => c.featured) && (
        <Card className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge className="bg-purple-500 text-white gap-1">
                <Star className="w-3 h-3" />
                Featured Challenge
              </Badge>
              <Badge className={`${getStatusColor('active')} text-white`}>
                ACTIVE
              </Badge>
            </div>
            <CardTitle className="text-2xl">{challenges.find(c => c.featured)?.title}</CardTitle>
            <CardDescription className="text-base">
              {challenges.find(c => c.featured)?.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{challenges.find(c => c.featured)?.participants} participants</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">Ends in 23 days</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Trophy className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-medium">{challenges.find(c => c.featured)?.prize}</span>
                </div>
              </div>
              <Button variant="music" size="lg">
                Join Challenge
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="text-2xl font-bold">47</p>
                <p className="text-sm text-muted-foreground">Challenges Won</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Active Challenges</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold">89</p>
                <p className="text-sm text-muted-foreground">Submissions</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-purple-500" />
              <div>
                <p className="text-2xl font-bold">$2.3K</p>
                <p className="text-sm text-muted-foreground">Prize Money Won</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Challenges Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="active">Active ({challenges.filter(c => c.status === 'active').length})</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming ({challenges.filter(c => c.status === 'upcoming').length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({challenges.filter(c => c.status === 'completed').length})</TabsTrigger>
          <TabsTrigger value="my-challenges">My Challenges</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {filteredChallenges.length === 0 ? (
            <div className="text-center py-12">
              <Trophy className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-medium mb-2">No challenges found</h3>
              <p className="text-muted-foreground">Check back later for new challenges!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredChallenges.map((challenge) => (
                <Card key={challenge.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge className={`${getDifficultyColor(challenge.difficulty)} text-white text-xs`}>
                        {challenge.difficulty.toUpperCase()}
                      </Badge>
                      <Badge className={`${getStatusColor(challenge.status)} text-white`}>
                        {challenge.status.toUpperCase()}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{challenge.title}</CardTitle>
                    <CardDescription>{challenge.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {challenge.theme && (
                        <div className="flex items-center space-x-2">
                          <Music className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">Theme: {challenge.theme}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Users className="w-3 h-3 text-muted-foreground" />
                            <span>{challenge.participants}{challenge.maxParticipants ? `/${challenge.maxParticipants}` : ''}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3 text-muted-foreground" />
                            <span>Ends {challenge.endDate}</span>
                          </div>
                        </div>
                      </div>

                      {challenge.prize && (
                        <div className="flex items-center space-x-2">
                          <Trophy className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm font-medium">{challenge.prize}</span>
                        </div>
                      )}

                      {challenge.status === 'active' && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Progress</span>
                            <span>{challenge.submissions} submissions</span>
                          </div>
                          <Progress value={(challenge.submissions / challenge.participants) * 100} />
                        </div>
                      )}

                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Play className="w-3 h-3 mr-1" />
                          View Details
                        </Button>
                        {challenge.status === 'active' && (
                          <Button variant="music" size="sm" className="flex-1">
                            Join Challenge
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="my-challenges" className="space-y-4">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Your Submissions</h3>
            {submissions.map((submission) => (
              <Card key={submission.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={submission.user.avatar} alt={submission.user.name} />
                        <AvatarFallback>{submission.user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium">{submission.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          by {submission.user.name} • {submission.submittedAt}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 text-yellow-500" />
                        <span>{submission.votes}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Play className="w-3 h-3 text-muted-foreground" />
                        <span>{submission.plays}</span>
                      </div>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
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
