import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Course, Announcement } from '@/lib/types'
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

interface CreateAnnouncementDialogProps {
  courses: Course[]
  onClose: () => void
}

export default function CreateAnnouncementDialog({ courses, onClose }: CreateAnnouncementDialogProps) {
  const [announcements, setAnnouncements] = useKV<Announcement[]>('announcements', [])
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [courseId, setCourseId] = useState<string>('all')
  const [isCreating, setIsCreating] = useState(false)

  const handleCreate = () => {
    if (!title.trim() || !message.trim()) {
      toast.error('Please fill in all fields')
      return
    }

    setIsCreating(true)

    const newAnnouncement: Announcement = {
      id: `announcement-${Date.now()}`,
      title: title.trim(),
      message: message.trim(),
      author: 'Demo Teacher',
      authorRole: 'teacher',
      courseId: courseId === 'all' ? undefined : courseId,
      createdAt: Date.now(),
    }

    setAnnouncements((current) => [newAnnouncement, ...(current || [])])

    toast.success('Announcement posted successfully!')
    setIsCreating(false)
    onClose()
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Announcement</DialogTitle>
          <DialogDescription>
            Post an announcement to students
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="announcement-title">Title</Label>
            <Input
              id="announcement-title"
              placeholder="e.g., Important Deadline Reminder"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              placeholder="Enter your announcement..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="audience">Audience</Label>
            <Select value={courseId} onValueChange={setCourseId}>
              <SelectTrigger id="audience">
                <SelectValue placeholder="Select audience" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Students</SelectItem>
                {courses.map((course) => (
                  <SelectItem key={course.id} value={course.id}>
                    {course.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isCreating}>
            Cancel
          </Button>
          <Button onClick={handleCreate} disabled={isCreating}>
            {isCreating ? 'Posting...' : 'Post Announcement'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
