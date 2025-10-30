# 🤖 AI Agent Documentation - BrainSAIT Edustation

## Overview

BrainSAIT Edustation implements a modular AI agent architecture called **Linc** (Learning Intelligence Network Core). Each agent is specialized for specific educational tasks and can be integrated with multiple AI backends (OpenAI, Anthropic Claude, local Ollama models).

---

## Agent Architecture

### Core Principles

1. **Modularity**: Each agent has a single, well-defined responsibility
2. **Interoperability**: Agents can communicate and orchestrate workflows
3. **Extensibility**: New agents can be added without modifying existing ones
4. **Multi-Backend Support**: Works with OpenAI, Anthropic, Ollama, or custom models

### System Diagram

```
┌─────────────────────────────────────────────────────┐
│                   MasterLinc                        │
│         (Central Orchestrator & Router)             │
└────────┬────────────────────────────────────────────┘
         │
         ├───────┬───────┬──────────┬───────────┐
         │       │       │          │           │
    ┌────▼───┐ ┌▼──────┐ ┌▼────────┐ ┌▼────────┐ ┌▼────────┐
    │Teacher │ │Student│ │  Doc    │ │  Data   │ │Content  │
    │  Linc  │ │ Linc  │ │  Linc   │ │  Linc   │ │  Gen    │
    └────────┘ └───────┘ └─────────┘ └─────────┘ └─────────┘
         │         │          │           │            │
         └─────────┴──────────┴───────────┴────────────┘
                            │
                   ┌────────▼────────┐
                   │   AI Backends   │
                   │ OpenAI/Claude/  │
                   │    Ollama       │
                   └─────────────────┘
```

---

## Agent Specifications

### 1. MasterLinc (Central Orchestrator)

**Purpose**: Routes requests to appropriate specialized agents and manages multi-agent workflows

**Capabilities**:
- Intent classification from user queries
- Agent orchestration and workflow management
- Context management across agent interactions
- Response aggregation and formatting

**API Endpoints**:
- `POST /api/agents/master/route` - Route query to appropriate agent
- `POST /api/agents/master/orchestrate` - Execute multi-agent workflow
- `GET /api/agents/master/status` - Get system status

**Example Use Cases**:
- User asks complex question requiring multiple agents
- Coordinating document summarization + translation workflow
- Managing context across multi-turn conversations

**Configuration**:
```typescript
interface MasterLincConfig {
  defaultModel: 'gpt-4' | 'claude-3' | 'ollama'
  maxTokens: number
  temperature: number
  enableWorkflowOrchestration: boolean
}
```

---

### 2. TeacherLinc (Educational Tutor)

**Purpose**: Provides intelligent tutoring, Q&A, and educational support

**Capabilities**:
- Contextual Q&A from course materials
- Concept explanation with examples
- Homework help and guidance (without direct answers)
- Quiz generation and evaluation
- Bilingual support (Arabic/English)

**API Endpoints**:
- `POST /api/agents/teacher/ask` - Ask educational question
- `POST /api/agents/teacher/explain` - Explain a concept
- `POST /api/agents/teacher/quiz` - Generate quiz questions
- `POST /api/agents/teacher/evaluate` - Evaluate student answers

**Example Use Cases**:
- Student asks "Explain photosynthesis in simple terms"
- Generate practice questions for algebra
- Provide step-by-step guidance on a math problem

**Knowledge Base**:
- Course syllabi and textbooks
- PRD and README documents
- Uploaded course materials
- Previous Q&A history for context

**Configuration**:
```typescript
interface TeacherLincConfig {
  model: 'gpt-4' | 'claude-3-opus' | 'ollama:llama3'
  language: 'en' | 'ar' | 'both'
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  includeExamples: boolean
  maxResponseLength: number
}
```

---

### 3. StudentLinc (Learning Path Manager)

**Purpose**: Creates personalized learning experiences and tracks student progress

**Capabilities**:
- Personalized learning path generation
- Study schedule optimization
- Progress tracking and analytics
- Adaptive difficulty adjustment
- Learning style detection and adaptation

**API Endpoints**:
- `POST /api/agents/student/path` - Generate learning path
- `GET /api/agents/student/progress/:userId` - Get progress analytics
- `POST /api/agents/student/recommend` - Get next recommended topic
- `POST /api/agents/student/schedule` - Optimize study schedule

**Example Use Cases**:
- Create 3-month study plan for student struggling with calculus
- Recommend next topics based on completed coursework
- Adjust difficulty based on quiz performance

**Data Sources**:
- Student assignment scores
- Time spent on materials
- Quiz performance history
- Learning preferences survey

**Configuration**:
```typescript
interface StudentLincConfig {
  adaptiveMode: boolean
  goalOriented: boolean
  considerTimeConstraints: boolean
  learningStyleDetection: boolean
}
```

---

### 4. DocLinc (Document Processor)

**Purpose**: Processes, summarizes, and extracts information from documents

**Capabilities**:
- PDF/DOCX/TXT summarization
- Key concept extraction
- Multi-language document translation
- Citation and reference extraction
- Content indexing for RAG (Retrieval Augmented Generation)

**API Endpoints**:
- `POST /api/agents/doc/upload` - Upload and process document
- `POST /api/agents/doc/summarize` - Summarize document
- `POST /api/agents/doc/translate` - Translate document
- `POST /api/agents/doc/extract` - Extract key concepts
- `GET /api/agents/doc/search` - Search indexed documents

**Example Use Cases**:
- Upload 100-page textbook chapter, get 2-page summary
- Translate research paper from English to Arabic
- Extract all mathematical formulas from a PDF
- Index course materials for semantic search

**Supported Formats**:
- PDF (with OCR support)
- DOCX, DOC
- TXT, MD
- Video transcripts (SRT, VTT)

**Configuration**:
```typescript
interface DocLincConfig {
  model: 'gpt-4-turbo' | 'claude-3-opus'
  summaryLength: 'brief' | 'medium' | 'detailed'
  preserveFormatting: boolean
  enableOCR: boolean
  translationQuality: 'fast' | 'accurate'
}
```

---

### 5. DataLinc (Analytics Engine)

**Purpose**: Provides insights, analytics, and data-driven recommendations

**Capabilities**:
- Platform usage analytics
- Student performance trends
- Course effectiveness metrics
- Predictive analytics (at-risk student detection)
- Automated reporting

**API Endpoints**:
- `GET /api/agents/data/analytics/platform` - Platform-wide statistics
- `GET /api/agents/data/analytics/student/:id` - Student analytics
- `GET /api/agents/data/analytics/course/:id` - Course analytics
- `POST /api/agents/data/predict/risk` - Predict at-risk students
- `POST /api/agents/data/report/generate` - Generate custom report

**Example Use Cases**:
- Identify students at risk of failing
- Compare course completion rates
- Generate monthly performance reports
- Predict optimal assignment due dates

**Data Sources**:
- User activity logs
- Assignment submissions and grades
- Course engagement metrics
- Platform interaction data

**Configuration**:
```typescript
interface DataLincConfig {
  enablePredictiveAnalytics: boolean
  reportingFrequency: 'daily' | 'weekly' | 'monthly'
  anomalyDetection: boolean
  privacyMode: 'strict' | 'standard'
}
```

---

### 6. ContentGen (Content Generator)

**Purpose**: Generates educational content automatically

**Capabilities**:
- Lesson plan generation
- Quiz and exam creation
- Assignment templates
- Discussion prompts
- Rubric creation

**API Endpoints**:
- `POST /api/agents/content/lesson` - Generate lesson plan
- `POST /api/agents/content/quiz` - Generate quiz
- `POST /api/agents/content/assignment` - Generate assignment
- `POST /api/agents/content/rubric` - Generate grading rubric

**Example Use Cases**:
- Generate week-long lesson plan on "World War II"
- Create 20-question multiple choice quiz on algebra
- Generate project rubric with clear criteria
- Create discussion prompts for literature class

**Configuration**:
```typescript
interface ContentGenConfig {
  model: 'gpt-4' | 'claude-3'
  targetGrade: string // e.g., "9-12"
  subject: string
  language: 'en' | 'ar'
  difficultyLevel: number // 1-10
}
```

---

## Integration Guide

### Setup

1. **Install Dependencies**:
```bash
npm install openai anthropic ollama
```

2. **Configure Environment Variables**:
```bash
# .env
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
OLLAMA_HOST=http://localhost:11434

# Default AI backend
DEFAULT_AI_BACKEND=openai
DEFAULT_MODEL=gpt-4-turbo
```

3. **Initialize Agents**:
```typescript
import { MasterLinc, TeacherLinc, StudentLinc } from '@/agents'

const master = new MasterLinc({
  defaultModel: 'gpt-4',
  enableWorkflowOrchestration: true
})

const teacher = new TeacherLinc({
  model: 'gpt-4',
  language: 'both',
  includeExamples: true
})
```

### Basic Usage

```typescript
// Route a question to appropriate agent
const response = await master.route({
  query: "Explain the Pythagorean theorem",
  userId: "user123",
  context: { currentCourse: "Geometry 101" }
})

// Direct agent invocation
const explanation = await teacher.explain({
  concept: "Pythagorean theorem",
  language: "en",
  difficulty: "beginner"
})

// Generate learning path
const learningPath = await studentLinc.generatePath({
  userId: "user123",
  goal: "Master calculus",
  timeframe: "3 months",
  currentLevel: "algebra proficient"
})
```

### Multi-Agent Workflow

```typescript
// Complex workflow: Upload PDF → Summarize → Translate → Create Quiz
const workflow = await master.orchestrate({
  steps: [
    { agent: 'docLinc', action: 'upload', params: { file: pdfFile } },
    { agent: 'docLinc', action: 'summarize', params: { length: 'medium' } },
    { agent: 'docLinc', action: 'translate', params: { to: 'ar' } },
    { agent: 'contentGen', action: 'quiz', params: { questions: 10 } }
  ]
})
```

---

## Security & Privacy

### Data Handling
- **PII Protection**: All personally identifiable information is masked before sending to AI
- **Data Retention**: AI prompts and responses stored for 30 days max
- **Encryption**: All API calls use TLS 1.3
- **Compliance**: PDPL, GDPR, FERPA compliant

### Rate Limiting
- 100 requests/minute per user
- 1000 requests/minute platform-wide
- Adaptive throttling during high load

### Content Moderation
- Automatic profanity filtering
- Harmful content detection
- Academic integrity checks

---

## Monitoring & Observability

### Metrics
- Agent response times
- Success/failure rates
- Token usage per agent
- Cost per request
- User satisfaction scores

### Logging
```typescript
{
  timestamp: "2024-10-30T00:47:00Z",
  agent: "TeacherLinc",
  action: "explain",
  userId: "user123",
  latency: 1200,
  tokensUsed: 450,
  cost: 0.006,
  success: true
}
```

---

## Future Enhancements

### Planned Features
- **Voice Integration**: Speech-to-text for audio queries
- **Image Understanding**: Analyze diagrams and visual content
- **Collaborative Agents**: Multi-agent debates for complex topics
- **Custom Agent Builder**: Allow teachers to create specialized agents
- **Fine-tuning**: Domain-specific model fine-tuning on school data

### Research Areas
- Federated learning for privacy-preserving model updates
- Multi-modal learning (text + image + audio)
- Explainable AI for educational transparency

---

## API Reference

Full API documentation available at:
- **Development**: `http://localhost:5173/api/docs`
- **Production**: `https://edustation.brainsait.com/api/docs`

---

## Support

For agent-related issues or questions:
- **Email**: ai-support@brainsait.com
- **Discord**: [BrainSAIT Community](https://discord.gg/brainsait)
- **GitHub Issues**: [edustation/issues](https://github.com/Fadil369/edustation/issues)

---

**Last Updated**: October 2024  
**Version**: 1.0.0  
**Maintained by**: BrainSAIT AI Team
