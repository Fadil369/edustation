// Landing page for BrainSAIT Edustation
import { useState } from 'react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'

interface LandingPageProps {
  onGetStarted: () => void
}

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  const [language, setLanguage] = useState<'en' | 'ar'>('en')

  const content = {
    en: {
      tagline: 'From Learning to Empowerment',
      taglineAr: 'من التعليم إلى التمكين',
      title: 'BrainSAIT Edustation',
      subtitle: 'AI-Powered Learning Management Platform',
      description: 'Transform education with intelligent tutoring, personalized learning paths, and automated content generation.',
      features: [
        {
          title: 'AI Chatbot Tutor',
          description: 'Contextual Q&A from course content in Arabic & English'
        },
        {
          title: 'Content Generator',
          description: 'Generate lesson plans and quizzes automatically'
        },
        {
          title: 'Smart Summarization',
          description: 'Summarize uploaded PDFs and videos with auto-translation'
        },
        {
          title: 'Personalized Dashboard',
          description: 'AI-curated learning paths for every student and teacher'
        }
      ],
      getStarted: 'Get Started',
      toggleLang: 'عربي'
    },
    ar: {
      tagline: 'من التعليم إلى التمكين',
      taglineAr: 'From Learning to Empowerment',
      title: 'برين سايت إيديوستيشن',
      subtitle: 'منصة إدارة التعلم المدعومة بالذكاء الاصطناعي',
      description: 'حوّل التعليم مع الدروس الذكية، ومسارات التعلم الشخصية، وإنشاء المحتوى التلقائي.',
      features: [
        {
          title: 'مدرس روبوت ذكي',
          description: 'أسئلة وأجوبة سياقية من محتوى الدورة بالعربية والإنجليزية'
        },
        {
          title: 'منشئ المحتوى',
          description: 'إنشاء خطط الدروس والاختبارات تلقائياً'
        },
        {
          title: 'تلخيص ذكي',
          description: 'تلخيص ملفات PDF والفيديوهات مع الترجمة التلقائية'
        },
        {
          title: 'لوحة تحكم شخصية',
          description: 'مسارات تعلم منسقة بالذكاء الاصطناعي لكل طالب ومعلم'
        }
      ],
      getStarted: 'ابدأ الآن',
      toggleLang: 'English'
    }
  }

  const t = content[language]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div className="text-2xl font-bold">BrainSAIT</div>
          <Button 
            variant="outline" 
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className="bg-transparent border-white/30 hover:bg-white/10"
          >
            {t.toggleLang}
          </Button>
        </div>

        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="mb-4">
            <div className="text-xl text-orange-400 mb-2">{t.tagline}</div>
            <div className="text-sm text-blue-200">{t.taglineAr}</div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-300 to-orange-300 bg-clip-text text-transparent">
            {t.title}
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-6">
            {t.subtitle}
          </p>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto mb-8">
            {t.description}
          </p>
          <Button 
            size="lg" 
            onClick={onGetStarted}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-6 text-lg"
          >
            {t.getStarted}
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.features.map((feature, idx) => (
            <Card key={idx} className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/15 transition-all">
              <CardHeader>
                <CardTitle className="text-white">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-200">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-sm text-slate-400">
          <p>© 2024 BrainSAIT. All rights reserved.</p>
          <p className="mt-2">Powered by Advanced AI Technology</p>
        </div>
      </div>
    </div>
  )
}
