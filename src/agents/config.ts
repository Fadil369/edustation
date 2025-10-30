// Default configuration for BrainSAIT AI Agents

import type { AIBackend } from './types'

export const DEFAULT_CONFIG = {
  // AI Backend Configuration
  backend: (process.env.DEFAULT_AI_BACKEND as AIBackend) || 'openai',
  
  // API Keys (loaded from environment)
  apiKeys: {
    openai: process.env.OPENAI_API_KEY || '',
    anthropic: process.env.ANTHROPIC_API_KEY || '',
    ollama: process.env.OLLAMA_HOST || 'http://localhost:11434'
  },

  // Model Defaults
  models: {
    openai: {
      default: 'gpt-4-turbo',
      fast: 'gpt-3.5-turbo',
      advanced: 'gpt-4'
    },
    anthropic: {
      default: 'claude-3-opus',
      fast: 'claude-3-haiku',
      advanced: 'claude-3-opus'
    },
    ollama: {
      default: 'llama3',
      fast: 'llama3:8b',
      advanced: 'llama3:70b'
    }
  },

  // Agent-specific defaults
  agents: {
    master: {
      maxTokens: 4000,
      temperature: 0.7,
      enableWorkflowOrchestration: true
    },
    teacher: {
      maxTokens: 2000,
      temperature: 0.8,
      language: 'both' as const,
      includeExamples: true,
      maxResponseLength: 1500
    },
    student: {
      maxTokens: 3000,
      temperature: 0.7,
      adaptiveMode: true,
      goalOriented: true,
      considerTimeConstraints: true
    },
    doc: {
      maxTokens: 4000,
      temperature: 0.3,
      summaryLength: 'medium' as const,
      preserveFormatting: true,
      enableOCR: true
    },
    data: {
      maxTokens: 2000,
      temperature: 0.2,
      enablePredictiveAnalytics: true,
      reportingFrequency: 'weekly' as const,
      anomalyDetection: true
    },
    content: {
      maxTokens: 3000,
      temperature: 0.9,
      targetGrade: '9-12',
      subject: 'general',
      difficultyLevel: 5
    }
  },

  // Rate limiting
  rateLimits: {
    perUser: 100, // requests per minute
    platform: 1000, // requests per minute
    burst: 10 // max burst requests
  },

  // Caching
  cache: {
    enabled: true,
    ttl: 3600, // seconds
    maxSize: 1000 // max cached items
  }
}

export function getAgentConfig(agentName: keyof typeof DEFAULT_CONFIG.agents) {
  return DEFAULT_CONFIG.agents[agentName]
}

export function getModelForBackend(backend: AIBackend, tier: 'default' | 'fast' | 'advanced' = 'default') {
  return DEFAULT_CONFIG.models[backend][tier]
}
