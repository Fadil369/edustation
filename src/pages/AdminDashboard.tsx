import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Course, Assignment, Submission } from '../components/lib/types'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import { Book, FileText, Users, ChartBar, Sparkle, Storefront, Handshake, Buildings, GitBranch, FolderOpen } from '@phosphor-icons/react'
import ContentLibrary from '../components/ContentLibrary'
import ExternalIntegrations from '../components/ExternalIntegrations'
import AIIntegration from '../components/AIIntegration'
import OrganizationManagement from '../components/OrganizationManagement'
import PricingTiers from '../components/PricingTiers'
import AppMarketplace from '../components/AppMarketplace'
import PartnerProgram from '../components/PartnerProgram'
import ChatButton from '../components/ChatButton'
import { ChatContext } from '@/lib/ai-types'

export default function AdminDashboard() {
  const [courses] = useKV<Course[]>('courses', [])
  const [assignments] = useKV<Assignment[]>('assignments', [])
  const [submissions] = useKV<Submission[]>('submissions', [])
  const [activeTab, setActiveTab] = useState('overview')

  const totalCourses = (courses || []).length
  const totalAssignments = (assignments || []).length
  const totalSubmissions = (submissions || []).length
  const gradedSubmissions = (submissions || []).filter(s => s.grade !== undefined).length
  
  const averageGrade = gradedSubmissions > 0
    ? ((submissions || [])
        .filter(s => s.grade !== undefined)
        .reduce((sum, s) => sum + (s.grade || 0), 0) / gradedSubmissions
      ).toFixed(1)
    : '0.0'

  const uniqueTeachers = new Set((courses || []).map(c => c.teacherId)).size
  const uniqueStudents = new Set((submissions || []).map(s => s.studentId)).size

  const chatContext: ChatContext = {
    userRole: 'admin',
    userId: 'admin-1',
    userName: 'Demo Admin',
    recentActivity: [
      `${totalCourses} courses`,
      `${totalAssignments} assignments`,
      `${uniqueTeachers} teachers`,
      `${uniqueStudents} students`
    ]
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Admin Dashboard</h2>
          <p className="text-muted-foreground">
            Platform-wide analytics and management
          </p>
        </div>
        <ChatButton agentType="admin-assistant" context={chatContext} />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="ai">AI</TabsTrigger>
          <TabsTrigger value="organizations">Tenancy</TabsTrigger>
          <TabsTrigger value="pricing">Pricing</TabsTrigger>
          <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
          <TabsTrigger value="partners">Partners</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
            <Book className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCourses}</div>
            <p className="text-xs text-muted-foreground">
              {uniqueTeachers} active teachers
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Assignments</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAssignments}</div>
            <p className="text-xs text-muted-foreground">
              {totalSubmissions} submissions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{uniqueStudents}</div>
            <p className="text-xs text-muted-foreground">
              Engaged learners
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Grade</CardTitle>
            <ChartBar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageGrade}%</div>
            <p className="text-xs text-muted-foreground">
              {gradedSubmissions} graded assignments
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Courses</CardTitle>
          </CardHeader>
          <CardContent>
            {totalCourses === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                No courses created yet
              </p>
            ) : (
              <div className="space-y-4">
                {(courses || []).slice(0, 5).map((course) => (
                  <div key={course.id} className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{course.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {course.subject} • {course.teacherName}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Platform Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Pending Grades</span>
                <span className="text-sm font-bold">
                  {totalSubmissions - gradedSubmissions}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Completion Rate</span>
                <span className="text-sm font-bold">
                  {totalAssignments > 0 
                    ? `${((totalSubmissions / (totalAssignments * Math.max(uniqueStudents, 1))) * 100).toFixed(0)}%`
                    : '0%'
                  }
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Teachers</span>
                <span className="text-sm font-bold">{uniqueTeachers}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Students</span>
                <span className="text-sm font-bold">{uniqueStudents}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
        </TabsContent>

        <TabsContent value="content">
          <ContentLibrary />
        </TabsContent>

        <TabsContent value="integrations">
          <ExternalIntegrations />
        </TabsContent>

        <TabsContent value="ai">
          <AIIntegration />
        </TabsContent>

        <TabsContent value="organizations">
          <OrganizationManagement />
        </TabsContent>

        <TabsContent value="pricing">
          <PricingTiers />
        </TabsContent>

        <TabsContent value="marketplace">
          <AppMarketplace />
        </TabsContent>

        <TabsContent value="partners">
          <PartnerProgram />
        </TabsContent>
      </Tabs>
    </div>
  )
}
