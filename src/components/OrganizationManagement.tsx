import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { 
  Buildings,
  Users,
  GraduationCap,
  Gear,
  Plus,
  CheckCircle
} from '@phosphor-icons/react'

export interface Organization {
  id: string
  name: string
  type: 'school' | 'district' | 'university' | 'corporate'
  domain: string
  logo?: string
  branding: {
    primaryColor: string
    secondaryColor: string
    logoUrl?: string
  }
  subscription: {
    tier: 'free' | 'pro' | 'enterprise'
    seats: number
    usedSeats: number
  }
  settings: {
    allowSelfRegistration: boolean
    requireEmailVerification: boolean
    enableAI: boolean
    enableIntegrations: boolean
  }
  stats: {
    totalUsers: number
    totalCourses: number
    totalStudents: number
    totalTeachers: number
  }
  createdAt: number
}

export default function OrganizationManagement() {
  const [organizations, setOrganizations] = useKV<Organization[]>('organizations', [])
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null)
  const [showCreateDialog, setShowCreateDialog] = useState(false)

  const getOrgTypeIcon = (type: string) => {
    return <Buildings className="h-8 w-8" />
  }

  const getTierBadge = (tier: string) => {
    const colors = {
      free: 'bg-gray-100 text-gray-800',
      pro: 'bg-blue-100 text-blue-800',
      enterprise: 'bg-purple-100 text-purple-800'
    }
    return (
      <Badge className={colors[tier as keyof typeof colors]}>
        {tier.toUpperCase()}
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Multi-Tenancy Management</h2>
          <p className="text-muted-foreground">
            Manage organizations, schools, and institutions
          </p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Organization
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Organizations</CardTitle>
            <Buildings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(organizations || []).length}</div>
            <p className="text-xs text-muted-foreground">
              Active institutions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(organizations || []).reduce((sum, org) => sum + org.stats.totalUsers, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Across all orgs
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(organizations || []).reduce((sum, org) => sum + org.stats.totalStudents, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Active learners
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Seat Usage</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(organizations || []).reduce((sum, org) => sum + org.subscription.usedSeats, 0)} / 
              {(organizations || []).reduce((sum, org) => sum + org.subscription.seats, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Seats used
            </p>
          </CardContent>
        </Card>
      </div>

      {(organizations || []).length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Buildings className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground mb-4">
              No organizations configured yet
            </p>
            <Button onClick={() => setShowCreateDialog(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create First Organization
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(organizations || []).map((org) => (
            <Card 
              key={org.id} 
              className="hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedOrg(org)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {getOrgTypeIcon(org.type)}
                    <div>
                      <CardTitle className="text-lg">{org.name}</CardTitle>
                      <p className="text-sm text-muted-foreground capitalize">
                        {org.type}
                      </p>
                    </div>
                  </div>
                  {getTierBadge(org.subscription.tier)}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Domain:</span>
                    <span className="font-medium">{org.domain}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Users:</span>
                    <span className="font-medium">{org.stats.totalUsers}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Courses:</span>
                    <span className="font-medium">{org.stats.totalCourses}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Seats:</span>
                    <span className="font-medium">
                      {org.subscription.usedSeats} / {org.subscription.seats}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {selectedOrg && (
        <Card>
          <CardHeader>
            <CardTitle>Organization Details: {selectedOrg.name}</CardTitle>
            <CardDescription>
              Manage organization settings and configuration
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="settings">
              <TabsList>
                <TabsTrigger value="settings">Settings</TabsTrigger>
                <TabsTrigger value="branding">Branding</TabsTrigger>
                <TabsTrigger value="subscription">Subscription</TabsTrigger>
              </TabsList>

              <TabsContent value="settings" className="space-y-4 mt-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Allow Self Registration</Label>
                      <p className="text-sm text-muted-foreground">
                        Let users sign up without invitation
                      </p>
                    </div>
                    <Badge variant={selectedOrg.settings.allowSelfRegistration ? "secondary" : "outline"}>
                      {selectedOrg.settings.allowSelfRegistration ? "Enabled" : "Disabled"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Email Verification</Label>
                      <p className="text-sm text-muted-foreground">
                        Require email verification for new users
                      </p>
                    </div>
                    <Badge variant={selectedOrg.settings.requireEmailVerification ? "secondary" : "outline"}>
                      {selectedOrg.settings.requireEmailVerification ? "Required" : "Optional"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>AI Features</Label>
                      <p className="text-sm text-muted-foreground">
                        Enable AI-powered features
                      </p>
                    </div>
                    <Badge variant={selectedOrg.settings.enableAI ? "secondary" : "outline"}>
                      {selectedOrg.settings.enableAI ? "Enabled" : "Disabled"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>External Integrations</Label>
                      <p className="text-sm text-muted-foreground">
                        Allow third-party integrations
                      </p>
                    </div>
                    <Badge variant={selectedOrg.settings.enableIntegrations ? "secondary" : "outline"}>
                      {selectedOrg.settings.enableIntegrations ? "Enabled" : "Disabled"}
                    </Badge>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="branding" className="space-y-4 mt-4">
                <div className="space-y-4">
                  <div>
                    <Label>Primary Color</Label>
                    <div className="flex items-center gap-2 mt-2">
                      <div 
                        className="w-12 h-12 rounded border"
                        style={{ backgroundColor: selectedOrg.branding.primaryColor }}
                      />
                      <Input value={selectedOrg.branding.primaryColor} readOnly />
                    </div>
                  </div>
                  <div>
                    <Label>Secondary Color</Label>
                    <div className="flex items-center gap-2 mt-2">
                      <div 
                        className="w-12 h-12 rounded border"
                        style={{ backgroundColor: selectedOrg.branding.secondaryColor }}
                      />
                      <Input value={selectedOrg.branding.secondaryColor} readOnly />
                    </div>
                  </div>
                  <div>
                    <Label>Logo URL</Label>
                    <Input 
                      value={selectedOrg.branding.logoUrl || 'Not set'} 
                      readOnly 
                      className="mt-2"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="subscription" className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Current Plan</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {getTierBadge(selectedOrg.subscription.tier)}
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Seats</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {selectedOrg.subscription.usedSeats} / {selectedOrg.subscription.seats}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
