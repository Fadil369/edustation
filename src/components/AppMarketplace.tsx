import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Input } from './ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { 
  MagnifyingGlass,
  Download,
  Star,
  Plus,
  CheckCircle,
  Storefront,
  Gift
} from '@phosphor-icons/react'

export interface MarketplaceApp {
  id: string
  name: string
  developer: string
  description: string
  longDescription: string
  category: 'ai' | 'integration' | 'analytics' | 'content' | 'communication' | 'utility'
  icon: string
  rating: number
  reviews: number
  downloads: number
  price: number
  installed: boolean
  featured?: boolean
  screenshots?: string[]
  version: string
  lastUpdated: number
}

export default function AppMarketplace() {
  const [apps, setApps] = useKV<MarketplaceApp[]>('marketplaceApps', [
    {
      id: 'plagiarism-checker',
      name: 'Plagiarism Checker Pro',
      developer: 'EduTools Inc.',
      description: 'Advanced plagiarism detection with AI-powered analysis',
      longDescription: 'Comprehensive plagiarism detection that scans against billions of web pages and academic papers. Provides detailed similarity reports and citation suggestions.',
      category: 'ai',
      icon: '📝',
      rating: 4.8,
      reviews: 342,
      downloads: 5420,
      price: 0,
      installed: false,
      featured: true,
      version: '2.1.0',
      lastUpdated: Date.now() - 7 * 24 * 60 * 60 * 1000
    },
    {
      id: 'virtual-classroom',
      name: 'Virtual Classroom',
      developer: 'VideoEd Solutions',
      description: 'Integrated video conferencing for live classes',
      longDescription: 'Host live virtual classes with features like screen sharing, breakout rooms, recording, and whiteboard collaboration.',
      category: 'communication',
      icon: '🎥',
      rating: 4.6,
      reviews: 567,
      downloads: 8934,
      price: 19.99,
      installed: true,
      featured: true,
      version: '3.5.2',
      lastUpdated: Date.now() - 2 * 24 * 60 * 60 * 1000
    },
    {
      id: 'gradebook-plus',
      name: 'Gradebook Plus',
      developer: 'GradeMetrics',
      description: 'Advanced gradebook with custom rubrics and curves',
      longDescription: 'Powerful gradebook extension with custom grading scales, weighted categories, grade curves, and detailed performance analytics.',
      category: 'analytics',
      icon: '📊',
      rating: 4.9,
      reviews: 234,
      downloads: 3456,
      price: 0,
      installed: false,
      version: '1.8.0',
      lastUpdated: Date.now() - 5 * 24 * 60 * 60 * 1000
    },
    {
      id: 'study-timer',
      name: 'Study Timer & Focus',
      developer: 'ProductivityApps',
      description: 'Pomodoro timer and focus tracking for students',
      longDescription: 'Help students stay focused with Pomodoro timers, break reminders, and study session tracking with detailed analytics.',
      category: 'utility',
      icon: '⏱️',
      rating: 4.3,
      reviews: 128,
      downloads: 2345,
      price: 0,
      installed: false,
      version: '1.2.0',
      lastUpdated: Date.now() - 14 * 24 * 60 * 60 * 1000
    },
    {
      id: 'math-solver',
      name: 'AI Math Solver',
      developer: 'MathTech AI',
      description: 'Step-by-step math problem solver with explanations',
      longDescription: 'AI-powered math solver that provides detailed step-by-step solutions with explanations for algebra, calculus, and more.',
      category: 'ai',
      icon: '∑',
      rating: 4.7,
      reviews: 892,
      downloads: 12453,
      price: 9.99,
      installed: false,
      featured: true,
      version: '4.0.1',
      lastUpdated: Date.now() - 1 * 24 * 60 * 60 * 1000
    },
    {
      id: 'attendance-tracker',
      name: 'Smart Attendance',
      developer: 'AttendEase',
      description: 'Automated attendance tracking with QR codes',
      longDescription: 'Streamline attendance tracking with QR codes, geolocation verification, and automatic reports with analytics.',
      category: 'utility',
      icon: '✓',
      rating: 4.5,
      reviews: 445,
      downloads: 6789,
      price: 4.99,
      installed: false,
      version: '2.3.0',
      lastUpdated: Date.now() - 10 * 24 * 60 * 60 * 1000
    },
    {
      id: 'interactive-quiz',
      name: 'Interactive Quiz Builder',
      developer: 'QuizMaster',
      description: 'Create engaging quizzes with gamification',
      longDescription: 'Build interactive quizzes with multiple question types, instant feedback, leaderboards, and detailed performance analytics.',
      category: 'content',
      icon: '🎯',
      rating: 4.8,
      reviews: 678,
      downloads: 9876,
      price: 0,
      installed: true,
      version: '3.1.0',
      lastUpdated: Date.now() - 3 * 24 * 60 * 60 * 1000
    },
    {
      id: 'language-translator',
      name: 'Real-time Translator',
      developer: 'LinguaTech',
      description: 'Translate content into 100+ languages',
      longDescription: 'Instantly translate course materials, assignments, and communications into over 100 languages with AI-powered accuracy.',
      category: 'integration',
      icon: '🌐',
      rating: 4.4,
      reviews: 234,
      downloads: 4567,
      price: 14.99,
      installed: false,
      version: '1.5.0',
      lastUpdated: Date.now() - 6 * 24 * 60 * 60 * 1000
    }
  ])

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedApp, setSelectedApp] = useState<MarketplaceApp | null>(null)

  const filteredApps = (apps || []).filter(app => {
    const matchesSearch = searchQuery === '' || 
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.developer.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesCategory = selectedCategory === 'all' || app.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const featuredApps = (apps || []).filter(app => app.featured)
  const installedApps = (apps || []).filter(app => app.installed)

  const getCategoryBadge = (category: string) => {
    const colors = {
      ai: 'bg-purple-100 text-purple-800',
      integration: 'bg-blue-100 text-blue-800',
      analytics: 'bg-green-100 text-green-800',
      content: 'bg-orange-100 text-orange-800',
      communication: 'bg-pink-100 text-pink-800',
      utility: 'bg-gray-100 text-gray-800'
    }
    return (
      <Badge className={colors[category as keyof typeof colors]}>
        {category.toUpperCase()}
      </Badge>
    )
  }

  const toggleInstall = (appId: string) => {
    setApps((prev) => 
      (prev || []).map(app => 
        app.id === appId 
          ? { ...app, installed: !app.installed }
          : app
      )
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">App Marketplace</h2>
          <p className="text-muted-foreground">
            Extend EduStation with powerful apps and integrations
          </p>
        </div>
        <Button variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          Submit App
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <MagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search apps..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Apps</CardTitle>
            <Storefront className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(apps || []).length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Installed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{installedApps.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Featured</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{featuredApps.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Free Apps</CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(apps || []).filter(app => app.price === 0).length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" onValueChange={setSelectedCategory}>
        <TabsList>
          <TabsTrigger value="all">All Apps</TabsTrigger>
          <TabsTrigger value="ai">AI</TabsTrigger>
          <TabsTrigger value="integration">Integration</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
          <TabsTrigger value="utility">Utility</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-6">
          {selectedCategory === 'all' && featuredApps.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Featured Apps</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {featuredApps.map((app) => (
                  <Card 
                    key={app.id} 
                    className="hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setSelectedApp(app)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-4xl">{app.icon}</div>
                          <div>
                            <CardTitle className="text-base">{app.name}</CardTitle>
                            <p className="text-xs text-muted-foreground">{app.developer}</p>
                          </div>
                        </div>
                        {getCategoryBadge(app.category)}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {app.description}
                      </p>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                          <span className="text-sm font-medium">{app.rating}</span>
                          <span className="text-xs text-muted-foreground">({app.reviews})</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Download className="h-3 w-3" />
                          {app.downloads.toLocaleString()}
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold">
                          {app.price === 0 ? 'Free' : `$${app.price}`}
                        </span>
                        <Button 
                          size="sm"
                          variant={app.installed ? "outline" : "default"}
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleInstall(app.id)
                          }}
                        >
                          {app.installed ? (
                            <>
                              <CheckCircle className="mr-1 h-3 w-3" />
                              Installed
                            </>
                          ) : (
                            'Install'
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredApps.map((app) => (
              <Card 
                key={app.id} 
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedApp(app)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-4xl">{app.icon}</div>
                      <div>
                        <CardTitle className="text-base">{app.name}</CardTitle>
                        <p className="text-xs text-muted-foreground">{app.developer}</p>
                      </div>
                    </div>
                    {getCategoryBadge(app.category)}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {app.description}
                  </p>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium">{app.rating}</span>
                      <span className="text-xs text-muted-foreground">({app.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Download className="h-3 w-3" />
                      {app.downloads.toLocaleString()}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold">
                      {app.price === 0 ? 'Free' : `$${app.price}`}
                    </span>
                    <Button 
                      size="sm"
                      variant={app.installed ? "outline" : "default"}
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleInstall(app.id)
                      }}
                    >
                      {app.installed ? (
                        <>
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Installed
                        </>
                      ) : (
                        'Install'
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
