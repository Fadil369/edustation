import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Course, Assignment } from '@/lib/types'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Label } from './ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { toast } from 'sonner'

interface CreateAssignmentDialogProps {
  courses: Course[]
  onClose: () => void
}

export default function CreateAssignmentDialog({ courses, onClose }: CreateAssignmentDialogProps) {
  const [assignments, setAssignments] = useKV<Assignment[]>('assignments', [])
  const [courseId, setCourseId] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [points, setPoints] = useState('100')
  const [isCreating, setIsCreating] = useState(false)

  const handleCreate = () => {
    if (!courseId || !title.trim() || !description.trim() || !dueDate || !points) {
      toast.error('Please fill in all fields')
      return
    }

    const pointsNum = parseInt(points)
    if (isNaN(pointsNum) || pointsNum < 1) {
      toast.error('Points must be a positive number')
      return
    }

    setIsCreating(true)

    const selectedCourse = courses.find(c => c.id === courseId)
    const newAssignment: Assignment = {
      id: `assignment-${Date.now()}`,
      courseId,
      courseName: selectedCourse?.name || '',
      title: title.trim(),
      description: description.trim(),
      dueDate: new Date(dueDate).getTime(),
      points: pointsNum,
      createdAt: Date.now(),
    }

    setAssignments((current) => [...(current || []), newAssignment])

    toast.success('Assignment created successfully!')
    setIsCreating(false)
    onClose()
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Assignment</DialogTitle>
          <DialogDescription>
            Add a new assignment for your students
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="course">Course</Label>
            <Select value={courseId} onValueChange={setCourseId}>
              <SelectTrigger id="course">
                <SelectValue placeholder="Select a course" />
              </SelectTrigger>
              <SelectContent>
                {courses.map((course) => (
                  <SelectItem key={course.id} value={course.id}>
                    {course.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Assignment Title</Label>
            <Input
              id="title"
              placeholder="e.g., Chapter 5 Essay"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Enter assignment instructions..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="due-date">Due Date</Label>
              <Input
                id="due-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="points">Points</Label>
              <Input
                id="points"
                type="number"
                min="1"
                placeholder="100"
                value={points}
                onChange={(e) => setPoints(e.target.value)}
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isCreating}>
            Cancel
          </Button>
          <Button onClick={handleCreate} disabled={isCreating}>
            {isCreating ? 'Creating...' : 'Create Assignment'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
