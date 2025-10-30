import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Badge } from './ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { 
  MagnifyingGlass, 
  File, 
  FileText, 
  FilePdf, 
  FileVideo, 
  Download,
  Upload,
  Plus
} from '@phosphor-icons/react'
import { format } from 'date-fns'

export interface ContentItem {
  id: string
  title: string
  type: 'document' | 'video' | 'pdf' | 'presentation' | 'other'
  subject: string
  gradeLevel: string
  description: string
  uploadedBy: string
  uploadedAt: number
  fileSize: string
  tags: string[]
  downloads: number
}

export default function ContentLibrary() {
  const [contentItems, setContentItems] = useKV<ContentItem[]>('contentLibrary', [])
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [filterSubject, setFilterSubject] = useState<string>('all')

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <FilePdf className="h-8 w-8 text-red-500" />
      case 'video':
        return <FileVideo className="h-8 w-8 text-blue-500" />
      case 'document':
        return <FileText className="h-8 w-8 text-green-500" />
      default:
        return <File className="h-8 w-8 text-gray-500" />
    }
  }

  const filteredItems = (contentItems || []).filter(item => {
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesType = filterType === 'all' || item.type === filterType
    const matchesSubject = filterSubject === 'all' || item.subject === filterSubject
    
    return matchesSearch && matchesType && matchesSubject
  })

  const subjects = [...new Set((contentItems || []).map(item => item.subject))]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Content Library</h2>
          <p className="text-muted-foreground">
            Browse and share educational resources
          </p>
        </div>
        <Button>
          <Upload className="mr-2 h-4 w-4" />
          Upload Content
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <MagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search resources by title, description, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="document">Documents</SelectItem>
                <SelectItem value="pdf">PDFs</SelectItem>
                <SelectItem value="video">Videos</SelectItem>
                <SelectItem value="presentation">Presentations</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterSubject} onValueChange={setFilterSubject}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="All Subjects" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                {subjects.map(subject => (
                  <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="py-12 text-center">
              <File className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-4">
                {searchQuery || filterType !== 'all' || filterSubject !== 'all' 
                  ? 'No resources match your search criteria'
                  : 'No resources in the library yet'}
              </p>
              {!searchQuery && filterType === 'all' && filterSubject === 'all' && (
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Upload First Resource
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          filteredItems.map((item) => (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {getFileIcon(item.type)}
                      <div className="flex-1">
                        <CardTitle className="text-lg line-clamp-1">{item.title}</CardTitle>
                        <p className="text-xs text-muted-foreground">
                          {item.subject} • Grade {item.gradeLevel}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {item.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                  <span>{item.fileSize}</span>
                  <span>{item.downloads} downloads</span>
                </div>
                <div className="text-xs text-muted-foreground mb-3">
                  Uploaded by {item.uploadedBy} • {format(item.uploadedAt, 'MMM d, yyyy')}
                </div>
                <Button className="w-full" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
