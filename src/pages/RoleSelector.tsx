import { UserRole } from '../components/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { BookOpen, ChalkboardTeacher, UserGear } from '@phosphor-icons/react'

interface RoleSelectorProps {
  onSelectRole: (role: UserRole) => void
}

export default function RoleSelector({ onSelectRole }: RoleSelectorProps) {
  const roles = [
    {
      id: 'student' as UserRole,
      title: 'Student',
      description: 'Access courses aligned with American and Arabic curricula, submit assignments, and track your progress',
      icon: BookOpen,
      color: 'bg-primary/10 text-primary hover:bg-primary/20',
    },
    {
      id: 'teacher' as UserRole,
      title: 'Teacher',
      description: 'Create engaging lessons, manage assignments, and guide student growth',
      icon: ChalkboardTeacher,
      color: 'bg-secondary/10 text-secondary hover:bg-secondary/20',
    },
    {
      id: 'admin' as UserRole,
      title: 'Admin',
      description: 'View analytics and manage school-wide platform settings',
      icon: UserGear,
      color: 'bg-accent/10 text-accent hover:bg-accent/20',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center">
              <BookOpen className="h-7 w-7 text-primary-foreground" weight="bold" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight">BrainSAIT EduFlow - Ajyal</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Select your role to continue
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roles.map((role) => {
            const Icon = role.icon
            return (
              <Card
                key={role.id}
                className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1"
                onClick={() => onSelectRole(role.id)}
              >
                <CardHeader>
                  <div className={`w-16 h-16 rounded-xl ${role.color} flex items-center justify-center mb-4 transition-colors`}>
                    <Icon className="h-8 w-8" weight="duotone" />
                  </div>
                  <CardTitle className="text-2xl">{role.title}</CardTitle>
                  <CardDescription className="text-base">
                    {role.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="outline">
                    Continue as {role.title}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
