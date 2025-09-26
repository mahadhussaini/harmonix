"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  TrendingUp,
  TrendingDown,
  Users,
  Play,
  Heart,
  MessageCircle,
  Share,
  Clock,
  Music,
  Calendar
} from 'lucide-react'

interface MetricCard {
  title: string
  value: string
  change: number
  changeType: 'increase' | 'decrease'
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  description: string
}


export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('30d')
  const [activeTab, setActiveTab] = useState('overview')

  // Mock analytics data
  const metrics: MetricCard[] = [
    {
      title: 'Total Plays',
      value: '47.2K',
      change: 12.5,
      changeType: 'increase',
      icon: Play,
      description: 'Streams across all your tracks'
    },
    {
      title: 'New Followers',
      value: '+234',
      change: 8.2,
      changeType: 'increase',
      icon: Users,
      description: 'People who followed you this period'
    },
    {
      title: 'Engagement Rate',
      value: '24.7%',
      change: -2.1,
      changeType: 'decrease',
      icon: Heart,
      description: 'Likes, comments, and shares per post'
    },
    {
      title: 'Avg. Session Time',
      value: '18m 32s',
      change: 15.3,
      changeType: 'increase',
      icon: Clock,
      description: 'How long listeners stay engaged'
    }
  ]

  const topTracks = [
    { name: 'Summer Vibes', plays: 15420, growth: 23.5, duration: '3:24' },
    { name: 'Midnight City', plays: 12350, growth: -5.2, duration: '4:12' },
    { name: 'Electric Dreams', plays: 9876, growth: 18.7, duration: '2:56' },
    { name: 'Ocean Waves', plays: 8765, growth: 12.1, duration: '5:18' },
    { name: 'City Lights', plays: 7654, growth: 8.9, duration: '3:47' }
  ]

  const genreDistribution = [
    { name: 'Electronic', value: 35, color: '#8b5cf6' },
    { name: 'Pop', value: 28, color: '#ec4899' },
    { name: 'Hip Hop', value: 15, color: '#f59e0b' },
    { name: 'Rock', value: 12, color: '#ef4444' },
    { name: 'Jazz', value: 10, color: '#10b981' }
  ]

  const audienceDemographics = [
    { age: '18-24', percentage: 35, growth: 12.5 },
    { age: '25-34', percentage: 42, growth: 8.3 },
    { age: '35-44', percentage: 18, growth: -2.1 },
    { age: '45+', percentage: 5, growth: 5.7 }
  ]

  const engagementTrends = [
    { date: 'Jan 1', plays: 1200, likes: 89, comments: 23, shares: 12 },
    { date: 'Jan 8', plays: 1450, likes: 95, comments: 31, shares: 15 },
    { date: 'Jan 15', plays: 1320, likes: 87, comments: 28, shares: 14 },
    { date: 'Jan 22', plays: 1680, likes: 112, comments: 35, shares: 18 },
    { date: 'Jan 29', plays: 1820, likes: 128, comments: 42, shares: 22 }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics</h1>
          <p className="text-muted-foreground mt-2">
            Track your music performance and audience insights
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {metric.title}
                    </p>
                    <div className="flex items-center space-x-2 mt-2">
                      <p className="text-2xl font-bold">{metric.value}</p>
                      <div className={`flex items-center space-x-1 text-sm ${
                        metric.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {metric.changeType === 'increase' ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        <span>{Math.abs(metric.change)}%</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {metric.description}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-muted/50 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Detailed Analytics */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tracks">Track Performance</TabsTrigger>
          <TabsTrigger value="audience">Audience</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Engagement Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Engagement Overview</CardTitle>
                <CardDescription>How your audience interacts with your music</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Heart className="w-4 h-4 text-red-500" />
                      <span className="text-sm">Likes</span>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">2,847</p>
                      <p className="text-xs text-green-600">+12.3%</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <MessageCircle className="w-4 h-4 text-blue-500" />
                      <span className="text-sm">Comments</span>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">456</p>
                      <p className="text-xs text-green-600">+8.7%</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Share className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Shares</span>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">123</p>
                      <p className="text-xs text-red-600">-2.1%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Performing Tracks */}
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Tracks</CardTitle>
                <CardDescription>Your most popular songs this period</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topTracks.slice(0, 3).map((track, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                          <span className="text-sm font-medium text-primary">{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium text-sm">{track.name}</p>
                          <p className="text-xs text-muted-foreground">{track.plays.toLocaleString()} plays</p>
                        </div>
                      </div>
                      <Badge variant={track.growth > 0 ? "default" : "secondary"}>
                        {track.growth > 0 ? '+' : ''}{track.growth}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Genre Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Genre Distribution</CardTitle>
              <CardDescription>How your music spans different genres</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {genreDistribution.map((genre, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: genre.color }}
                      />
                      <span className="text-sm font-medium">{genre.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-muted rounded-full h-2">
                        <div
                          className="h-2 rounded-full"
                          style={{
                            backgroundColor: genre.color,
                            width: `${genre.value}%`
                          }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground w-8">{genre.value}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tracks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Track Performance</CardTitle>
              <CardDescription>Detailed analytics for each of your tracks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topTracks.map((track, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                        <Music className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-medium">{track.name}</h3>
                        <p className="text-sm text-muted-foreground">{track.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-8">
                      <div className="text-center">
                        <p className="text-lg font-bold">{track.plays.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Plays</p>
                      </div>
                      <div className="text-center">
                        <p className={`text-lg font-bold ${
                          track.growth > 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {track.growth > 0 ? '+' : ''}{track.growth}%
                        </p>
                        <p className="text-xs text-muted-foreground">Growth</p>
                      </div>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audience" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Age Demographics */}
            <Card>
              <CardHeader>
                <CardTitle>Age Demographics</CardTitle>
                <CardDescription>Breakdown of your audience by age group</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {audienceDemographics.map((demo, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{demo.age}</span>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{demo.percentage}%</span>
                          <span className={`text-xs ${
                            demo.growth > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {demo.growth > 0 ? '+' : ''}{demo.growth}%
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${demo.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Geographic Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Top Countries</CardTitle>
                <CardDescription>Where your listeners are located</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { country: 'United States', percentage: 34.2, flag: '🇺🇸' },
                    { country: 'United Kingdom', percentage: 18.7, flag: '🇬🇧' },
                    { country: 'Canada', percentage: 12.3, flag: '🇨🇦' },
                    { country: 'Australia', percentage: 8.9, flag: '🇦🇺' },
                    { country: 'Germany', percentage: 6.5, flag: '🇩🇪' }
                  ].map((country, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{country.flag}</span>
                        <span className="text-sm font-medium">{country.country}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{country.percentage}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Engagement Trends</CardTitle>
              <CardDescription>How your content performs over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {engagementTrends.map((data, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="font-medium">{data.date}</div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <div className="flex items-center space-x-1">
                          <Play className="w-3 h-3 text-muted-foreground" />
                          <span className="font-medium">{data.plays}</span>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center space-x-1">
                          <Heart className="w-3 h-3 text-red-500" />
                          <span className="font-medium">{data.likes}</span>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="w-3 h-3 text-blue-500" />
                          <span className="font-medium">{data.comments}</span>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center space-x-1">
                          <Share className="w-3 h-3 text-green-500" />
                          <span className="font-medium">{data.shares}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Insights</CardTitle>
                <CardDescription>AI-powered recommendations to improve your reach</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <h4 className="font-medium text-blue-700 dark:text-blue-300">Optimal Posting Time</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Your tracks perform 40% better when posted between 7-9 PM EST
                  </p>
                </div>

                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <h4 className="font-medium text-green-700 dark:text-green-300">Genre Opportunity</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Electronic tracks in your catalog have 25% higher engagement
                  </p>
                </div>

                <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                  <h4 className="font-medium text-purple-700 dark:text-purple-300">Collaboration Potential</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Partnering with vocalists could increase your reach by 60%
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Growth Opportunities</CardTitle>
                <CardDescription>Areas to focus on for better performance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Increase Engagement</h4>
                    <p className="text-sm text-muted-foreground">Respond to comments within 24 hours</p>
                  </div>
                  <Badge variant="secondary">High Impact</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Release Consistency</h4>
                    <p className="text-sm text-muted-foreground">Post new content every 2 weeks</p>
                  </div>
                  <Badge variant="secondary">Medium Impact</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Cross-Promotion</h4>
                    <p className="text-sm text-muted-foreground">Collaborate with similar artists</p>
                  </div>
                  <Badge variant="secondary">Medium Impact</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
