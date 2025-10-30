// Landing page for Ajyal International School - BrainSAIT Edustation
import { useState } from 'react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { GraduationCap, BookOpen, Globe, Sparkles } from '@phosphor-icons/react'
import ajyalContent from '../../ajyal_content.json'

interface LandingPageProps {
  onGetStarted: () => void
}

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  const [language, setLanguage] = useState<'en' | 'ar'>('en')

  const content = {
    en: {
      tagline: 'From Learning to Empowerment',
      taglineAr: 'من التعليم إلى التمكين',
      schoolName: ajyalContent.hero.heading,
      title: 'BrainSAIT EduFlow',
      subtitle: 'AI-Powered Learning Platform for Ajyal International School',
      description: 'Experience excellence in education with American SAVVAS curriculum and Arabic language programs, powered by intelligent learning technology.',
      features: [
        {
          title: 'Global American Curriculum',
          description: ajyalContent.hero.bullets[0],
          icon: Globe
        },
        {
          title: 'Arabic & Holy Quran',
          description: ajyalContent.hero.bullets[1],
          icon: BookOpen
        },
        {
          title: 'Interactive Learning',
          description: ajyalContent.hero.bullets[2],
          icon: Sparkles
        },
        {
          title: 'AI-Powered Education',
          description: 'Personalized learning paths with intelligent tutoring and content generation',
          icon: GraduationCap
        }
      ],
      getStarted: 'Enter the Platform',
      toggleLang: 'عربي',
      mission: ajyalContent.mission,
      vision: ajyalContent.vision,
      contact: ajyalContent.contact
    },
    ar: {
      tagline: 'من التعليم إلى التمكين',
      taglineAr: 'From Learning to Empowerment',
      schoolName: 'مدرسة أجيال الثريا العالمية',
      title: 'برين سايت إيديو فلو',
      subtitle: 'منصة التعلم الذكي لمدرسة أجيال الثريا العالمية',
      description: 'تجربة تعليمية متميزة مع منهج سافاس الأمريكي وبرامج اللغة العربية، مدعومة بتقنية التعلم الذكي.',
      features: [
        {
          title: 'منهج أمريكي عالمي',
          description: ajyalContent.hero.bullets[0],
          icon: Globe
        },
        {
          title: 'اللغة العربية والقرآن الكريم',
          description: ajyalContent.hero.bullets[1],
          icon: BookOpen
        },
        {
          title: 'تعليم تفاعلي',
          description: ajyalContent.hero.bullets[2],
          icon: Sparkles
        },
        {
          title: 'تعليم مدعوم بالذكاء الاصطناعي',
          description: 'مسارات تعلم شخصية مع الدروس الذكية وإنشاء المحتوى التلقائي',
          icon: GraduationCap
        }
      ],
      getStarted: 'دخول المنصة',
      toggleLang: 'English',
      mission: ajyalContent.mission,
      vision: ajyalContent.vision,
      contact: ajyalContent.contact
    }
  }

  const t = content[language]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-orange-500 to-blue-500 flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-white" weight="bold" />
            </div>
            <div className="text-2xl font-bold">{t.schoolName}</div>
          </div>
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
            <div className="text-xl text-orange-400 mb-2 font-semibold">{t.tagline}</div>
            <div className="text-sm text-blue-200">{t.taglineAr}</div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-300 via-purple-300 to-orange-300 bg-clip-text text-transparent">
            {t.title}
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-6">
            {t.subtitle}
          </p>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto mb-8">
            {t.description}
          </p>
          
          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-8">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-orange-300 flex items-center gap-2">
                  <Sparkles weight="duotone" className="h-5 w-5" />
                  {language === 'en' ? 'Our Mission' : 'مهمتنا'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-200 text-sm">{t.mission}</p>
              </CardContent>
            </Card>
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-blue-300 flex items-center gap-2">
                  <GraduationCap weight="duotone" className="h-5 w-5" />
                  {language === 'en' ? 'Our Vision' : 'رؤيتنا'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-200 text-sm">{t.vision}</p>
              </CardContent>
            </Card>
          </div>
          
          <Button 
            size="lg" 
            onClick={onGetStarted}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-10 py-6 text-lg shadow-xl hover:shadow-2xl transition-all"
          >
            {t.getStarted}
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {t.features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <Card key={idx} className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/15 transition-all hover:scale-105">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="h-6 w-6 text-orange-400" weight="duotone" />
                  </div>
                  <CardTitle className="text-white text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-200 text-sm">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Contact Information */}
        <Card className="bg-white/5 border-white/10 backdrop-blur-sm mb-8">
          <CardHeader>
            <CardTitle className="text-white text-center">
              {language === 'en' ? 'Contact Us' : 'تواصل معنا'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-slate-400 text-sm mb-1">{language === 'en' ? 'Phone' : 'الهاتف'}</p>
                <p className="text-white font-medium">{t.contact.phone}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-1">{language === 'en' ? 'Email' : 'البريد الإلكتروني'}</p>
                <p className="text-white font-medium">{t.contact.email}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-1">{language === 'en' ? 'Address' : 'العنوان'}</p>
                <p className="text-white font-medium text-sm">{t.contact.address}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-slate-400">
          <p>© 2024 Ajyal Althoraya International School. All rights reserved.</p>
          <p className="mt-2">Powered by BrainSAIT Advanced AI Technology</p>
        </div>
      </div>
    </div>
  )
}
