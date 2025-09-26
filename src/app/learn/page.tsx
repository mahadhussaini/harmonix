"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  BookOpen,
  Play,
  CheckCircle,
  Star,
  Clock,
  Users,
  Award,
  Target,
  Music,
  Zap,
  Brain,
  Guitar,
  Mic,
  Sliders,
  Trophy
} from 'lucide-react'

interface Lesson {
  id: string
  title: string
  description: string
  category: 'theory' | 'production' | 'performance' | 'composition'
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  duration: number // in minutes
  completed: boolean
  progress: number // 0-100
  instructor: string
  rating: number
  students: number
}

interface Skill {
  id: string
  name: string
  category: string
  level: number // 1-5
  maxLevel: number
  xp: number
  xpToNext: number
  description: string
}

export default function LearnPage() {
  const [activeTab, setActiveTab] = useState('lessons')
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Mock lessons data
  const lessons: Lesson[] = [
    {
      id: '1',
      title: 'Understanding Chord Progressions',
      description: 'Learn the fundamentals of harmony and how chords work together',
      category: 'theory',
      difficulty: 'beginner',
      duration: 45,
      completed: true,
      progress: 100,
      instructor: 'Dr. Sarah Mitchell',
      rating: 4.8,
      students: 1247
    },
    {
      id: '2',
      title: 'EQ and Frequency Balancing',
      description: 'Master the art of equalization for professional-sounding mixes',
      category: 'production',
      difficulty: 'intermediate',
      duration: 60,
      completed: false,
      progress: 65,
      instructor: 'Mike Rodriguez',
      rating: 4.9,
      students: 892
    },
    {
      id: '3',
      title: 'Vocal Recording Techniques',
      description: 'Capture professional vocals with proper microphone techniques',
      category: 'performance',
      difficulty: 'beginner',
      duration: 35,
      completed: false,
      progress: 0,
      instructor: 'Emma Thompson',
      rating: 4.7,
      students: 2156
    },
    {
      id: '4',
      title: 'Advanced Composition Techniques',
      description: 'Explore complex composition methods and song structures',
      category: 'composition',
      difficulty: 'advanced',
      duration: 90,
      completed: false,
      progress: 25,
      instructor: 'Dr. James Wilson',
      rating: 4.6,
      students: 543
    }
  ]

  // Mock skills data
  const skills: Skill[] = [
    {
      id: '1',
      name: 'Music Theory',
      category: 'Theory',
      level: 3,
      maxLevel: 5,
      xp: 750,
      xpToNext: 1000,
      description: 'Understanding of harmony, melody, and rhythm'
    },
    {
      id: '2',
      name: 'Audio Production',
      category: 'Production',
      level: 4,
      maxLevel: 5,
      xp: 1200,
      xpToNext: 1500,
      description: 'Mixing, mastering, and audio engineering skills'
    },
    {
      id: '3',
      name: 'Songwriting',
      category: 'Composition',
      level: 2,
      maxLevel: 5,
      xp: 300,
      xpToNext: 500,
      description: 'Lyric writing and musical composition'
    },
    {
      id: '4',
      name: 'Performance',
      category: 'Performance',
      level: 3,
      maxLevel: 5,
      xp: 650,
      xpToNext: 1000,
      description: 'Live performance and recording techniques'
    }
  ]

  const filteredLessons = lessons.filter(lesson =>
    selectedCategory === 'all' || lesson.category === selectedCategory
  )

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

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'theory':
        return Brain
      case 'production':
        return Sliders
      case 'performance':
        return Mic
      case 'composition':
        return Music
      default:
        return BookOpen
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Learn</h1>
          <p className="text-muted-foreground mt-2">
            Master music theory, production, and performance skills
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="gap-1">
            <Star className="w-3 h-3" />
            Level 12 Producer
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Award className="w-3 h-3" />
            2,847 XP
          </Badge>
        </div>
      </div>

      {/* Learning Progress */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">24</p>
                <p className="text-sm text-muted-foreground">Lessons Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold">156</p>
                <p className="text-sm text-muted-foreground">Hours Learned</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="text-2xl font-bold">8</p>
                <p className="text-sm text-muted-foreground">Certificates Earned</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-purple-500" />
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Active Quests</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Skill Tree */}
      <Card>
        <CardHeader>
          <CardTitle>Skill Development</CardTitle>
          <CardDescription>Track your progress across different music disciplines</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.map((skill) => (
              <div key={skill.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">{skill.name}</span>
                    <Badge variant="outline" className="text-xs">
                      {skill.category}
                    </Badge>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Level {skill.level}/{skill.maxLevel}
                  </span>
                </div>
                <Progress value={(skill.level / skill.maxLevel) * 100} />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{skill.xp} XP</span>
                  <span>{skill.xpToNext - skill.xp} to next level</span>
                </div>
                <p className="text-xs text-muted-foreground">{skill.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Learning Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="lessons">Lessons</TabsTrigger>
          <TabsTrigger value="paths">Learning Paths</TabsTrigger>
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>

        <TabsContent value="lessons" className="space-y-4">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
            >
              All Categories
            </Button>
            <Button
              variant={selectedCategory === 'theory' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('theory')}
            >
              Theory
            </Button>
            <Button
              variant={selectedCategory === 'production' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('production')}
            >
              Production
            </Button>
            <Button
              variant={selectedCategory === 'performance' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('performance')}
            >
              Performance
            </Button>
            <Button
              variant={selectedCategory === 'composition' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('composition')}
            >
              Composition
            </Button>
          </div>

          {/* Lessons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredLessons.map((lesson) => {
              const CategoryIcon = getCategoryIcon(lesson.category)
              return (
                <Card key={lesson.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <CategoryIcon className="w-5 h-5 text-muted-foreground" />
                        <Badge className={`${getDifficultyColor(lesson.difficulty)} text-white text-xs`}>
                          {lesson.difficulty}
                        </Badge>
                      </div>
                      {lesson.completed && (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      )}
                    </div>
                    <CardTitle className="text-lg">{lesson.title}</CardTitle>
                    <CardDescription>{lesson.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3 text-muted-foreground" />
                            <span>{lesson.duration} min</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="w-3 h-3 text-muted-foreground" />
                            <span>{lesson.students}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="w-3 h-3 text-yellow-500" />
                            <span>{lesson.rating}</span>
                          </div>
                        </div>
                      </div>

                      {!lesson.completed && lesson.progress > 0 && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Progress</span>
                            <span>{lesson.progress}%</span>
                          </div>
                          <Progress value={lesson.progress} />
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          by {lesson.instructor}
                        </span>
                        <Button variant="music" size="sm">
                          {lesson.completed ? 'Review' : lesson.progress > 0 ? 'Continue' : 'Start'}
                          <Play className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="paths" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-purple-500/20 bg-gradient-to-br from-purple-500/5 to-pink-500/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-purple-500" />
                  Producer Mastery
                </CardTitle>
                <CardDescription>
                  Complete path to become a professional music producer
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>12/24 lessons</span>
                  </div>
                  <Progress value={50} />
                  <p className="text-sm text-muted-foreground">
                    Learn mixing, mastering, and advanced production techniques
                  </p>
                  <Button variant="music" className="w-full">
                    Continue Path
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-cyan-500/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Guitar className="w-5 h-5 text-blue-500" />
                  Songwriter Journey
                </CardTitle>
                <CardDescription>
                  Master the art of songwriting and composition
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>8/16 lessons</span>
                  </div>
                  <Progress value={50} />
                  <p className="text-sm text-muted-foreground">
                    Develop your unique voice and storytelling abilities
                  </p>
                  <Button variant="outline" className="w-full">
                    Start Path
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="certificates" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6 text-center">
                <Award className="w-12 h-12 mx-auto mb-4 text-yellow-500" />
                <h3 className="font-medium mb-2">Music Theory Fundamentals</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Completed December 2024
                </p>
                <Button variant="outline" size="sm">
                  View Certificate
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Award className="w-12 h-12 mx-auto mb-4 text-yellow-500" />
                <h3 className="font-medium mb-2">Audio Production Basics</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Completed November 2024
                </p>
                <Button variant="outline" size="sm">
                  View Certificate
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-yellow-500/10 rounded-full flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="font-medium">First Lesson Complete</h3>
                    <p className="text-sm text-muted-foreground">
                      Started your music learning journey
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="font-medium">Speed Learner</h3>
                    <p className="text-sm text-muted-foreground">
                      Completed 10 lessons in one week
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
