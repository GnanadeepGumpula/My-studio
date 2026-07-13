"use client"

import { Navigation } from "@/components/navigation"
import { motion } from "framer-motion"
import { GraduationCap, Briefcase, Code2, Sparkles, Terminal, Download } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-mesh text-foreground">
      <Navigation />

      <div className="pt-32 pb-24 px-6 sm:px-12 max-w-7xl mx-auto">
        {/* Editorial Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 md:mb-20"
        >
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6">The Engineer behind the code.</h1>
          <p className="text-lg sm:text-xl text-muted-foreground font-light max-w-2xl leading-relaxed">
            I blend rigorous technical engineering with premium design to build systems that are as scalable as they are beautiful.
          </p>
        </motion.div>

        {/* Premium Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          
          {/* Main Bio Card (Spans 8 columns) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-8 bg-card/40 backdrop-blur-2xl border border-border/50 rounded-[2.5rem] p-8 sm:p-12 shadow-2xl shadow-primary/5 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-8">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">Software Engineer & Creative Technologist</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">Engineering digital excellence from the ground up.</h2>
              <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
                <p>
                  Hi, I'm Gnanadeep. I specialize in full-stack architecture and machine learning. My approach to development is simple: understand the business goal deeply, engineer a robust and scalable solution, and wrap it in a flawless user interface.
                </p>
                <p>
                  Whether I am constructing complex MongoDB data pipelines, integrating real-time API services, or designing intuitive React frontends, my focus is always on delivering polished, production-ready applications that exceed expectations. I don't just write code; I build digital businesses.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-border/50 flex flex-wrap items-center gap-4">
              <a 
                href="mailto:gumpulagnanadeep@gmail.com" 
                className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:scale-105 transition-transform flex items-center gap-2 shadow-lg shadow-primary/25"
              >
                Hire Me
              </a>
              {/* Add your actual resume link to the href below */}
              <a 
                href="#" 
                target="_blank"
                className="px-6 py-3 rounded-full bg-secondary/50 hover:bg-secondary border border-border/50 font-semibold transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Curriculum Vitae
              </a>
            </div>
          </motion.div>

          {/* Portrait/Visual Card (Spans 4 columns) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-4 aspect-square lg:aspect-auto bg-gradient-to-br from-primary/20 to-accent/20 border border-border/50 rounded-[2.5rem] p-4 relative overflow-hidden group"
          >
            {/* Replace this div with your actual professional photo in an <img /> tag */}
            <div className="w-full h-full rounded-[2rem] bg-card/80 backdrop-blur-md flex flex-col items-center justify-center border border-border/50 transition-transform duration-700 group-hover:scale-[0.98]">
               <Terminal className="w-16 h-16 text-muted-foreground/50 mb-4" />
               <span className="text-xl font-bold text-muted-foreground/50 tracking-widest uppercase">GG Studio</span>
            </div>
          </motion.div>

          {/* Experience Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-6 bg-card/40 backdrop-blur-2xl border border-border/50 rounded-[2.5rem] p-8 sm:p-12 shadow-lg shadow-primary/5"
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 bg-primary/10 rounded-2xl"><Briefcase className="w-6 h-6 text-primary" /></div>
              <h2 className="text-2xl font-bold">Professional Journey</h2>
            </div>
            
            <div className="space-y-10">
              <div className="relative pl-8 border-l-2 border-primary/30">
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-background border-2 border-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
                <h3 className="text-xl font-bold">Software Engineering Intern</h3>
                <p className="text-primary font-medium mb-3">Zorvyn FinTech Pvt. Ltd. <span className="text-muted-foreground ml-2 text-sm font-normal">• Apr 2026 - Present</span></p>
                <p className="text-muted-foreground leading-relaxed">Developing core fintech infrastructure and optimizing full-stack application performance. Focusing on secure data handling and seamless API integrations.</p>
              </div>
              
              <div className="relative pl-8 border-l-2 border-border/50">
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-background border-2 border-border" />
                <h3 className="text-xl font-bold">Lead Full-Stack Developer</h3>
                <p className="text-foreground font-medium mb-3">GreenThicks <span className="text-muted-foreground ml-2 text-sm font-normal">• Project</span></p>
                <p className="text-muted-foreground leading-relaxed">Architected and deployed a comprehensive e-commerce platform using modern frameworks, handling both frontend UI and backend database administration.</p>
              </div>
            </div>
          </motion.div>

          {/* Education & Stack Stacked Cards */}
          <div className="lg:col-span-6 flex flex-col gap-6 lg:gap-8">
            
            {/* Education */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex-1 bg-card/40 backdrop-blur-2xl border border-border/50 rounded-[2.5rem] p-8 sm:p-10 shadow-lg shadow-primary/5"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-accent/10 rounded-2xl"><GraduationCap className="w-6 h-6 text-accent" /></div>
                <h2 className="text-2xl font-bold">Academic Background</h2>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Kakatiya Institute of Technology & Science</h3>
                <p className="text-accent font-medium mb-4">B.Tech in Computer Science (AI & ML)</p>
                <p className="text-muted-foreground leading-relaxed">Specializing in advanced machine learning algorithms, data structures, and computer vision models to solve complex, real-world problems.</p>
              </div>
            </motion.div>

            {/* Core Tech Stack */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-card/40 backdrop-blur-2xl border border-border/50 rounded-[2.5rem] p-8 sm:p-10 shadow-lg shadow-primary/5"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-secondary rounded-2xl"><Code2 className="w-6 h-6 text-foreground" /></div>
                <h2 className="text-2xl font-bold">Technical Arsenal</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  'React / Next.js', 
                  'Node.js / Express', 
                  'Python / Flask', 
                  'Flutter / React Native', 
                  'MongoDB Atlas', 
                  'PostgreSQL',
                  'TensorFlow / PyTorch',
                  'Tailwind CSS'
                ].map(tech => (
                  <span 
                    key={tech} 
                    className="px-5 py-2.5 bg-secondary/50 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors rounded-xl text-sm font-semibold border border-border/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  )
}