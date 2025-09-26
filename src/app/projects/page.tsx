"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Plus,
  Search,
  Filter,
  Music
} from 'lucide-react'
import { ProjectCard } from '@/components/projects/project-card'
import { ProjectDetails } from '@/components/projects/project-details'
import { CreateProjectDialog } from '@/components/projects/create-project-dialog'

const projects = [
  {
    id: '1',
    title: 'Summer Vibes',
    description: 'A collection of upbeat electronic tracks',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
    status: 'In Progress',
    lastModified: '2 hours ago',
    collaborators: 3,
    tracks: 8,
    duration: '24:35',
    genre: 'Electronic',
    versions: 5,
    isFavorite: true
  },
  {
    id: '2',
    title: 'Acoustic Sessions',
    description: 'Intimate acoustic recordings',
    cover: 'https://images.unsplash.com/photo-1458560871784-56d23406c091?w=200&h=200&fit=crop',
    status: 'Completed',
    lastModified: '1 day ago',
    collaborators: 1,
    tracks: 12,
    duration: '45:20',
    genre: 'Acoustic',
    versions: 3,
    isFavorite: false
  },
  {
    id: '3',
    title: 'Rock Revolution',
    description: 'High-energy rock anthems',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
    status: 'Review',
    lastModified: '3 days ago',
    collaborators: 4,
    tracks: 6,
    duration: '18:45',
    genre: 'Rock',
    versions: 8,
    isFavorite: true
  },
  {
    id: '4',
    title: 'Jazz Standards',
    description: 'Modern takes on classic jazz tunes',
    cover: 'https://images.unsplash.com/photo-1458560871784-56d23406c091?w=200&h=200&fit=crop',
    status: 'Archived',
    lastModified: '1 week ago',
    collaborators: 2,
    tracks: 10,
    duration: '38:12',
    genre: 'Jazz',
    versions: 4,
    isFavorite: false
  }
]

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

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [activeTab, setActiveTab] = useState('all')

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTab = activeTab === 'all' ||
                      (activeTab === 'favorites' && project.isFavorite) ||
                      (activeTab === 'recent' && project.lastModified.includes('hour')) ||
                      project.status.toLowerCase() === activeTab
    return matchesSearch && matchesTab
  })

  if (selectedProject) {
    return (
      <ProjectDetails
        project={selectedProject}
        onBack={() => setSelectedProject(null)}
      />
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted-foreground mt-2">
            Manage your music projects, versions, and collaborations
          </p>
        </div>
        <Button variant="music" onClick={() => setShowCreateDialog(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          New Project
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Project Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All Projects</TabsTrigger>
          <TabsTrigger value="favorites">Favorites</TabsTrigger>
          <TabsTrigger value="in progress">In Progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-6">
          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <Music className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No projects found</h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery ? 'Try adjusting your search terms' : 'Create your first project to get started'}
              </p>
              <Button variant="music" onClick={() => setShowCreateDialog(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Project
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Create Project Dialog */}
      <CreateProjectDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
      />
    </div>
  )
}
