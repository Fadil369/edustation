import { Button } from '../components/ui/button'

interface LandingPageProps {
  onContinue: () => void
}

export default function LandingPage({ onContinue }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-8">
      <div className="max-w-4xl text-center">
        <h1 className="text-5xl font-bold mb-6">Ajyal Althoraya International School</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Delivering a world-class American curriculum while nurturing Arabic language and Holy Quran learning in an engaging environment.
        </p>
        <ul className="text-left text-lg mb-8 space-y-2">
          <li>• Global American curriculum tailored for modern learners</li>
          <li>• Teaching the Arabic language and the Holy Quran</li>
          <li>• Easy and interesting curriculum delivery</li>
        </ul>
        <Button onClick={onContinue} className="px-6 py-3 text-lg">
          Enter the Platform
        </Button>
      </div>
    </div>
  )
}
