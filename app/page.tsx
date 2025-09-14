'use client'

import { useState, FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  Brain,
  BookOpen,
  Trophy,
  Users,
  Zap,
  Target,
  ArrowRight,
  Star,
  CheckCircle,
  Menu,
  X,
  Rocket,
  Clock,
  Shield,
  Award,
  Sparkles,
  GraduationCap,
  ChevronDown,
} from 'lucide-react'


interface FAQ {
  question: string
  answer: string
}

export default function AIStudyBuddyLanding(): JSX.Element {
  const [email, setEmail] = useState<string>('')
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Email submitted:', email)
    alert("Thanks for your interest! We'll notify you when AI Study Buddy launches.")
    setEmail('')
  }

  const faqData: FAQ[] = [
    {
      question: 'How is AI Study Buddy different from ChatGPT or other AI tools?',
      answer:
        'AI Study Buddy is specifically trained on Indian curriculum (NCERT, CBSE, ICSE, State boards) and exam patterns. Unlike generic AI tools, we understand your specific syllabus, question patterns, and learning needs. We provide solutions in the format you need for your exams.',
    },
    {
      question: 'Which exams and subjects does AI Study Buddy support?',
      answer:
        'We support all major Indian educational streams: K-12 (Classes 1-12), competitive exams (JEE Main/Advanced, NEET, UPSC, CAT, GATE), engineering subjects, medical sciences, commerce, and humanities. We cover CBSE, ICSE, and all major state board curricula.',
    },
    {
      question: 'Is AI Study Buddy available in regional languages?',
      answer:
        'Yes! AI Study Buddy supports Hindi, English, and major regional languages including Tamil, Telugu, Marathi, Bengali, Gujarati, and more. You can ask questions and receive explanations in your preferred language.',
    },
    {
      question: 'How accurate are the solutions provided by AI Study Buddy?',
      answer:
        'Our AI is trained specifically on verified Indian textbooks, previous year papers, and expert-reviewed content. We maintain high accuracy standards and continuously improve our responses based on student feedback and expert validation.',
    },
    {
      question: 'Can AI Study Buddy help with competitive exam preparation?',
      answer:
        'Absolutely! We have specialized modules for JEE, NEET, UPSC, CAT, and other competitive exams. We provide previous year questions, mock tests, time management strategies, and personalized study plans based on your target exam.',
    },
    {
      question: 'What makes AI Study Buddy suitable for Indian students?',
      answer:
        'We understand the unique challenges of Indian education: vast syllabi, multiple exam formats, language barriers, and intense competition. Our AI is trained on Indian educational content and provides culturally relevant examples and explanations.',
    },
    {
      question: 'Is there a free version available?',
      answer:
        "We'll offer a free tier with basic features and limited queries per day. Premium plans will include unlimited questions, advanced features, priority support, and specialized exam modules. Early access users get special pricing.",
    },
    {
      question: 'How does AI Study Buddy ensure student data privacy?',
      answer:
        "Student privacy is our top priority. We follow strict data protection guidelines, don't share personal information, and use encryption for all communications. Your study data stays private and secure.",
    },
  ]

  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      {/* ================= HEADER ================= */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <img
              src="/logo.jpeg"
              alt="AI Study Buddy Logo"
              className="h-16 w-auto rounded"
            />
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="#features" className="hover:text-blue-400 transition">
              Features
            </a>
            <a href="#benefits" className="hover:text-blue-400 transition">
              Benefits
            </a>
            <a href="#faq" className="hover:text-blue-400 transition">
              FAQ
            </a>
          </nav>
          <div className="hidden md:block">
            <Button className="bg-blue-600 hover:bg-blue-700">Join Waitlist</Button>
          </div>
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-black/90 px-6 py-4 space-y-4">
            <a href="#features" className="block hover:text-blue-400 transition">
              Features
            </a>
            <a href="#benefits" className="block hover:text-blue-400 transition">
              Benefits
            </a>
            <a href="#faq" className="block hover:text-blue-400 transition">
              FAQ
            </a>
            <Button className="w-full bg-blue-600 hover:bg-blue-700">Join Waitlist</Button>
          </div>
        )}
      </header>

      {/* ================= HERO ================= */}
       <section className="pt-32 pb-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <Badge className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 border-blue-500/30 px-4 py-2 text-sm font-medium">
                  <Rocket className="w-4 h-4 mr-2" />
                  🚀 Coming Soon - Built for India's Future
                </Badge>
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  Your AI Study Buddy for 
                  <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                    {" "}Indian Education
                  </span>
                </h1>
                <p className="text-xl lg:text-2xl text-slate-300 leading-relaxed">
                  From CBSE to competitive exams, get personalized AI assistance that understands the Indian education system. Master every subject, ace every exam.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center space-x-2 text-green-400 bg-green-500/10 p-3 rounded-lg">
                  <CheckCircle className="w-5 h-5" />
                  <span>CBSE/ICSE/State Boards</span>
                </div>
                <div className="flex items-center space-x-2 text-blue-400 bg-blue-500/10 p-3 rounded-lg">
                  <CheckCircle className="w-5 h-5" />
                  <span>JEE/NEET/UPSC Ready</span>
                </div>
                <div className="flex items-center space-x-2 text-purple-400 bg-purple-500/10 p-3 rounded-lg">
                  <CheckCircle className="w-5 h-5" />
                  <span>Multi-language Support</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white px-8 py-4 text-lg shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Get Early Access <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-slate-600 text-white hover:bg-slate-800 px-8 py-4 text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                  <GraduationCap className="w-5 h-5 mr-2" />
                  Watch Demo
                </Button>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">10M+</div>
                  <div className="text-sm text-slate-400">Questions Answered</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400">95%</div>
                  <div className="text-sm text-slate-400">Accuracy Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pink-400">24/7</div>
                  <div className="text-sm text-slate-400">AI Support</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10 transform hover:scale-105 transition-all duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1610484826917-0f101a7bf7f4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwzfHxkaWdpdGFsJTIwbGVhcm5pbmd8ZW58MHx8fHwxNzU3ODQ4NDI2fDA&ixlib=rb-4.1.0&q=85" 
                  alt="Student Learning with Technology"
                  className="rounded-3xl shadow-2xl w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent rounded-3xl" />
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-2xl shadow-2xl animate-bounce">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-2xl shadow-2xl animate-bounce delay-1000">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
              </div>
              
              {/* Background Effects */}
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl opacity-30" />
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-20" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section id="features" className="py-20 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Powerful Features for Students</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Brain, title: 'AI-Powered Explanations', desc: 'Get simple, step-by-step answers for tough concepts.' },
              { icon: BookOpen, title: 'Curriculum-Specific', desc: 'Covers NCERT, CBSE, ICSE, State Boards, and more.' },
              { icon: Target, title: 'Exam Preparation', desc: 'Mock tests, previous year questions, and smart revisions.' },
              { icon: Users, title: 'Collaborative Learning', desc: 'Study with peers, form groups, and learn together.' },
              { icon: Trophy, title: 'Competitive Exam Focus', desc: 'Special modules for JEE, NEET, UPSC, and more.' },
              { icon: Zap, title: 'Instant Doubt Solving', desc: 'Ask questions anytime and get instant solutions.' },
            ].map(({ icon: Icon, title, desc }, idx) => (
              <Card
                key={idx}
                className="bg-slate-800/50 border-slate-700 hover:shadow-lg hover:shadow-blue-500/10 transition card-hover"
              >
                <CardHeader>
                  <Icon className="h-10 w-10 text-blue-500 mb-2" />
                  <CardTitle>{title}</CardTitle>
                  <CardDescription className="text-slate-400">{desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BENEFITS ================= */}
      <section id="benefits" className="py-20 px-6 bg-gradient-to-b from-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Students Love AI Study Buddy</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { icon: Rocket, title: 'Faster Learning', desc: 'Save time with clear, quick answers to your doubts.' },
              { icon: Clock, title: 'Smart Time Management', desc: 'Personalized study plans to help you focus better.' },
              { icon: Shield, title: 'Trusted & Accurate', desc: 'Content aligned with Indian curriculum and verified by experts.' },
              { icon: Award, title: 'Boost Your Scores', desc: 'Practice smarter and achieve higher marks in exams.' },
            ].map(({ icon: Icon, title, desc }, idx) => (
              <Card
                key={idx}
                className="bg-slate-800/50 border-slate-700 hover:shadow-lg hover:shadow-purple-500/10 transition card-hover"
              >
                <CardContent className="p-6 flex items-start space-x-4">
                  <Icon className="h-10 w-10 text-purple-500 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{title}</h3>
                    <p className="text-slate-400">{desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section id="faq" className="py-20 px-6 bg-slate-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqData.map((faq, idx) => (
              <Collapsible key={idx} open={openFAQ === idx} onOpenChange={() => setOpenFAQ(openFAQ === idx ? null : idx)}>
                <CollapsibleTrigger className="w-full flex justify-between items-center p-4 bg-slate-800/50 border border-slate-700 rounded-lg hover:bg-slate-800 transition">
                  <span className="font-medium text-left">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${openFAQ === idx ? 'rotate-180 text-blue-500' : 'text-slate-400'}`}
                  />
                </CollapsibleTrigger>
                <CollapsibleContent className="p-4 bg-slate-800 border border-slate-700 rounded-b-lg text-slate-300">
                  {faq.answer}
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-20 px-6 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Be the First to Experience <span className="text-blue-500">AI Study Buddy</span>
        </h2>
        <p className="text-slate-300 mb-8 max-w-xl mx-auto">
          Join the waitlist now and get exclusive early access to India’s smartest learning companion.
        </p>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-xl mx-auto"
        >
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full md:w-80 bg-slate-800/50 border-slate-700 text-white"
          />
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700 px-6 py-3">
            Join Waitlist <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </form>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-8 px-6 bg-black/80 border-t border-slate-800 text-center text-slate-400">
        <p>© {new Date().getFullYear()} AI Study Buddy. All rights reserved.</p>
      </footer>
    </div>
  )
}
