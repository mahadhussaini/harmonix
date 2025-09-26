import { Play, Plus, Users, TrendingUp, Music, Headphones } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Data will be loaded from backend API when implemented
interface Project {
  id: number
  title: string
  collaborators: number
  lastModified: string
  duration: string
  status: string
}

interface CollaborationInvite {
  id: number
  from: string
  project: string
  role: string
  time: string
}

interface TrendingTrack {
  id: number
  title: string
  artist: string
  plays: number
  genre: string
}

const recentProjects: Project[] = [
  {
    id: 1,
    title: "Summer Vibes",
    collaborators: 3,
    lastModified: "2 hours ago",
    duration: "3:24",
    status: "In Progress"
  },
  {
    id: 2,
    title: "Electronic Dreams",
    collaborators: 2,
    lastModified: "1 day ago",
    duration: "4:12",
    status: "Review"
  },
  {
    id: 3,
    title: "Acoustic Soul",
    collaborators: 1,
    lastModified: "3 days ago",
    duration: "2:56",
    status: "Completed"
  }
]

const collaborationInvites: CollaborationInvite[] = [
  {
    id: 1,
    from: "Alex Johnson",
    project: "Indie Rock Anthem",
    role: "Vocalist needed",
    time: "1 hour ago"
  },
  {
    id: 2,
    from: "Sarah Chen",
    project: "Jazz Fusion",
    role: "Guitar collaboration",
    time: "5 hours ago"
  }
]

const trendingTracks: TrendingTrack[] = [
  {
    id: 1,
    title: "Midnight City",
    artist: "The Synthesizers",
    plays: 15420,
    genre: "Electronic"
  },
  {
    id: 2,
    title: "Ocean Waves",
    artist: "Calm Collective",
    plays: 8930,
    genre: "Ambient"
  },
  {
    id: 3,
    title: "Rock Revolution",
    artist: "Guitar Heroes",
    plays: 12100,
    genre: "Rock"
  }
]

export default function Dashboard() {
  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl lg:text-3xl font-bold truncate">Welcome back!</h1>
          <p className="text-muted-foreground mt-2 text-sm lg:text-base">
            Ready to create something amazing today?
          </p>
        </div>
        <Button variant="music" size="lg" className="gap-2 w-full sm:w-auto">
          <Plus className="w-4 h-4 lg:w-5 lg:h-5" />
          New Project
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Your Projects</CardTitle>
            <Music className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground"></p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Collaborations</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground"></p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Plays</CardTitle>
            <Play className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground"></p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Assists</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground"></p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
        {/* Recent Projects */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg lg:text-xl">Recent Projects</CardTitle>
            <CardDescription>Your latest musical creations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 lg:space-y-4">
            {recentProjects.length === 0 ? (
              <div className="text-center py-6 lg:py-8">
                <Music className="w-10 h-10 lg:w-12 lg:h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-4 text-sm lg:text-base">
                  No projects yet. 
                </p>
                <Button variant="outline" disabled className="w-full sm:w-auto">
                  View All Projects
                </Button>
              </div>
            ) : (
              recentProjects.map((project) => (
                <div key={project.id} className="flex items-center space-x-3 lg:space-x-4 p-3 lg:p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Music className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate text-sm lg:text-base">{project.title}</h3>
                    <p className="text-xs lg:text-sm text-muted-foreground">
                      {project.collaborators} collaborators • {project.lastModified}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-medium">{project.duration}</p>
                    <p className="text-xs text-muted-foreground">{project.status}</p>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Collaboration Invites */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg lg:text-xl">Collaboration Invites</CardTitle>
            <CardDescription>Join other musicians in their projects</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 lg:space-y-4">
            {collaborationInvites.length === 0 ? (
              <div className="text-center py-6 lg:py-8">
                <Users className="w-10 h-10 lg:w-12 lg:h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-4 text-sm lg:text-base">
                  No collaboration invites. 
                </p>
                <Button variant="outline" disabled className="w-full sm:w-auto">
                  View All Invites
                </Button>
              </div>
            ) : (
              collaborationInvites.map((invite) => (
                <div key={invite.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 lg:p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate text-sm lg:text-base">{invite.project}</h3>
                    <p className="text-xs lg:text-sm text-muted-foreground">
                      From {invite.from} • {invite.role}
                    </p>
                    <p className="text-xs text-muted-foreground">{invite.time}</p>
                  </div>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <Button size="sm" variant="outline" className="flex-1 sm:flex-none">
                      Decline
                    </Button>
                    <Button size="sm" variant="music" className="flex-1 sm:flex-none">
                      Accept
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Trending Tracks */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg lg:text-xl">Trending in Community</CardTitle>
          <CardDescription>Discover what&apos;s popular in the Harmonix community</CardDescription>
        </CardHeader>
        <CardContent>
          {trendingTracks.length === 0 ? (
            <div className="text-center py-6 lg:py-8">
              <TrendingUp className="w-10 h-10 lg:w-12 lg:h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-sm lg:text-base">
                No trending tracks available. 
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
              {trendingTracks.map((track, index) => (
                <div key={track.id} className="flex items-center space-x-3 lg:space-x-4 p-3 lg:p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium">#{index + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate text-sm lg:text-base">{track.title}</h3>
                    <p className="text-xs lg:text-sm text-muted-foreground">{track.artist}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Headphones className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{track.plays.toLocaleString()}</span>
                      <span className="text-xs text-muted-foreground">• {track.genre}</span>
                    </div>
                  </div>
                  <Button size="icon" variant="ghost" className="flex-shrink-0">
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
