import { type LucideIcon, Code, Database, Globe, Smartphone, Brain, Shield } from "lucide-react"

export interface Course {
  id: string
  title: string
  description: string
  duration: string
  level: string
  price: string
  originalPrice: string
  icon: LucideIcon
  color: string
  features: string[]
  popular?: boolean
}

export const courses: Course[] = [
  {
    id: "full-stack",
    title: "Full Stack Development",
    description: "Master both frontend and backend development with React, Node.js, and databases",
    duration: "6 Months",
    level: "Beginner to Advanced",
    price: "₹45,000",
    originalPrice: "₹60,000",
    icon: Code,
    color: "text-blue-600",
    features: ["React & Angular", "Node.js & Express", "MongoDB & MySQL", "Live Projects", "Job Assistance"],
    popular: true,
  },
  {
    id: "java",
    title: "Java Development",
    description: "Learn Java programming from basics to advanced enterprise applications",
    duration: "4 Months",
    level: "Beginner to Intermediate",
    price: "₹35,000",
    originalPrice: "₹45,000",
    icon: Database,
    color: "text-orange-600",
    features: ["Core Java", "Spring Framework", "Hibernate", "Microservices", "Industry Projects"],
  },
  {
    id: "python",
    title: "Python Development",
    description: "Python programming with Django, Flask, and data science fundamentals",
    duration: "4 Months",
    level: "Beginner to Advanced",
    price: "₹40,000",
    originalPrice: "₹50,000",
    icon: Brain,
    color: "text-green-600",
    features: ["Python Basics", "Django & Flask", "Data Science", "Machine Learning", "Real Projects"],
  },
  {
    id: "web-design",
    title: "Web Design & Development",
    description: "Create stunning websites with HTML, CSS, JavaScript, and modern frameworks",
    duration: "3 Months",
    level: "Beginner",
    price: "₹25,000",
    originalPrice: "₹35,000",
    icon: Globe,
    color: "text-purple-600",
    features: ["HTML5 & CSS3", "JavaScript ES6+", "Responsive Design", "Bootstrap", "Portfolio Projects"],
  },
  {
    id: "mobile-app",
    title: "Mobile App Development",
    description: "Build native and cross-platform mobile apps for iOS and Android",
    duration: "5 Months",
    level: "Intermediate",
    price: "₹50,000",
    originalPrice: "₹65,000",
    icon: Smartphone,
    color: "text-indigo-600",
    features: ["React Native", "Flutter", "Native Development", "App Store Deployment", "Live Projects"],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description: "Learn ethical hacking, network security, and cybersecurity fundamentals",
    duration: "4 Months",
    level: "Intermediate to Advanced",
    price: "₹55,000",
    originalPrice: "₹70,000",
    icon: Shield,
    color: "text-red-600",
    features: ["Ethical Hacking", "Network Security", "Penetration Testing", "Security Tools", "Certification Prep"],
  },
]
