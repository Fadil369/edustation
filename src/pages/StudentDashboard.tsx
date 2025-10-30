import { useKV } from '@github/spark/hooks'
import { Course, Assignment, Submission, Announcement } from '../components/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Separator } from '../components/ui/separator'
import { Book, FileText, Calendar, Megaphone, ChartBar } from '@phosphor-icons/react'
import { format, isPast } from 'date-fns'
import { useState } from 'react'
import AssignmentSubmitDialog from '../components/AssignmentSubmitDialog'
import ChatButton from '../components/ChatButton'
import { ChatContext } from '@/lib/ai-types'

export default function StudentDashboard() {
  const [courses] = useKV<Course[]>('courses', [])
  const [assignments] = useKV<Assignment[]>('assignments', [])
  const [submissions] = useKV<Submission[]>('submissions', [])
  const [announcements] = useKV<Announcement[]>('announcements', [])
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null)

  const enrolledCourseIds = (courses || []).slice(0, 3).map(c => c.id)
  const myCourses = (courses || []).filter(c => enrolledCourseIds.includes(c.id))
  const myAssignments = (assignments || []).filter(a => enrolledCourseIds.includes(a.courseId))
  const mySubmissions = (submissions || []).filter(s => s.studentId === 'student-1')
  
  const upcomingAssignments = myAssignments
    .filter(a => !isPast(a.dueDate))
    .sort((a, b) => a.dueDate - b.dueDate)
    .slice(0, 5)

  const recentGrades = mySubmissions
    .filter(s => s.grade !== undefined)
    .sort((a, b) => b.submittedAt - a.submittedAt)
    .slice(0, 5)

  const totalGrades = recentGrades.length
  const averageGPA = totalGrades > 0
    ? (recentGrades.reduce((sum, s) => sum + (s.grade || 0), 0) / totalGrades / 25).toFixed(2)
    : '0.00'

  const getSubmissionStatus = (assignmentId: string) => {
    return mySubmissions.find(s => s.assignmentId === assignmentId)
  }

  const getGradeColor = (grade: number) => {
    if (grade >= 90) return 'text-secondary'
    if (grade >= 80) return 'text-primary'
    if (grade >= 70) return 'text-accent'
    return 'text-destructive'
  }

  const chatContext: ChatContext = {
    userRole: 'student',
    userId: 'student-1',
    userName: 'Demo Student',
    currentCourses: enrolledCourseIds,
    currentAssignments: myAssignments.map(a => a.id)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Student Dashboard</h2>
          <p className="text-muted-foreground">
            Welcome back! Here's your academic overview.
          </p>
        </div>
        <ChatButton agentType="study-assistant" context={chatContext} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
            <Book className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{myCourses.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Assignments</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingAssignments.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current GPA</CardTitle>
            <ChartBar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageGPA}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Book className="h-5 w-5" />
              My Courses
            </CardTitle>
          </CardHeader>
          <CardContent>
            {myCourses.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                No courses enrolled yet
              </p>
            ) : (
              <div className="space-y-4">
                {myCourses.map((course) => (
                  <div key={course.id} className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{course.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {course.subject} • Grade {course.gradeLevel}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {course.teacherName}
                      </p>
                    </div>
                    <Badge variant="secondary">{course.subject}</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Upcoming Assignments
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingAssignments.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                No upcoming assignments
              </p>
            ) : (
              <div className="space-y-4">
                {upcomingAssignments.map((assignment) => {
                  const submission = getSubmissionStatus(assignment.id)
                  const isOverdue = isPast(assignment.dueDate)
                  
                  return (
                    <div key={assignment.id} className="space-y-2">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-semibold">{assignment.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {assignment.courseName}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Due: {format(assignment.dueDate, 'MMM d, yyyy')}
                          </p>
                        </div>
                        <div className="flex flex-col gap-2 items-end">
                          {submission ? (
                            submission.grade !== undefined ? (
                              <Badge variant="secondary">
                                Graded: {submission.grade}%
                              </Badge>
                            ) : (
                              <Badge variant="outline">Submitted</Badge>
                            )
                          ) : isOverdue ? (
                            <Badge variant="destructive">OVERDUE</Badge>
                          ) : (
                            <Badge variant="secondary">{assignment.points} pts</Badge>
                          )}
                        </div>
                      </div>
                      {!submission && (
                        <Button
                          size="sm"
                          onClick={() => setSelectedAssignment(assignment)}
                          className="w-full"
                        >
                          Submit Assignment
                        </Button>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ChartBar className="h-5 w-5" />
              Recent Grades
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentGrades.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                No grades yet
              </p>
            ) : (
              <div className="space-y-3">
                {recentGrades.map((submission) => {
                  const assignment = (assignments || []).find(a => a.id === submission.assignmentId)
                  if (!assignment) return null
                  
                  return (
                    <div key={submission.id} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{assignment.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {assignment.courseName}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-bold ${getGradeColor(submission.grade!)}`}>
                          {submission.grade}%
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {submission.grade! >= 90 ? 'A' : submission.grade! >= 80 ? 'B' : submission.grade! >= 70 ? 'C' : submission.grade! >= 60 ? 'D' : 'F'}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Megaphone className="h-5 w-5" />
              Announcements
            </CardTitle>
          </CardHeader>
          <CardContent>
            {(announcements || []).length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                No announcements
              </p>
            ) : (
              <div className="space-y-4">
                {(announcements || []).slice(0, 3).map((announcement) => (
                  <div key={announcement.id}>
                    <div className="flex items-start justify-between mb-1">
                      <p className="font-semibold">{announcement.title}</p>
                      <Badge variant="outline" className="text-xs">
                        {announcement.authorRole}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">
                      {announcement.message}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {format(announcement.createdAt, 'MMM d, yyyy')} • {announcement.author}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {selectedAssignment && (
        <AssignmentSubmitDialog
          assignment={selectedAssignment}
          onClose={() => setSelectedAssignment(null)}
        />
      )}
    </div>
  )
}
