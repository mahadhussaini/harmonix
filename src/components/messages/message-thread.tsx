"use client"

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  ArrowLeft,
  Send,
  Image as ImageIcon,
  Music,
  File,
  MoreHorizontal,
  Phone,
  Video
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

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

interface Message {
  id: string
  content: string
  sender: {
    id: string
    name: string
    avatar?: string
  }
  timestamp: string
  type: 'text' | 'image' | 'audio' | 'file'
}

interface MessageThreadProps {
  conversation: Conversation
  onBack: () => void
}

export function MessageThread({ conversation, onBack }: MessageThreadProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Mock messages - in real implementation, fetch from API
  useEffect(() => {
    const mockMessages: Message[] = [
      {
        id: '1',
        content: 'Hey! I loved your latest track. The production is amazing!',
        sender: {
          id: '2',
          name: 'Sarah Chen',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
        },
        timestamp: '2 hours ago',
        type: 'text'
      },
      {
        id: '2',
        content: 'Thanks! I spent a lot of time on the mixing. Want to collaborate on something?',
        sender: {
          id: '1',
          name: 'You',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
        },
        timestamp: '2 hours ago',
        type: 'text'
      },
      {
        id: '3',
        content: 'Absolutely! I have this chord progression I\'ve been working on. Let me share it with you.',
        sender: {
          id: '2',
          name: 'Sarah Chen',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
        },
        timestamp: '1 hour ago',
        type: 'text'
      },
      {
        id: '4',
        content: 'That sounds great! I\'m working on an electronic track right now.',
        sender: {
          id: '1',
          name: 'You',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
        },
        timestamp: '1 hour ago',
        type: 'text'
      }
    ]
    setMessages(mockMessages)
  }, [conversation.id])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender: {
        id: '1', // Current user
        name: 'You',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
      },
      timestamp: 'now',
      type: 'text'
    }

    setMessages(prev => [...prev, message])
    setNewMessage('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const getConversationName = () => {
    if (conversation.type === 'DIRECT') {
      return conversation.participants[0]?.name || 'Unknown User'
    }
    return conversation.name || 'Group Chat'
  }

  const getConversationAvatar = () => {
    if (conversation.type === 'DIRECT') {
      return conversation.participants[0]?.avatar
    }
    return undefined
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-card">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>

          <Avatar>
            <AvatarImage src={getConversationAvatar()} alt={getConversationName()} />
            <AvatarFallback>
              {conversation.type === 'DIRECT'
                ? conversation.participants[0]?.name?.[0] || '?'
                : getConversationName()[0]
              }
            </AvatarFallback>
          </Avatar>

          <div>
            <h2 className="font-medium">{getConversationName()}</h2>
            {conversation.type === 'GROUP' && (
              <p className="text-sm text-muted-foreground">
                {conversation.participants.length} members
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon">
            <Phone className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <Video className="w-4 h-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>View Profile</DropdownMenuItem>
              <DropdownMenuItem>Mute Notifications</DropdownMenuItem>
              <DropdownMenuItem>Block User</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender.id === '1' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex space-x-2 max-w-[70%] ${message.sender.id === '1' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <Avatar className="w-8 h-8">
                  <AvatarImage src={message.sender.avatar} alt={message.sender.name} />
                  <AvatarFallback>{message.sender.name[0]}</AvatarFallback>
                </Avatar>

                <div className={`rounded-lg p-3 ${
                  message.sender.id === '1'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                }`}>
                  <p className="text-sm">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">{message.timestamp}</p>
                </div>
              </div>
            </div>
          ))}


          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Message Input */}
      <div className="p-4 border-t bg-card">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <Button variant="ghost" size="icon">
              <ImageIcon className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <Music className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <File className="w-4 h-4" />
            </Button>
          </div>

          <Input
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />

          <Button
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
