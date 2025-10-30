import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { UserRole } from './lib/types'
import LandingPage from './pages'
import RoleSelector from './pages/RoleSelector'
import StudentDashboard from './pages/StudentDashboard'
import TeacherDashboard from './pages/TeacherDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Header from './components/Header'
import { Toaster } from './components/ui/sonner'

function App() {
  const [showLanding, setShowLanding] = useKV('showLanding', true)
  const [currentRole, setCurrentRole] = useKV<UserRole | null>('currentRole', null)
  const [currentUser] = useKV('currentUser', 'Demo User')

  // Show landing page on first visit
  if (showLanding) {
    return (
      <>
        <LandingPage onGetStarted={() => setShowLanding(false)} />
        <Toaster />
      </>
    )
  }

  // Show role selector if no role selected
  if (!currentRole) {
    return (
      <>
        <RoleSelector onSelectRole={setCurrentRole} />
        <Toaster />
      </>
    )
  }

  // Show dashboard based on selected role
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