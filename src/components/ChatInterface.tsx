import { useState, useEffect, useRef } from 'react'
import { useKV } from '@github/spark/hooks'
import { Message, AgentType, AGENT_CONFIGS, ChatContext } from '@/lib/ai-types'
import { createAIService } from '@/lib/ai-service'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { ScrollArea } from './ui/scroll-area'
import { Badge } from './ui/badge'
import { X, PaperPlaneRight, Sparkle, Robot } from '@phosphor-icons/react'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'
import { v4 as uuidv4 } from 'uuid'

interface ChatInterfaceProps {
  agentType: AgentType
  context: ChatContext
  onClose: () => void
}

export default function ChatInterface({ agentType, context, onClose }: ChatInterfaceProps) {
  const [messages, setMessages] = useKV<Message[]>(`chat-${agentType}`, [])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const agentConfig = AGENT_CONFIGS[agentType]
  const aiService = createAIService(context)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: uuidv4(),
      role: 'user',
      content: input.trim(),
      timestamp: Date.now()
    }

    setMessages([...(messages || []), userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const assistantMessage = await aiService.sendMessage(
        input.trim(),
        agentType,
        messages || []
      )
      setMessages([...(messages || []), userMessage, assistantMessage])
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: Date.now(),
        agentType
      }
      setMessages([...(messages || []), userMessage, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const clearChat = () => {
    setMessages([])
  }

  return (
    <Card className="fixed bottom-4 right-4 w-[400px] h-[600px] shadow-2xl flex flex-col z-50">
      <CardHeader className="pb-3 space-y-1 border-b flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <Robot className="h-5 w-5 text-primary-foreground" weight="duotone" />
            </div>
            <div>
              <CardTitle className="text-lg">{agentConfig.name}</CardTitle>
              <CardDescription className="text-xs">
                {agentConfig.description}
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {messages && messages.length > 0 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={clearChat}
                className="h-8 w-8"
                title="Clear chat"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="flex flex-wrap gap-1 pt-2">
          {agentConfig.capabilities.slice(0, 3).map((capability, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {capability}
            </Badge>
          ))}
        </div>
      </CardHeader>

      <CardContent className="flex-1 p-4 flex flex-col min-h-0">
        <ScrollArea className="flex-1 pr-4 -mr-4" ref={scrollRef}>
          <div className="space-y-4">
            {(!messages || messages.length === 0) && (
              <div className="flex flex-col items-center justify-center h-full py-8 text-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkle className="h-8 w-8 text-primary" weight="duotone" />
                </div>
                <h3 className="font-semibold text-lg mb-2">
                  Hello! I'm your {agentConfig.name}
                </h3>
                <p className="text-sm text-muted-foreground max-w-[280px]">
                  {agentConfig.description}. Ask me anything to get started!
                </p>
              </div>
            )}

            {messages?.map((message) => (
              <div
                key={message.id}
                className={cn(
                  'flex gap-3',
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                {message.role === 'assistant' && (
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Robot className="h-4 w-4 text-primary-foreground" weight="duotone" />
                  </div>
                )}
                <div
                  className={cn(
                    'rounded-lg px-4 py-2 max-w-[280px]',
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  )}
                >
                  <p className="text-sm whitespace-pre-wrap break-words">
                    {message.content}
                  </p>
                  <p
                    className={cn(
                      'text-xs mt-1',
                      message.role === 'user'
                        ? 'text-primary-foreground/70'
                        : 'text-muted-foreground'
                    )}
                  >
                    {format(message.timestamp, 'HH:mm')}
                  </p>
                </div>
                {message.role === 'user' && (
                  <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-semibold text-accent-foreground">
                      {context.userName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <Robot className="h-4 w-4 text-primary-foreground" weight="duotone" />
                </div>
                <div className="rounded-lg px-4 py-2 bg-muted">
                  <div className="flex gap-1">
                    <div className="h-2 w-2 rounded-full bg-primary animate-bounce" />
                    <div className="h-2 w-2 rounded-full bg-primary animate-bounce [animation-delay:0.2s]" />
                    <div className="h-2 w-2 rounded-full bg-primary animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="flex gap-2 pt-4 border-t mt-4 flex-shrink-0">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            disabled={isLoading}
            className="flex-1"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!input.trim() || isLoading}
            size="icon"
            className="flex-shrink-0"
          >
            <PaperPlaneRight className="h-4 w-4" weight="fill" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
