import { useState } from 'react'
import { Button } from './ui/button'
import { Robot } from '@phosphor-icons/react'
import { AgentType, ChatContext } from '@/lib/ai-types'
import ChatInterface from './ChatInterface'
import { cn } from '@/lib/utils'

interface ChatButtonProps {
  agentType: AgentType
  context: ChatContext
  className?: string
}

export default function ChatButton({ agentType, context, className }: ChatButtonProps) {
  const [showChat, setShowChat] = useState(false)

  return (
    <>
      <Button
        onClick={() => setShowChat(true)}
        className={cn('gap-2', className)}
        variant="default"
      >
        <Robot className="h-4 w-4" weight="duotone" />
        AI Assistant
      </Button>

      {showChat && (
        <ChatInterface
          agentType={agentType}
          context={context}
          onClose={() => setShowChat(false)}
        />
      )}
    </>
  )
}
