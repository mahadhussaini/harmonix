"use client"

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Music,
  Users,
  Clock,
  Star,
  MoreHorizontal,
  Download,
  Share,
  Archive
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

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

interface ProjectCardProps {
  project: Project
  onClick: () => void
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'bg-green-500'
      case 'in progress':
        return 'bg-blue-500'
      case 'review':
        return 'bg-yellow-500'
      case 'archived':
        return 'bg-gray-500'
      default:
        return 'bg-gray-500'
    }
  }

  return (
    <div
      className="bg-card border rounded-lg overflow-hidden hover:shadow-md transition-all cursor-pointer group"
      onClick={onClick}
    >
      {/* Cover Image */}
      <div className="relative aspect-square bg-muted">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          className="object-cover"
        />
        <div className="absolute top-2 right-2 flex space-x-1">
          {project.isFavorite && (
            <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
              <Star className="w-3 h-3 text-white fill-current" />
            </div>
          )}
          <div className={cn("w-2 h-2 rounded-full", getStatusColor(project.status))} />
        </div>
      </div>

      {/* Project Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-medium truncate">{project.title}</h3>
            <p className="text-sm text-muted-foreground truncate">
              {project.description}
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Download className="w-4 h-4 mr-2" />
                Export
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Share className="w-4 h-4 mr-2" />
                Share
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Archive className="w-4 h-4 mr-2" />
                Archive
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Metadata */}
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              <Music className="w-3 h-3" />
              <span>{project.tracks}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-3 h-3" />
              <span>{project.collaborators}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{project.duration}</span>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs">
            {project.genre}
          </Badge>
          <div className="text-xs text-muted-foreground">
            {project.lastModified}
          </div>
        </div>
      </div>
    </div>
  )
}
