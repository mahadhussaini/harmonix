"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { X, Send, Smile } from 'lucide-react'

interface Message {
  id: string
  user: string
  avatar: string
  content: string
  timestamp: string
  type: 'message' | 'system'
}

interface ChatPanelProps {
  onClose: () => void
}

const messages: Message[] = [
  {
    id: '1',
    user: 'System',
    avatar: '',
    content: 'Sarah Chen joined the session',
    timestamp: '10:30 AM',
    type: 'system'
  },
  {
    id: '2',
    user: 'Alex Johnson',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
    content: 'Great work on that melody, Sarah!',
    timestamp: '10:31 AM',
    type: 'message'
  },
  {
    id: '3',
    user: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
    content: 'Thanks! What do you think about adding some reverb?',
    timestamp: '10:32 AM',
    type: 'message'
  },
  {
    id: '4',
    user: 'Mike Davis',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
    content: 'I like it! Let me try a guitar solo over that progression',
    timestamp: '10:33 AM',
    type: 'message'
  }
]

export function ChatPanel({ onClose }: ChatPanelProps) {
  const [newMessage, setNewMessage] = useState('')

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In a real implementation, this would send to the server
      console.log('Sending message:', newMessage)
      setNewMessage('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="h-full flex flex-col bg-card border-l">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="font-medium">Chat</h3>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="flex space-x-3">
              {message.type === 'message' ? (
                <>
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={message.avatar} alt={message.user} />
                    <AvatarFallback>{message.user[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">{message.user}</span>
                      <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                    </div>
                    <p className="text-sm">{message.content}</p>
                  </div>
                </>
              ) : (
                <div className="flex-1 text-center">
                  <p className="text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full inline-block">
                    {message.content}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Message Input */}
      <div className="p-4 border-t">
        <div className="flex space-x-2">
          <Input
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />
          <Button variant="ghost" size="icon">
            <Smile className="w-4 h-4" />
          </Button>
          <Button
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            size="icon"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
