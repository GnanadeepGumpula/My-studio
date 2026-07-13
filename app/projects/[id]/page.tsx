"use client"

import { use } from "react"
import { ExternalLink, Github, ArrowLeft, ArrowRight, Calendar, LayoutGrid, Circle, Sparkles } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { getProjectById, projects } from "@/lib/projects"
import { motion } from "framer-motion"

export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  // Unwrap the params promise using React's use() hook (Next.js 15 Requirement)
  const resolvedParams = use(params)
  const project = getProjectById(Number.parseInt(resolvedParams.id))

  if (!project) notFound()

  // Find 2 related projects for the bottom showcase
  const relatedProjects = projects.filter((p) => p.id !== project.id && p.category === project.category).slice(0, 2)

  // Status color logic
  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "completed": return "text-green-500"
      case "in-progress": return "text-yellow-500"
      case "planned": return "text-blue-500"
      default: return "text-primary"
    }
  }

  return (
    <div className="min-h-screen bg-mesh text-foreground selection:bg-primary/30">
      <Navigation />

      <div className="pt-32 pb-32 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
        
        {/* Navigation Back */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }} 
          animate={{ opacity: 1, x: 0 }} 
          className="mb-12"
        >
          <Link href="/projects" className="inline-flex items-center px-5 py-2.5 rounded-full bg-card/60 backdrop-blur-xl border border-border/50 text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-card transition-all duration-300 shadow-sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Archive
          </Link>
        </motion.div>

        {/* Premium Editorial Header */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-8"
          >
            {/* Metadata Tags */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <span className="px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase shadow-sm">
                {project.category}
              </span>
              <span className="px-5 py-2 rounded-full bg-card/60 backdrop-blur-xl border border-border/50 text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-sm">
                <Calendar className="w-3.5 h-3.5 text-muted-foreground" /> {project.year}
              </span>
              <span className="px-5 py-2 rounded-full bg-card/60 backdrop-blur-xl border border-border/50 text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-sm">
                <Circle className={`w-2.5 h-2.5 fill-current ${getStatusColor(project.status)}`} /> 
                {project.status || "Completed"}
              </span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1.05]">
              {project.title}
            </h1>
            
            <p className="text-xl sm:text-2xl text-muted-foreground font-light leading-relaxed max-w-3xl">
              {project.description}
            </p>
          </motion.div>
          
          {/* Call to Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-4 flex flex-col justify-end gap-5 lg:pl-12 border-t lg:border-t-0 lg:border-l border-border/30 pt-8 lg:pt-0"
          >
            {project.link && (
              <a 
                href={project.link} 
                target="_blank" 
                rel="noreferrer" 
                className="relative group flex items-center justify-between p-5 rounded-2xl overflow-hidden shadow-xl shadow-primary/10"
              >
                <div className="absolute inset-0 bg-primary/90 group-hover:bg-primary transition-colors duration-300" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 blur-xl bg-primary/50 transition-opacity duration-300" />
                
                <span className="relative z-10 text-primary-foreground font-bold text-lg flex items-center gap-3">
                  <Sparkles className="w-5 h-5" /> Live Deployment
                </span>
                <ExternalLink className="relative z-10 w-6 h-6 text-primary-foreground" />
              </a>
            )}
            
            <a 
              href={project.github} 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center justify-between p-5 rounded-2xl bg-card/40 backdrop-blur-xl border border-border/50 font-bold text-lg text-foreground hover:bg-card transition-colors duration-300 shadow-sm"
            >
              Source Repository <Github className="w-6 h-6 text-muted-foreground" />
            </a>
          </motion.div>
        </div>

        {/* Cinematic Hero Image */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="w-full aspect-video rounded-[2.5rem] border border-border/50 p-2 sm:p-3 bg-secondary/20 relative overflow-hidden mb-24 shadow-2xl shadow-primary/5"
        >
          <div className="w-full h-full rounded-[2rem] overflow-hidden relative">
            <img 
              src={project.image || "/placeholder.svg"} 
              alt={project.title} 
              className="w-full h-full object-cover" 
            />
            {/* Subtle overlay to make it look embedded */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent pointer-events-none" />
          </div>
        </motion.div>

        {/* Content & Tech Stack Grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 pb-32 border-b border-border/30">
          
          <motion.div 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            viewport={{ once: true }}
            className="lg:col-span-8"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-10">System Architecture & Overview</h2>
            <div className="prose prose-invert prose-lg max-w-none text-muted-foreground font-light leading-loose">
              <p>{project.longDescription}</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            viewport={{ once: true }}
            className="lg:col-span-4"
          >
            <div className="bg-card/30 backdrop-blur-3xl border border-border/50 rounded-[2.5rem] p-8 sm:p-10 sticky top-32 shadow-xl shadow-primary/5">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3.5 bg-accent/10 rounded-2xl">
                  <LayoutGrid className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold text-2xl">Tech Stack</h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span 
                    key={tech} 
                    className="px-5 py-2.5 rounded-xl border border-border/50 bg-secondary/30 hover:bg-primary/20 hover:border-primary/50 hover:text-primary transition-all duration-300 text-sm font-bold tracking-wide"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Projects Showcase */}
        {relatedProjects.length > 0 && (
          <div className="pt-32">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">More from {project.category}</h2>
                <p className="text-muted-foreground">Continue exploring related infrastructure.</p>
              </div>
              <Link href="/projects" className="inline-flex items-center font-bold text-primary hover:text-primary/80 transition-colors">
                View All Projects <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {relatedProjects.map((rp) => (
                <Link 
                  key={rp.id} 
                  href={`/projects/${rp.id}`} 
                  className="group flex flex-col sm:flex-row gap-6 items-center bg-card/30 backdrop-blur-xl border border-border/50 p-4 rounded-[2.5rem] hover:bg-card/80 transition-all duration-500 hover:-translate-y-1 shadow-lg shadow-primary/5"
                >
                  <div className="w-full sm:w-40 h-56 sm:h-40 rounded-[2rem] overflow-hidden flex-shrink-0 bg-secondary/30 p-2 relative">
                    <div className="w-full h-full rounded-[1.5rem] overflow-hidden">
                      <img 
                        src={rp.image || "/placeholder.svg"} 
                        alt={rp.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                    </div>
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[2rem]" />
                  </div>
                  
                  <div className="pr-4 pb-4 sm:pb-0 w-full">
                    <h3 className="font-bold text-2xl mb-3 group-hover:text-primary transition-colors duration-300">
                      {rp.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-light line-clamp-2 leading-relaxed">
                      {rp.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}