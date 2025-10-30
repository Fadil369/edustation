# 🧠 BrainSAIT Edustation | برين سايت إيديوستيشن

<div align="center">

**من التعليم إلى التمكين | From Learning to Empowerment**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)](https://www.typescriptlang.org/)

AI-Powered Learning Management Platform for Modern Education

[English](#english) | [العربية](#arabic)

</div>

---

## <a name="english"></a>🌟 English

### Overview

**BrainSAIT Edustation** is an advanced AI-powered learning management platform designed to transform traditional education into an intelligent, personalized learning experience. Built with modern web technologies and integrated AI capabilities, it serves students, teachers, and administrators with specialized tools and insights.

### ✨ Key Features

#### 🤖 AI-Powered Learning
- **TeacherLinc AI**: Intelligent tutoring assistant for contextual Q&A
- **Content Generator**: Automated lesson plans and quiz creation
- **Smart Summarization**: PDF and video content summarization with auto-translation
- **Personalized Paths**: AI-curated learning journeys for each user

#### �� Role-Based Dashboards
- **Student Portal**: Track courses, assignments, grades, and progress
- **Teacher Console**: Manage courses, create content, grade assignments
- **Admin Panel**: Platform analytics and user management

#### 🌍 Bilingual Support
- Full Arabic and English interface
- Real-time language switching
- RTL (Right-to-Left) support for Arabic

#### 🎨 Modern UX
- Responsive design for all devices
- Dark navy and deep orange BrainSAIT color scheme
- Smooth animations and intuitive navigation

### 🚀 Getting Started

#### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager

#### Installation

\`\`\`bash
# Clone the repository
git clone https://github.com/Fadil369/edustation.git
cd edustation

# Install dependencies
npm install

# Start development server
npm run dev
\`\`\`

The application will be available at \`http://localhost:5173\`

#### Build for Production

\`\`\`bash
# Build the application
npm run build

# Preview production build
npm run preview
\`\`\`

### 📁 Project Structure

\`\`\`
/src
  /agents        ← AI logic (Linc agents)
  /components    ← React/TSX reusable components
  /pages         ← Application routes and views
  /services      ← API integrations and external services
  /utils         ← Helper functions and utilities
  /styles        ← Tailwind configurations and global styles
  /lib           ← Type definitions and shared libraries
  /hooks         ← Custom React hooks
\`\`\`

### 🤖 AI Agents

BrainSAIT Edustation uses a modular agent architecture:

- **MasterLinc**: Central orchestrator for all AI operations
- **TeacherLinc**: Educational content and tutoring assistant
- **StudentLinc**: Personalized learning path manager
- **DocLinc**: Document processing and summarization
- **DataLinc**: Analytics and insights engine

See [AI_AGENT.md](AI_AGENT.md) for detailed documentation.

### 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS 4.x
- **UI Components**: Radix UI, shadcn/ui
- **State Management**: React Hooks, TanStack Query
- **AI Integration**: OpenAI, Anthropic, Ollama support
- **Storage**: Cloudflare KV/D1

### 🔒 Security & Compliance

This platform adheres to:
- **PDPL**: Personal Data Protection Law (Saudi Arabia)
- **GDPR**: General Data Protection Regulation
- **NPHIES**: Saudi National Platform for Health Information Exchange Standards

See [docs/compliance](docs/compliance) for detailed compliance documentation.

### 📋 Development Roadmap

- **Phase 1** ✅: Repository setup, branding, CI/CD
- **Phase 2** 🚧: Basic AI agents and chat interface
- **Phase 3** 📋: LMS integrations (Moodle, BrainAcademy)
- **Phase 4** 📋: Cloudflare Pages deployment
- **Phase 5** 📋: BrainSAIT App Store monetization

### 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### 🔗 Links

- **Website**: [BrainSAIT.com](https://brainsait.com)
- **Documentation**: [docs.brainsait.com](https://docs.brainsait.com)
- **Support**: [support@brainsait.com](mailto:support@brainsait.com)

---

## <a name="arabic"></a>🌟 العربية

### نظرة عامة

**برين سايت إيديوستيشن** هي منصة إدارة تعلم متقدمة مدعومة بالذكاء الاصطناعي، مصممة لتحويل التعليم التقليدي إلى تجربة تعلم ذكية وشخصية. بُنيت بأحدث تقنيات الويب مع قدرات الذكاء الاصطناعي المتكاملة، وتخدم الطلاب والمعلمين والإداريين بأدوات ورؤى متخصصة.

### ✨ الميزات الرئيسية

#### 🤖 التعلم المدعوم بالذكاء الاصطناعي
- **مساعد المعلم الذكي**: مساعد تدريس ذكي للأسئلة والأجوبة السياقية
- **منشئ المحتوى**: إنشاء تلقائي لخطط الدروس والاختبارات
- **التلخيص الذكي**: تلخيص محتوى PDF والفيديو مع الترجمة التلقائية
- **مسارات شخصية**: رحلات تعلم منسقة بالذكاء الاصطناعي لكل مستخدم

#### 👥 لوحات تحكم قائمة على الأدوار
- **بوابة الطالب**: تتبع الدورات والواجبات والدرجات والتقدم
- **وحدة تحكم المعلم**: إدارة الدورات وإنشاء المحتوى وتقييم الواجبات
- **لوحة الإدارة**: تحليلات المنصة وإدارة المستخدمين

#### 🌍 دعم ثنائي اللغة
- واجهة كاملة بالعربية والإنجليزية
- تبديل اللغة في الوقت الفعلي
- دعم RTL (من اليمين إلى اليسار) للغة العربية

#### 🎨 تجربة مستخدم حديثة
- تصميم متجاوب لجميع الأجهزة
- نظام ألوان BrainSAIT الأزرق الداكن والبرتقالي العميق
- حركات سلسة وتنقل بديهي

### 🚀 البدء

#### المتطلبات الأساسية
- Node.js 18.x أو أحدث
- مدير حزم npm أو yarn

#### التثبيت

\`\`\`bash
# استنساخ المستودع
git clone https://github.com/Fadil369/edustation.git
cd edustation

# تثبيت التبعيات
npm install

# بدء خادم التطوير
npm run dev
\`\`\`

سيكون التطبيق متاحاً على \`http://localhost:5173\`

#### البناء للإنتاج

\`\`\`bash
# بناء التطبيق
npm run build

# معاينة البناء الإنتاجي
npm run preview
\`\`\`

### 📁 هيكل المشروع

\`\`\`
/src
  /agents        ← منطق الذكاء الاصطناعي (وكلاء Linc)
  /components    ← مكونات React/TSX قابلة لإعادة الاستخدام
  /pages         ← مسارات التطبيق والعروض
  /services      ← تكاملات API والخدمات الخارجية
  /utils         ← وظائف مساعدة وأدوات
  /styles        ← تكوينات Tailwind والأنماط العامة
  /lib           ← تعريفات الأنواع والمكتبات المشتركة
  /hooks         ← خطافات React مخصصة
\`\`\`

### 🤖 وكلاء الذكاء الاصطناعي

يستخدم BrainSAIT Edustation بنية وكيل معيارية:

- **MasterLinc**: المنسق المركزي لجميع عمليات الذكاء الاصطناعي
- **TeacherLinc**: مساعد المحتوى التعليمي والتدريس
- **StudentLinc**: مدير مسار التعلم الشخصي
- **DocLinc**: معالجة المستندات والتلخيص
- **DataLinc**: محرك التحليلات والرؤى

راجع [AI_AGENT.md](AI_AGENT.md) للحصول على وثائق مفصلة.

### 🛠️ مجموعة التقنيات

- **الواجهة الأمامية**: React 19، TypeScript، Vite
- **التصميم**: Tailwind CSS 4.x
- **مكونات الواجهة**: Radix UI، shadcn/ui
- **إدارة الحالة**: React Hooks، TanStack Query
- **تكامل الذكاء الاصطناعي**: دعم OpenAI، Anthropic، Ollama
- **التخزين**: Cloudflare KV/D1

### 🔒 الأمان والامتثال

تلتزم هذه المنصة بـ:
- **PDPL**: قانون حماية البيانات الشخصية (المملكة العربية السعودية)
- **GDPR**: اللائحة العامة لحماية البيانات
- **NPHIES**: معايير المنصة الوطنية السعودية لتبادل المعلومات الصحية

راجع [docs/compliance](docs/compliance) للحصول على وثائق الامتثال التفصيلية.

### 📋 خارطة طريق التطوير

- **المرحلة 1** ✅: إعداد المستودع، العلامة التجارية، CI/CD
- **المرحلة 2** 🚧: وكلاء الذكاء الاصطناعي الأساسيين وواجهة الدردشة
- **المرحلة 3** 📋: تكاملات LMS (Moodle، BrainAcademy)
- **المرحلة 4** 📋: نشر Cloudflare Pages
- **المرحلة 5** 📋: تحقيق الدخل من BrainSAIT App Store

### 🤝 المساهمة

نرحب بالمساهمات! يرجى الاطلاع على [إرشادات المساهمة](CONTRIBUTING.md) للحصول على التفاصيل.

### 📄 الترخيص

هذا المشروع مرخص بموجب ترخيص MIT - راجع ملف [LICENSE](LICENSE) للحصول على التفاصيل.

### 🔗 الروابط

- **الموقع**: [BrainSAIT.com](https://brainsait.com)
- **الوثائق**: [docs.brainsait.com](https://docs.brainsait.com)
- **الدعم**: [support@brainsait.com](mailto:support@brainsait.com)

---

<div align="center">

**Built with ❤️ by the BrainSAIT Team**

*Empowering Education Through AI*

</div>
