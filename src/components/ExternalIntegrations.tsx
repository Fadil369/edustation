import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Switch } from './ui/switch'
import { 
  GraduationCap,
  GitBranch,
  VideoCamera,
  ChatCircle,
  Calendar,
  CheckCircle,
  XCircle
} from '@phosphor-icons/react'

export interface Integration {
  id: string
  name: string
  description: string
  type: 'lms' | 'communication' | 'video' | 'calendar' | 'storage'
  icon: string
  enabled: boolean
  configured: boolean
  features: string[]
}

export default function ExternalIntegrations() {
  const [integrations, setIntegrations] = useKV<Integration[]>('integrations', [
    {
      id: 'google-classroom',
      name: 'Google Classroom',
      description: 'Sync courses, assignments, and grades with Google Classroom',
      type: 'lms',
      icon: 'GraduationCap',
      enabled: false,
      configured: false,
      features: ['Course sync', 'Assignment sync', 'Grade sync', 'Student roster']
    },
    {
      id: 'canvas',
      name: 'Canvas LMS',
      description: 'Import courses and assignments from Canvas',
      type: 'lms',
      icon: 'GraduationCap',
      enabled: false,
      configured: false,
      features: ['Course import', 'Assignment import', 'Gradebook sync']
    },
    {
      id: 'zoom',
      name: 'Zoom',
      description: 'Schedule and host virtual classes',
      type: 'video',
      icon: 'VideoCamera',
      enabled: false,
      configured: false,
      features: ['Virtual classes', 'Recording', 'Breakout rooms', 'Screen sharing']
    },
    {
      id: 'slack',
      name: 'Slack',
      description: 'Send notifications and enable team communication',
      type: 'communication',
      icon: 'ChatCircle',
      enabled: false,
      configured: false,
      features: ['Notifications', 'Channels', 'Direct messages', 'File sharing']
    },
    {
      id: 'google-calendar',
      name: 'Google Calendar',
      description: 'Sync assignment due dates and class schedules',
      type: 'calendar',
      icon: 'Calendar',
      enabled: false,
      configured: false,
      features: ['Due date sync', 'Class schedule', 'Event reminders']
    },
    {
      id: 'github',
      name: 'GitHub',
      description: 'Manage coding assignments and repositories',
      type: 'lms',
      icon: 'GitBranch',
      enabled: false,
      configured: false,
      features: ['Repository creation', 'Assignment submission', 'Code review', 'Auto-grading']
    }
  ])

  const getIcon = (iconName: string) => {
    const icons = {
      GraduationCap: <GraduationCap className="h-8 w-8" />,
      VideoCamera: <VideoCamera className="h-8 w-8" />,
      ChatCircle: <ChatCircle className="h-8 w-8" />,
      Calendar: <Calendar className="h-8 w-8" />,
      GitBranch: <GitBranch className="h-8 w-8" />
    }
    return icons[iconName as keyof typeof icons] || <GraduationCap className="h-8 w-8" />
  }

  const toggleIntegration = (id: string) => {
    setIntegrations((prev) => 
      (prev || []).map(integration => 
        integration.id === id 
          ? { ...integration, enabled: !integration.enabled }
          : integration
      )
    )
  }

  const getTypeColor = (type: string) => {
    const colors = {
      lms: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      communication: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      video: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      calendar: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      storage: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200'
    }
    return colors[type as keyof typeof colors] || colors.lms
  }

  const groupedIntegrations = {
    lms: (integrations || []).filter(i => i.type === 'lms'),
    video: (integrations || []).filter(i => i.type === 'video'),
    communication: (integrations || []).filter(i => i.type === 'communication'),
    calendar: (integrations || []).filter(i => i.type === 'calendar'),
    storage: (integrations || []).filter(i => i.type === 'storage')
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">External Integrations</h2>
        <p className="text-muted-foreground">
          Connect with your favorite tools and platforms
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Integration Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold">
                {(integrations || []).filter(i => i.enabled).length}
              </div>
              <div className="text-sm text-muted-foreground">Active</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">
                {(integrations || []).filter(i => i.configured).length}
              </div>
              <div className="text-sm text-muted-foreground">Configured</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{(integrations || []).length}</div>
              <div className="text-sm text-muted-foreground">Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">
                {(integrations || []).filter(i => !i.enabled).length}
              </div>
              <div className="text-sm text-muted-foreground">Inactive</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {Object.entries(groupedIntegrations).map(([type, items]) => 
          items.length > 0 && (
            <div key={type}>
              <h3 className="text-lg font-semibold mb-3 capitalize">{type} Integrations</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((integration) => (
                  <Card key={integration.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-primary">
                            {getIcon(integration.icon)}
                          </div>
                          <div>
                            <CardTitle className="text-lg">{integration.name}</CardTitle>
                            <CardDescription>{integration.description}</CardDescription>
                          </div>
                        </div>
                        <Switch
                          checked={integration.enabled}
                          onCheckedChange={() => toggleIntegration(integration.id)}
                        />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Badge className={getTypeColor(integration.type)}>
                            {integration.type.toUpperCase()}
                          </Badge>
                          {integration.configured ? (
                            <Badge variant="secondary" className="flex items-center gap-1">
                              <CheckCircle className="h-3 w-3" />
                              Configured
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="flex items-center gap-1">
                              <XCircle className="h-3 w-3" />
                              Not Configured
                            </Badge>
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium mb-2">Features:</p>
                          <div className="flex flex-wrap gap-1">
                            {integration.features.map((feature) => (
                              <Badge key={feature} variant="outline" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <Button 
                          variant={integration.configured ? "outline" : "default"} 
                          className="w-full"
                          size="sm"
                        >
                          {integration.configured ? 'Manage' : 'Configure'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  )
}
