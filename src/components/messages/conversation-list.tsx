"use client"

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import { Users } from 'lucide-react'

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

interface ConversationListProps {
  conversations: Conversation[]
  selectedConversation: Conversation | null
  onSelectConversation: (conversation: Conversation) => void
}

export function ConversationList({
  conversations,
  selectedConversation,
  onSelectConversation
}: ConversationListProps) {
  return (
    <div className="flex-1 overflow-y-auto">
      {conversations.length === 0 ? (
        <div className="p-4 text-center text-muted-foreground">
          <p>No conversations found</p>
        </div>
      ) : (
        conversations.map((conversation) => (
          <div
            key={conversation.id}
            className={cn(
              "p-4 border-b cursor-pointer hover:bg-accent/50 transition-colors",
              selectedConversation?.id === conversation.id && "bg-accent"
            )}
            onClick={() => onSelectConversation(conversation)}
          >
            <div className="flex items-center space-x-3">
              {/* Avatar */}
              <div className="relative">
                {conversation.type === 'DIRECT' ? (
                  <Avatar className="w-12 h-12">
                    <AvatarImage
                      src={conversation.participants[0]?.avatar}
                      alt={conversation.participants[0]?.name}
                    />
                    <AvatarFallback>
                      {conversation.participants[0]?.name?.[0] || '?'}
                    </AvatarFallback>
                  </Avatar>
                ) : (
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-muted-foreground" />
                  </div>
                )}
                {conversation.unreadCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-xs text-primary-foreground font-medium">
                      {conversation.unreadCount > 9 ? '9+' : conversation.unreadCount}
                    </span>
                  </div>
                )}
              </div>

              {/* Conversation Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-medium truncate">
                    {conversation.type === 'DIRECT'
                      ? conversation.participants[0]?.name
                      : conversation.name || 'Group Chat'
                    }
                  </h3>
                  {conversation.lastMessage && (
                    <span className="text-xs text-muted-foreground">
                      {conversation.lastMessage.timestamp}
                    </span>
                  )}
                </div>

                {conversation.type === 'GROUP' && (
                  <div className="flex items-center space-x-1 mb-1">
                    <Users className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {conversation.participants.length} members
                    </span>
                  </div>
                )}

                {conversation.lastMessage ? (
                  <p className="text-sm text-muted-foreground truncate">
                    <span className="font-medium">
                      {conversation.lastMessage.sender}:
                    </span>
                    {' '}
                    {conversation.lastMessage.content}
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    No messages yet
                  </p>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
