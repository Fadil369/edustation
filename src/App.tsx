import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { UserRole } from './lib/types'
import RoleSelector from './pages/RoleSelector'
import StudentDashboard from './pages/StudentDashboard'
import TeacherDashboard from './pages/TeacherDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Header from './components/Header'
import { Toaster } from './components/ui/sonner'
import LandingPage from './pages/LandingPage'

function App() {
  // state for current role
  const [currentRole, setCurrentRole] = useKV<UserRole | null>('currentRole', null)
  const [currentUser] = useKV('currentUser', 'Demo User')
  const [showLanding, setShowLanding] = useState(true)

  if (showLanding) {
    return <LandingPage onContinue={() => setShowLanding(false)} />
  }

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
