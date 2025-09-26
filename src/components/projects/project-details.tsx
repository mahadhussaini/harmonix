"use client"

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  ArrowLeft,
  Download,
  Share,
  GitBranch,
  Clock,
  Users,
  Music,
  Play,
  Plus,
  MoreHorizontal,
  Edit,
  GitCommit,
  GitMerge,
  RotateCcw,
  History
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface Project {
  id: string
  title: string
  description: string
  cover: string
  status: string
  lastModified: string
  collaborators: number
  tracks: number
  duration: string
  genre: string
  versions: number
  isFavorite: boolean
}

interface ProjectDetailsProps {
  project: Project
  onBack: () => void
}

const mockTracks = [
  { id: '1', title: 'Main Theme', duration: '3:24', status: 'Completed' },
  { id: '2', title: 'Verse Melody', duration: '2:15', status: 'In Progress' },
  { id: '3', title: 'Chorus Hook', duration: '1:45', status: 'Review' },
  { id: '4', title: 'Bridge Section', duration: '2:08', status: 'Completed' }
]

const mockVersions = [
  { id: '1', version: 'v1.0', date: '2024-01-15', changes: 'Initial mix' },
  { id: '2', version: 'v1.1', date: '2024-01-16', changes: 'Added reverb' },
  { id: '3', version: 'v1.2', date: '2024-01-17', changes: 'Mastered final' }
]

export function ProjectDetails({ project, onBack }: ProjectDetailsProps) {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{project.title}</h1>
            <p className="text-muted-foreground">{project.description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
          <Button variant="outline">
            <Share className="w-4 h-4 mr-2" />
            Share
          </Button>
          <Button variant="music">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <GitBranch className="w-4 h-4 mr-2" />
                Create Version
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Users className="w-4 h-4 mr-2" />
                Manage Collaborators
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                Archive Project
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Project Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Music className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">{project.tracks}</p>
                <p className="text-sm text-muted-foreground">Tracks</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold">{project.collaborators}</p>
                <p className="text-sm text-muted-foreground">Collaborators</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-purple-500" />
              <div>
                <p className="text-2xl font-bold">{project.duration}</p>
                <p className="text-sm text-muted-foreground">Duration</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <GitBranch className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-2xl font-bold">{project.versions}</p>
                <p className="text-sm text-muted-foreground">Versions</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tracks">Tracks</TabsTrigger>
          <TabsTrigger value="versions">Versions</TabsTrigger>
          <TabsTrigger value="collaborators">Collaborators</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Project Cover */}
            <Card>
              <CardHeader>
                <CardTitle>Project Cover</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-square bg-muted rounded-lg overflow-hidden relative">
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between mt-4">
                  <Badge variant="secondary">{project.genre}</Badge>
                  <Badge variant="outline">{project.status}</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <Play className="w-4 h-4 mr-2" />
                  Play All Tracks
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Track
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Users className="w-4 h-4 mr-2" />
                  Invite Collaborator
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <GitBranch className="w-4 h-4 mr-2" />
                  Create New Version
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tracks" className="space-y-4">
          {mockTracks.map((track) => (
            <Card key={track.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Button variant="ghost" size="icon">
                      <Play className="w-4 h-4" />
                    </Button>
                    <div>
                      <h3 className="font-medium">{track.title}</h3>
                      <p className="text-sm text-muted-foreground">{track.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">{track.status}</Badge>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="versions" className="space-y-4">
          {mockVersions.map((version) => (
            <Card key={version.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">{version.version}</h3>
                    <p className="text-sm text-muted-foreground">
                      {version.date} • {version.changes}
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="collaborators" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: 'Alex Johnson', role: 'Owner', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face' },
              { name: 'Sarah Chen', role: 'Vocalist', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face' },
              { name: 'Mike Davis', role: 'Guitarist', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face' }
            ].map((collaborator, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={collaborator.avatar} alt={collaborator.name} />
                        <AvatarFallback>{collaborator.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-medium">{collaborator.name}</h3>
                        <p className="text-sm text-muted-foreground">{collaborator.role}</p>
                      </div>
                    </div>
                    <Badge variant="outline">{collaborator.role}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">Project History</h3>
              <p className="text-sm text-muted-foreground">
                Complete change history with branching and merging
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline">
                <GitBranch className="w-4 h-4 mr-2" />
                Create Branch
              </Button>
              <Button variant="music">
                <GitCommit className="w-4 h-4 mr-2" />
                Commit Changes
              </Button>
            </div>
          </div>

          {/* Git-like History Visualization */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                Commit History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    id: '1',
                    hash: 'a1b2c3d',
                    message: 'Added final chorus and bridge sections',
                    author: 'Alex Johnson',
                    timestamp: '2 hours ago',
                    branch: 'main',
                    changes: '+2 tracks, -1 effect',
                    type: 'commit'
                  },
                  {
                    id: '2',
                    hash: 'e4f5g6h',
                    message: 'Merge feature/vocals into main',
                    author: 'Sarah Chen',
                    timestamp: '1 day ago',
                    branch: 'main',
                    changes: 'Merged 3 commits',
                    type: 'merge'
                  },
                  {
                    id: '3',
                    hash: 'i7j8k9l',
                    message: 'Added vocal harmonies and backing tracks',
                    author: 'Sarah Chen',
                    timestamp: '1 day ago',
                    branch: 'feature/vocals',
                    changes: '+3 tracks, +1 effect',
                    type: 'commit'
                  },
                  {
                    id: '4',
                    hash: 'm0n1o2p',
                    message: 'Initial project setup with drum loop',
                    author: 'Alex Johnson',
                    timestamp: '3 days ago',
                    branch: 'main',
                    changes: '+1 track',
                    type: 'commit'
                  }
                ].map((commit, index) => (
                  <div key={commit.id} className="flex items-start space-x-4">
                    {/* Git Graph Visualization */}
                    <div className="flex flex-col items-center">
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        commit.type === 'merge'
                          ? 'bg-purple-500 border-purple-500'
                          : 'bg-blue-500 border-blue-500'
                      }`} />
                      {index < 3 && (
                        <div className="w-0.5 h-8 bg-border mt-2" />
                      )}
                    </div>

                    {/* Commit Details */}
                    <div className="flex-1 pb-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-sm text-muted-foreground">
                            {commit.hash}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {commit.branch}
                          </Badge>
                          {commit.type === 'merge' && (
                            <Badge variant="secondary" className="text-xs">
                              <GitMerge className="w-3 h-3 mr-1" />
                              Merge
                            </Badge>
                          )}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {commit.timestamp}
                        </span>
                      </div>

                      <h4 className="font-medium mb-1">{commit.message}</h4>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-4">
                          <span className="text-muted-foreground">
                            by {commit.author}
                          </span>
                          <span className="text-muted-foreground">
                            {commit.changes}
                          </span>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <RotateCcw className="w-3 h-3 mr-1" />
                            Revert
                          </Button>
                          <Button variant="ghost" size="sm">
                            View Changes
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Branch Management */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="w-5 h-5" />
                Branches
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: 'main', commits: 12, lastCommit: '2 hours ago', current: true },
                  { name: 'feature/vocals', commits: 5, lastCommit: '1 day ago', current: false },
                  { name: 'experiment/electronic', commits: 3, lastCommit: '3 days ago', current: false }
                ].map((branch) => (
                  <div key={branch.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        branch.current ? 'bg-green-500' : 'bg-gray-400'
                      }`} />
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{branch.name}</span>
                          {branch.current && <Badge variant="secondary">Current</Badge>}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {branch.commits} commits • Last updated {branch.lastCommit}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      {!branch.current && (
                        <Button variant="outline" size="sm">
                          Switch to Branch
                        </Button>
                      )}
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Version Comparison */}
          <Card>
            <CardHeader>
              <CardTitle>Compare Versions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">From</label>
                  <select className="w-full p-2 border rounded-md">
                    <option>Current (main)</option>
                    <option>v1.2 - Added vocals</option>
                    <option>v1.1 - Added reverb</option>
                    <option>v1.0 - Initial setup</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">To</label>
                  <select className="w-full p-2 border rounded-md">
                    <option>v1.2 - Added vocals</option>
                    <option>Current (main)</option>
                    <option>v1.1 - Added reverb</option>
                    <option>v1.0 - Initial setup</option>
                  </select>
                </div>
              </div>

              <Button className="w-full">
                <GitMerge className="w-4 h-4 mr-2" />
                Compare Versions
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
