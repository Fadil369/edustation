import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { UserRole } from './lib/types'
import RoleSelector from './components/RoleSelector'
import StudentDashboard from './components/StudentDashboard'
import TeacherDashboard from './components/TeacherDashboard'
import AdminDashboard from './components/AdminDashboard'
import Header from './components/Header'
import { Toaster } from './components/ui/sonner'

function App() {
  const [currentRole, setCurrentRole] = useKV<UserRole | null>('currentRole', null)
  const [currentUser] = useKV('currentUser', 'Demo User')

  if (!currentRole) {
    return (
      <>
        <RoleSelector onSelectRole={setCurrentRole} />
        <Toaster />
      </>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        role={currentRole} 
        userName={currentUser || 'Demo User'}
        onRoleChange={setCurrentRole}
      />
      <main className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6">
        {currentRole === 'student' && <StudentDashboard />}
        {currentRole === 'teacher' && <TeacherDashboard />}
        {currentRole === 'admin' && <AdminDashboard />}
      </main>
      <Toaster />
    </div>
  )
}

export default App