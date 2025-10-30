import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Course, Assignment, Submission, Announcement } from '../components/lib/types'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Book, FileText, Users, Megaphone, Plus, FolderOpen, Sparkle } from '@phosphor-icons/react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import CreateCourseDialog from '../components/CreateCourseDialog'
import CreateAssignmentDialog from '../components/CreateAssignmentDialog'
import CreateAnnouncementDialog from '../components/CreateAnnouncementDialog'
import GradeSubmissionDialog from '../components/GradeSubmissionDialog'
import ContentLibrary from '../components/ContentLibrary'
import AIIntegration from '../components/AIIntegration'
import { format } from 'date-fns'
import ChatButton from '../components/ChatButton'
import { ChatContext } from '@/lib/ai-types'

export default function TeacherDashboard() {
  const [courses] = useKV<Course[]>('courses', [])
  const [assignments] = useKV<Assignment[]>('assignments', [])
  const [submissions] = useKV<Submission[]>('submissions', [])
  const [showCourseDialog, setShowCourseDialog] = useState(false)
  const [showAssignmentDialog, setShowAssignmentDialog] = useState(false)
  const [showAnnouncementDialog, setShowAnnouncementDialog] = useState(false)
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null)

  const myCourses = (courses || []).filter(c => c.teacherId === 'teacher-1')
  const myAssignments = (assignments || []).filter(a => 
    myCourses.some(c => c.id === a.courseId)
  )
  const pendingSubmissions = (submissions || []).filter(s => 
    myAssignments.some(a => a.id === s.assignmentId) && s.grade === undefined
  )

  const chatContext: ChatContext = {
    userRole: 'teacher',
    userId: 'teacher-1',
    userName: 'Demo Teacher',
    currentCourses: myCourses.map(c => c.id),
    currentAssignments: myAssignments.map(a => a.id)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Teacher Dashboard</h2>
          <p className="text-muted-foreground">
            Manage your courses and grade student work
          </p>
        </div>
        <div className="flex gap-2">
          <ChatButton agentType="teaching-assistant" context={chatContext} />
          <Button onClick={() => setShowAnnouncementDialog(true)}>
            <Megaphone className="mr-2 h-4 w-4" />
            New Announcement
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Courses</CardTitle>
            <Book className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{myCourses.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Assignments</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{myAssignments.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Grades</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingSubmissions.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Submissions</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(submissions || []).filter(s => 
                myAssignments.some(a => a.id === s.assignmentId)
              ).length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="courses" className="space-y-4">
        <TabsList>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
          <TabsTrigger value="submissions">Submissions</TabsTrigger>
          <TabsTrigger value="content">
            <FolderOpen className="mr-2 h-4 w-4" />
            Content Library
          </TabsTrigger>
          <TabsTrigger value="ai">
            <Sparkle className="mr-2 h-4 w-4" />
            AI Tools
          </TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold">My Courses</h3>
            <Button onClick={() => setShowCourseDialog(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Course
            </Button>
          </div>

          {myCourses.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <Book className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-4">
                  You haven't created any courses yet
                </p>
                <Button onClick={() => setShowCourseDialog(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Your First Course
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {myCourses.map((course) => {
                const courseAssignments = myAssignments.filter(a => a.courseId === course.id)
                return (
                  <Card key={course.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1 flex-1">
                          <CardTitle className="text-lg">{course.name}</CardTitle>
                          <p className="text-sm text-muted-foreground">
                            {course.subject} • Grade {course.gradeLevel}
                          </p>
                        </div>
                        <Badge variant="secondary">{courseAssignments.length} assignments</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {course.description}
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="assignments" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold">Assignments</h3>
            <Button 
              onClick={() => setShowAssignmentDialog(true)}
              disabled={myCourses.length === 0}
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Assignment
            </Button>
          </div>

          {myAssignments.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-4">
                  {myCourses.length === 0 
                    ? 'Create a course first to add assignments'
                    : 'You haven\'t created any assignments yet'}
                </p>
                <Button 
                  onClick={() => setShowAssignmentDialog(true)}
                  disabled={myCourses.length === 0}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Create Your First Assignment
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {myAssignments.map((assignment) => {
                const assignmentSubmissions = (submissions || []).filter(
                  s => s.assignmentId === assignment.id
                )
                const gradedCount = assignmentSubmissions.filter(s => s.grade !== undefined).length

                return (
                  <Card key={assignment.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold">{assignment.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {assignment.courseName}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Due: {format(assignment.dueDate, 'MMM d, yyyy')} • {assignment.points} points
                          </p>
                        </div>
                        <div className="flex flex-col gap-2 items-end">
                          <Badge variant="outline">
                            {assignmentSubmissions.length} submissions
                          </Badge>
                          <Badge variant="secondary">
                            {gradedCount} graded
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="submissions" className="space-y-4">
          <h3 className="text-xl font-semibold">Student Submissions</h3>

          {pendingSubmissions.length === 0 && (submissions || []).length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  No submissions yet
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {pendingSubmissions.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold mb-3 text-accent">
                    Pending Grades ({pendingSubmissions.length})
                  </h4>
                  <div className="space-y-3">
                    {pendingSubmissions.map((submission) => {
                      const assignment = myAssignments.find(a => a.id === submission.assignmentId)
                      if (!assignment) return null

                      return (
                        <Card key={submission.id}>
                          <CardContent className="pt-6">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-semibold">{assignment.title}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {submission.studentName} • Submitted {format(submission.submittedAt, 'MMM d, yyyy')}
                                </p>
                                <p className="text-sm mt-2 line-clamp-2">
                                  {submission.content}
                                </p>
                              </div>
                              <Button 
                                size="sm"
                                onClick={() => setSelectedSubmission(submission)}
                              >
                                Grade
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>
              )}

              {(submissions || []).filter(s => 
                myAssignments.some(a => a.id === s.assignmentId) && s.grade !== undefined
              ).length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold mb-3 text-secondary">Graded</h4>
                  <div className="space-y-3">
                    {(submissions || [])
                      .filter(s => myAssignments.some(a => a.id === s.assignmentId) && s.grade !== undefined)
                      .slice(0, 5)
                      .map((submission) => {
                        const assignment = myAssignments.find(a => a.id === submission.assignmentId)
                        if (!assignment) return null

                        return (
                          <Card key={submission.id}>
                            <CardContent className="pt-6">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <h4 className="font-semibold">{assignment.title}</h4>
                                  <p className="text-sm text-muted-foreground">
                                    {submission.studentName}
                                  </p>
                                </div>
                                <Badge variant="secondary" className="text-base">
                                  {submission.grade}%
                                </Badge>
                              </div>
                            </CardContent>
                          </Card>
                        )
                      })}
                  </div>
                </div>
              )}
            </div>
          )}
        </TabsContent>

        <TabsContent value="content">
          <ContentLibrary />
        </TabsContent>

        <TabsContent value="ai">
          <AIIntegration />
        </TabsContent>
      </Tabs>

      {showCourseDialog && (
        <CreateCourseDialog onClose={() => setShowCourseDialog(false)} />
      )}

      {showAssignmentDialog && (
        <CreateAssignmentDialog 
          courses={myCourses}
          onClose={() => setShowAssignmentDialog(false)} 
        />
      )}

      {showAnnouncementDialog && (
        <CreateAnnouncementDialog 
          courses={myCourses}
          onClose={() => setShowAnnouncementDialog(false)} 
        />
      )}

      {selectedSubmission && (
        <GradeSubmissionDialog
          submission={selectedSubmission}
          assignment={myAssignments.find(a => a.id === selectedSubmission.assignmentId)!}
          onClose={() => setSelectedSubmission(null)}
        />
      )}
    </div>
  )
}
