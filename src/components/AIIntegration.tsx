import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Textarea } from './ui/textarea'
import { Input } from './ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { 
  Brain,
  Sparkle,
  ChatCircle,
  Lightbulb,
  ClipboardText,
  Cpu
} from '@phosphor-icons/react'
import { Assignment, Submission } from '@/lib/types'

interface AIFeature {
  id: string
  name: string
  description: string
  icon: string
  status: 'active' | 'beta' | 'coming-soon'
  usageCount: number
}

export default function AIIntegration() {
  const [aiFeatures] = useKV<AIFeature[]>('aiFeatures', [
    {
      id: 'auto-grading',
      name: 'Auto-Grading Assistant',
      description: 'AI-powered grading suggestions based on rubrics and past patterns',
      icon: 'ClipboardText',
      status: 'active',
      usageCount: 145
    },
    {
      id: 'feedback-generator',
      name: 'Feedback Generator',
      description: 'Generate personalized, constructive feedback for student submissions',
      icon: 'ChatCircle',
      status: 'active',
      usageCount: 289
    },
    {
      id: 'content-recommendations',
      name: 'Content Recommendations',
      description: 'Suggest relevant learning materials based on student performance',
      icon: 'Lightbulb',
      status: 'active',
      usageCount: 412
    },
    {
      id: 'assignment-creator',
      name: 'Assignment Creator',
      description: 'Generate assignment ideas and rubrics based on learning objectives',
      icon: 'Sparkle',
      status: 'beta',
      usageCount: 78
    },
    {
      id: 'student-chatbot',
      name: 'Student Support Chatbot',
      description: '24/7 AI assistant to help students with questions and concepts',
      icon: 'ChatCircle',
      status: 'active',
      usageCount: 1523
    },
    {
      id: 'plagiarism-detector',
      name: 'Plagiarism Detection',
      description: 'Detect potential plagiarism and provide originality scores',
      icon: 'Brain',
      status: 'beta',
      usageCount: 234
    }
  ])

  const [selectedFeature, setSelectedFeature] = useState<string>('feedback-generator')
  const [inputText, setInputText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const getIcon = (iconName: string) => {
    const icons = {
      Brain: <Brain className="h-6 w-6" />,
      Sparkle: <Sparkle className="h-6 w-6" />,
      ChatCircle: <ChatCircle className="h-6 w-6" />,
      Lightbulb: <Lightbulb className="h-6 w-6" />,
      ClipboardText: <ClipboardText className="h-6 w-6" />,
      Cpu: <Cpu className="h-6 w-6" />
    }
    return icons[iconName as keyof typeof icons] || <Brain className="h-6 w-6" />
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      active: <Badge variant="secondary">Active</Badge>,
      beta: <Badge variant="outline">Beta</Badge>,
      'coming-soon': <Badge variant="outline">Coming Soon</Badge>
    }
    return variants[status as keyof typeof variants]
  }

  const generateAIContent = async () => {
    setIsGenerating(true)
    
    // Simulate AI generation - in production, this would call a real AI API
    setTimeout(() => {
      let result = ''
      
      switch (selectedFeature) {
        case 'feedback-generator':
          result = `Based on the submission, here's personalized feedback:

Strengths:
• Clear understanding of core concepts
• Well-structured response with logical flow
• Good use of supporting examples

Areas for Improvement:
• Consider expanding on the conclusion
• Add more detailed analysis in the middle section
• Review grammar and sentence structure

Overall Assessment: The work demonstrates solid comprehension of the material. With minor refinements in structure and depth, this could be excellent work. Keep up the good effort!

Recommended Grade: 85/100`
          break
        
        case 'auto-grading':
          result = `AI Grading Analysis:

Content Understanding: 22/25 points
- Demonstrates clear grasp of main concepts
- Some minor gaps in advanced topics

Quality of Work: 18/20 points
- Well-organized and presented
- Could benefit from more detailed examples

Effort & Completion: 19/20 points
- All requirements met
- Shows dedication to the work

Suggested Grade: 85/100
Confidence Score: 87%

Note: This is a suggestion. Please review and adjust as needed.`
          break
        
        case 'content-recommendations':
          result = `Recommended Learning Resources:

Based on current performance patterns:

1. Khan Academy - Advanced Algebra
   Perfect for reinforcing fundamental concepts
   
2. MIT OpenCourseWare - Introduction to Algorithms
   Helps with problem-solving strategies
   
3. Crash Course - Study Skills
   Useful for improving organization and retention
   
4. Practice Problem Sets
   Custom exercises targeting identified weak areas

These resources align with the student's learning style and current skill level.`
          break
        
        case 'assignment-creator':
          result = `Assignment Suggestion:

Title: "Real-World Applications of [Topic]"

Learning Objectives:
• Apply theoretical concepts to practical scenarios
• Develop critical thinking and problem-solving skills
• Demonstrate understanding through examples

Description:
Students will research and present a real-world case study that demonstrates the principles covered in class. They should explain how the concepts apply and what insights can be gained.

Rubric:
• Research & Content (40 points)
• Analysis & Application (30 points)
• Presentation & Clarity (20 points)
• Originality & Creativity (10 points)

Due Date: 2 weeks from assignment date
Total Points: 100`
          break
        
        default:
          result = 'AI feature output will appear here...'
      }
      
      setOutputText(result)
      setIsGenerating(false)
    }, 2000)
  }

  const totalUsage = (aiFeatures || []).reduce((sum, feature) => sum + feature.usageCount, 0)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">AI Integration</h2>
        <p className="text-muted-foreground">
          Harness the power of artificial intelligence to enhance learning
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI Usage Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{totalUsage}</div>
              <div className="text-sm text-muted-foreground">Total Uses</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">
                {(aiFeatures || []).filter(f => f.status === 'active').length}
              </div>
              <div className="text-sm text-muted-foreground">Active Features</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">98%</div>
              <div className="text-sm text-muted-foreground">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">2.3s</div>
              <div className="text-sm text-muted-foreground">Avg Response</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {(aiFeatures || []).map((feature) => (
          <Card 
            key={feature.id} 
            className={`hover:shadow-md transition-shadow cursor-pointer ${
              selectedFeature === feature.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setSelectedFeature(feature.id)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-primary">
                    {getIcon(feature.icon)}
                  </div>
                  <div>
                    <CardTitle className="text-base">{feature.name}</CardTitle>
                  </div>
                </div>
                {getStatusBadge(feature.status)}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                {feature.description}
              </p>
              <div className="text-xs text-muted-foreground">
                Used {feature.usageCount} times
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI Playground</CardTitle>
          <CardDescription>
            Try out AI features with your content
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">
                Input (paste assignment, submission, or learning objectives)
              </label>
              <Textarea
                placeholder="Enter your content here..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={6}
                className="resize-none"
              />
            </div>
            <Button 
              onClick={generateAIContent}
              disabled={!inputText || isGenerating}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <Cpu className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkle className="mr-2 h-4 w-4" />
                  Generate with AI
                </>
              )}
            </Button>
            {outputText && (
              <div>
                <label className="text-sm font-medium mb-2 block">
                  AI Output
                </label>
                <Card className="bg-muted">
                  <CardContent className="pt-6">
                    <pre className="whitespace-pre-wrap text-sm font-mono">
                      {outputText}
                    </pre>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
