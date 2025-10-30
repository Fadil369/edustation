// Type definitions for BrainSAIT AI Agents

export type AIBackend = 'openai' | 'anthropic' | 'ollama'
export type Language = 'en' | 'ar' | 'both'
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced'

export interface AgentConfig {
  model: string
  maxTokens?: number
  temperature?: number
  apiKey?: string
}

export interface AgentResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  metadata: {
    agent: string
    timestamp: string
    tokensUsed: number
    latencyMs: number
  }
}

export interface QueryContext {
  userId?: string
  sessionId?: string
  currentCourse?: string
  language?: Language
  [key: string]: unknown
}

// MasterLinc Types
export interface MasterLincConfig extends AgentConfig {
  defaultBackend: AIBackend
  enableWorkflowOrchestration: boolean
}

export interface RouteRequest {
  query: string
  context?: QueryContext
}

// TeacherLinc Types
export interface TeacherLincConfig extends AgentConfig {
  language: Language
  includeExamples: boolean
  maxResponseLength: number
}

export interface ExplainRequest {
  concept: string
  language?: Language
  difficulty?: DifficultyLevel
  includeExamples?: boolean
}

export interface QuizGenerationRequest {
  topic: string
  questionCount: number
  difficulty?: DifficultyLevel
  language?: Language
}

// StudentLinc Types
export interface StudentLincConfig extends AgentConfig {
  adaptiveMode: boolean
  goalOriented: boolean
  considerTimeConstraints: boolean
}

export interface LearningPathRequest {
  userId: string
  goal: string
  timeframe: string
  currentLevel: string
  preferences?: Record<string, unknown>
}

export interface ProgressReport {
  userId: string
  completedTopics: string[]
  currentTopic: string
  overallProgress: number
  strengths: string[]
  areasForImprovement: string[]
  estimatedCompletion: string
}

// DocLinc Types
export interface DocLincConfig extends AgentConfig {
  summaryLength: 'brief' | 'medium' | 'detailed'
  preserveFormatting: boolean
  enableOCR: boolean
}

export interface DocumentUpload {
  file: File | Buffer
  fileName: string
  fileType: string
}

export interface SummaryRequest {
  documentId: string
  length?: 'brief' | 'medium' | 'detailed'
  language?: Language
}

export interface TranslationRequest {
  documentId: string
  targetLanguage: Language
  preserveFormatting?: boolean
}

// DataLinc Types
export interface DataLincConfig extends AgentConfig {
  enablePredictiveAnalytics: boolean
  reportingFrequency: 'daily' | 'weekly' | 'monthly'
  anomalyDetection: boolean
}

export interface AnalyticsRequest {
  type: 'platform' | 'student' | 'course'
  id?: string
  timeRange?: {
    start: Date
    end: Date
  }
}

export interface PredictionRequest {
  studentIds: string[]
  factors: string[]
  timeHorizon: string
}

// ContentGen Types
export interface ContentGenConfig extends AgentConfig {
  targetGrade: string
  subject: string
  difficultyLevel: number
}

export interface LessonPlanRequest {
  topic: string
  duration: string
  targetGrade: string
  subject: string
  language?: Language
  learningObjectives?: string[]
}

export interface QuizRequest {
  topic: string
  questionCount: number
  questionTypes?: ('multiple-choice' | 'true-false' | 'short-answer' | 'essay')[]
  difficulty?: DifficultyLevel
  language?: Language
}
