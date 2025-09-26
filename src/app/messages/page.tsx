"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  MessageCircle,
  Search,
  Plus
} from 'lucide-react'
import { ConversationList } from '@/components/messages/conversation-list'
import { MessageThread } from '@/components/messages/message-thread'
import { NewConversationDialog } from '@/components/messages/new-conversation-dialog'

interface Conversation {
  id: string
  type: 'DIRECT' | 'GROUP'
  name?: string
  participants: Array<{
    id: string
    name: string
    avatar?: string
  }>
  lastMessage?: {
    content: string
    sender: string
    timestamp: string
  }
  unreadCount: number
}

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)
  const [showNewConversation, setShowNewConversation] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  // Mock data - in real implementation, fetch from API
  useEffect(() => {
    const mockConversations: Conversation[] = [
      {
        id: '1',
        type: 'DIRECT',
        participants: [
          { id: '2', name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face' }
        ],
        lastMessage: {
          content: 'Hey, loved your latest track! Want to collaborate?',
          sender: 'Sarah Chen',
          timestamp: '2 hours ago'
        },
        unreadCount: 2
      },
      {
        id: '2',
        type: 'DIRECT',
        participants: [
          { id: '3', name: 'Mike Davis', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face' }
        ],
        lastMessage: {
          content: 'Check out this chord progression I created',
          sender: 'Mike Davis',
          timestamp: '1 day ago'
        },
        unreadCount: 0
      },
      {
        id: '3',
        type: 'GROUP',
        name: 'Electronic Producers',
        participants: [
          { id: '2', name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face' },
          { id: '3', name: 'Mike Davis', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face' },
          { id: '4', name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face' }
        ],
        lastMessage: {
          content: 'Anyone interested in a remix contest?',
          sender: 'Alex Rivera',
          timestamp: '3 hours ago'
        },
        unreadCount: 5
      }
    ]
    setConversations(mockConversations)
  }, [])

  const filteredConversations = conversations.filter(conversation => {
    const matchesSearch = searchQuery === '' ||
      conversation.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conversation.participants.some(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesTab = activeTab === 'all' ||
      (activeTab === 'unread' && conversation.unreadCount > 0) ||
      (activeTab === 'groups' && conversation.type === 'GROUP') ||
      (activeTab === 'direct' && conversation.type === 'DIRECT')

    return matchesSearch && matchesTab
  })

  return (
    <div className="h-screen flex">
      {/* Sidebar */}
      <div className="w-80 border-r bg-card flex flex-col">
        {/* Header */}
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold">Messages</h1>
            <Button
              size="icon"
              onClick={() => setShowNewConversation(true)}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mx-4 mt-4">
            <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
            <TabsTrigger value="unread" className="text-xs">Unread</TabsTrigger>
            <TabsTrigger value="direct" className="text-xs">Direct</TabsTrigger>
            <TabsTrigger value="groups" className="text-xs">Groups</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="flex-1 p-0">
            <ConversationList
              conversations={filteredConversations}
              selectedConversation={selectedConversation}
              onSelectConversation={setSelectedConversation}
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <MessageThread
            conversation={selectedConversation}
            onBack={() => setSelectedConversation(null)}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-xl font-semibold mb-2">Select a conversation</h2>
              <p className="text-muted-foreground mb-4">
                Choose a conversation from the sidebar to start messaging
              </p>
              <Button onClick={() => setShowNewConversation(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Start New Conversation
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* New Conversation Dialog */}
      <NewConversationDialog
        open={showNewConversation}
        onOpenChange={setShowNewConversation}
        onCreateConversation={(conversation) => {
          setConversations(prev => [conversation, ...prev])
          setSelectedConversation(conversation)
        }}
      />
    </div>
  )
}
