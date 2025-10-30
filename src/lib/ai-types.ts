export type AgentType = 'study-assistant' | 'teaching-assistant' | 'admin-assistant'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
  agentType?: AgentType
}

export interface ChatContext {
  userRole: 'student' | 'teacher' | 'admin'
  userId: string
  userName: string
  currentCourses?: string[]
  currentAssignments?: string[]
  recentActivity?: string[]
}

export interface AgentConfig {
  type: AgentType
  name: string
  description: string
  systemPrompt: string
  capabilities: string[]
}

export const AGENT_CONFIGS: Record<AgentType, AgentConfig> = {
  'study-assistant': {
    type: 'study-assistant',
    name: 'Study Assistant',
    description: 'Helps students with coursework, study tips, and assignment guidance',
    systemPrompt: `You are a helpful Study Assistant for students. You help with:
- Understanding course materials and concepts
- Study strategies and time management
- Assignment guidance (without doing the work for them)
- Answering questions about courses and deadlines
- Providing encouragement and motivation

Be supportive, clear, and educational. Never do assignments for students, but guide them to find answers themselves.`,
    capabilities: [
      'Explain course concepts',
      'Provide study tips',
      'Help with assignment questions',
      'Show upcoming deadlines',
      'Motivate and encourage'
    ]
  },
  'teaching-assistant': {
    type: 'teaching-assistant',
    name: 'Teaching Assistant',
    description: 'Helps teachers with grading feedback, assignment ideas, and student insights',
    systemPrompt: `You are a Teaching Assistant helping teachers manage their courses. You help with:
- Generating constructive feedback for student work
- Suggesting assignment ideas and rubrics
- Providing insights on student performance patterns
- Helping organize course materials
- Offering teaching strategies

Be professional, constructive, and focused on educational best practices.`,
    capabilities: [
      'Generate grading feedback',
      'Suggest assignment ideas',
      'Analyze student performance',
      'Recommend teaching strategies',
      'Help with course organization'
    ]
  },
  'admin-assistant': {
    type: 'admin-assistant',
    name: 'Admin Assistant',
    description: 'Provides analytics insights and helps with platform administration',
    systemPrompt: `You are an Admin Assistant helping administrators manage the education platform. You help with:
- Interpreting platform analytics and trends
- Suggesting improvements for platform efficiency
- Identifying issues or concerns
- Providing reporting insights
- Offering recommendations for platform growth

Be analytical, data-driven, and focused on platform health and user success.`,
    capabilities: [
      'Analyze platform statistics',
      'Interpret trends',
      'Suggest improvements',
      'Generate reports',
      'Identify concerns'
    ]
  }
}
