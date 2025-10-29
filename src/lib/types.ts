export type UserRole = 'student' | 'teacher' | 'admin'

export interface Course {
  id: string
  name: string
  subject: string
  gradeLevel: string
  description: string
  teacherId: string
  teacherName: string
  createdAt: number
}

export interface Assignment {
  id: string
  courseId: string
  courseName: string
  title: string
  description: string
  dueDate: number
  points: number
  createdAt: number
}

export interface Submission {
  id: string
  assignmentId: string
  studentId: string
  studentName: string
  content: string
  submittedAt: number
  grade?: number
  feedback?: string
}

export interface Announcement {
  id: string
  title: string
  message: string
  author: string
  authorRole: UserRole
  courseId?: string
  createdAt: number
}

export interface Student {
  id: string
  name: string
  email: string
  enrolledCourses: string[]
}
