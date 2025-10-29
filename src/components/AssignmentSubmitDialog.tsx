import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Assignment, Submission } from '@/lib/types'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog'
import { Button } from './ui/button'
import { Textarea } from './ui/textarea'
import { Label } from './ui/label'
import { toast } from 'sonner'
import { format } from 'date-fns'

interface AssignmentSubmitDialogProps {
  assignment: Assignment
  onClose: () => void
}

export default function AssignmentSubmitDialog({
  assignment,
  onClose,
}: AssignmentSubmitDialogProps) {
  const [submissions, setSubmissions] = useKV<Submission[]>('submissions', [])
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = () => {
    if (!content.trim()) {
      toast.error('Please enter your submission')
      return
    }

    setIsSubmitting(true)

    const newSubmission: Submission = {
      id: `sub-${Date.now()}`,
      assignmentId: assignment.id,
      studentId: 'student-1',
      studentName: 'Demo Student',
      content: content.trim(),
      submittedAt: Date.now(),
    }

    setSubmissions((current) => [...(current || []), newSubmission])

    toast.success('Assignment submitted successfully!')
    setIsSubmitting(false)
    onClose()
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Submit Assignment</DialogTitle>
          <DialogDescription>
            {assignment.courseName} • Due {format(assignment.dueDate, 'MMMM d, yyyy')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">{assignment.title}</h4>
            <p className="text-sm text-muted-foreground mb-4">
              {assignment.description}
            </p>
            <p className="text-sm font-medium">
              Points: {assignment.points}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="submission-content">Your Submission</Label>
            <Textarea
              id="submission-content"
              placeholder="Enter your assignment submission here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={8}
              className="resize-none"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Assignment'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
