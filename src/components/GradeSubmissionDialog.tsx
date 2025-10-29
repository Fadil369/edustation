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
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Label } from './ui/label'
import { toast } from 'sonner'
import { format } from 'date-fns'

interface GradeSubmissionDialogProps {
  submission: Submission
  assignment: Assignment
  onClose: () => void
}

export default function GradeSubmissionDialog({
  submission,
  assignment,
  onClose,
}: GradeSubmissionDialogProps) {
  const [submissions, setSubmissions] = useKV<Submission[]>('submissions', [])
  const [grade, setGrade] = useState('')
  const [feedback, setFeedback] = useState('')
  const [isGrading, setIsGrading] = useState(false)

  const handleGrade = () => {
    if (!grade) {
      toast.error('Please enter a grade')
      return
    }

    const gradeNum = parseFloat(grade)
    if (isNaN(gradeNum) || gradeNum < 0 || gradeNum > 100) {
      toast.error('Grade must be between 0 and 100')
      return
    }

    setIsGrading(true)

    setSubmissions((current) =>
      (current || []).map((s) =>
        s.id === submission.id
          ? { ...s, grade: gradeNum, feedback: feedback.trim() || undefined }
          : s
      )
    )

    toast.success('Grade submitted successfully!')
    setIsGrading(false)
    onClose()
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Grade Submission</DialogTitle>
          <DialogDescription>
            {submission.studentName} • Submitted {format(submission.submittedAt, 'MMM d, yyyy')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">{assignment.title}</h4>
            <p className="text-sm text-muted-foreground mb-4">
              {assignment.description}
            </p>
            <p className="text-sm font-medium mb-4">
              Points: {assignment.points}
            </p>
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <Label className="text-sm font-semibold mb-2 block">Student Submission</Label>
            <p className="text-sm whitespace-pre-wrap">{submission.content}</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="grade">Grade (0-100)</Label>
            <Input
              id="grade"
              type="number"
              min="0"
              max="100"
              placeholder="Enter grade"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="feedback">Feedback (Optional)</Label>
            <Textarea
              id="feedback"
              placeholder="Provide feedback to the student..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={5}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isGrading}>
            Cancel
          </Button>
          <Button onClick={handleGrade} disabled={isGrading}>
            {isGrading ? 'Submitting...' : 'Submit Grade'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
