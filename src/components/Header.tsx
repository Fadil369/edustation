import { UserRole } from '@/lib/types'
import { Button } from './ui/button'
import { BookOpen, ChalkboardTeacher, UserGear } from '@phosphor-icons/react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu'

interface HeaderProps {
  role: UserRole
  userName: string
  onRoleChange: (role: UserRole | null) => void
}

export default function Header({ role, userName, onRoleChange }: HeaderProps) {
  const roleConfig = {
    student: { icon: BookOpen, label: 'Student', color: 'text-primary' },
    teacher: { icon: ChalkboardTeacher, label: 'Teacher', color: 'text-secondary' },
    admin: { icon: UserGear, label: 'Admin', color: 'text-accent' },
  }

  const RoleIcon = roleConfig[role].icon

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-7xl mx-auto flex h-16 items-center justify-between px-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-primary-foreground" weight="bold" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">EduFlow</h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <RoleIcon className={`h-5 w-5 ${roleConfig[role].color}`} weight="duotone" />
            <span className="text-sm font-medium hidden sm:inline">{userName}</span>
            <span className="text-xs text-muted-foreground hidden sm:inline">
              ({roleConfig[role].label})
            </span>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                Switch Role
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onRoleChange('student')}>
                <BookOpen className="mr-2 h-4 w-4" />
                Student
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onRoleChange('teacher')}>
                <ChalkboardTeacher className="mr-2 h-4 w-4" />
                Teacher
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onRoleChange('admin')}>
                <UserGear className="mr-2 h-4 w-4" />
                Admin
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
