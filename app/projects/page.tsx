"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { ArrowRight, Search, ListFilter, X, ExternalLink, Circle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Navigation } from "@/components/navigation"
import { projects, categories } from "@/lib/projects"

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const filterRef = useRef<HTMLDivElement>(null)

  // Close filter dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsFilterOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Filter AND Sort projects strictly by ID (Newest/Highest ID first)
  const filteredProjects = projects
    .filter((project) => {
      const matchesCategory = selectedCategory === "All" || project.category === selectedCategory
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()))
      return matchesCategory && matchesSearch
    })
    .sort((a, b) => b.id - a.id) 

  // Helper for status colors
  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "completed": return "text-green-500"
      case "in-progress": return "text-yellow-500"
      case "planned": return "text-blue-500"
      default: return "text-primary"
    }
  }

  // Animation variants for the staggered grid
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  }

  return (
    <div className="min-h-screen bg-mesh text-foreground selection:bg-primary/20 selection:text-primary pb-32">
      <Navigation />

      <div className="pt-32 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
        {/* Centered Editorial Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 md:mb-16 max-w-3xl mx-auto text-center"
        >
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6">All My Works</h1>
          <p className="text-lg sm:text-xl text-muted-foreground font-light leading-relaxed">
            Delivering high-performance digital infrastructure. From robust platforms to advanced machine learning systems.
          </p>
        </motion.div>

        {/* Premium Command Center (Search + Icon Filter) - FIXED FOR MOBILE */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="mb-20 relative z-50 w-full max-w-2xl mx-auto"
          ref={filterRef}
        >
          <div className="flex flex-row items-center gap-3 w-full">
            {/* Search Input (Takes remaining space) */}
            <div className="relative flex-1 group">
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5 group-focus-within:text-primary transition-colors" />
              <input
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-5 h-14 sm:h-16 bg-card/60 backdrop-blur-2xl border border-border/50 focus:border-primary rounded-2xl sm:rounded-[2rem] outline-none transition-all duration-300 shadow-xl shadow-primary/5 text-base"
              />
            </div>

            {/* Icon-Only Filter Button (Fixed size) */}
            <div className="relative shrink-0">
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl sm:rounded-[2rem] flex items-center justify-center transition-all duration-300 shadow-xl ${
                  isFilterOpen || selectedCategory !== "All" 
                    ? 'bg-primary text-primary-foreground shadow-primary/25 scale-105' 
                    : 'bg-card/60 backdrop-blur-2xl hover:bg-card border border-border/50 text-foreground hover:scale-105'
                }`}
              >
                <ListFilter className="w-5 h-5 sm:w-6 sm:h-6" />
                
                {/* Glowing Active Indicator */}
                {selectedCategory !== "All" && (
                  <span className="absolute top-0 right-0 w-3 h-3 bg-accent rounded-full border-2 border-background shadow-[0_0_10px_rgba(var(--accent),0.8)]" />
                )}
              </button>

              {/* The Progressive Disclosure Dropdown */}
              <AnimatePresence>
                {isFilterOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
                    className="absolute right-0 top-full mt-4 w-[280px] bg-card/90 backdrop-blur-3xl border border-border/50 rounded-3xl shadow-2xl p-4 overflow-hidden"
                  >
                    <div className="flex items-center justify-between mb-4 px-2">
                      <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Categories</span>
                      <button onClick={() => setIsFilterOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors p-1 bg-secondary/50 rounded-full">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="max-h-80 overflow-y-auto scrollbar-hide flex flex-col gap-1.5">
                      {categories.map((category) => (
                        <button
                          key={category}
                          onClick={() => {
                            setSelectedCategory(category);
                            setIsFilterOpen(false);
                          }}
                          className={`text-left px-4 py-3 rounded-2xl transition-all duration-200 text-sm font-medium ${
                            category === selectedCategory 
                              ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20' 
                              : 'hover:bg-secondary text-foreground'
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Premium Card Grid with Staggered Animation */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {filteredProjects.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <div className="group h-full flex flex-col bg-card/30 backdrop-blur-2xl border border-border/50 rounded-[2.5rem] overflow-hidden shadow-lg shadow-primary/5 hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 relative">
                
                {/* Subtle Inner Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Image & Overlays */}
                <Link href={`/projects/${project.id}`} className="relative w-full aspect-[4/3] overflow-hidden block bg-secondary/20 p-2 pb-0">
                  <div className="w-full h-full rounded-[2rem] overflow-hidden relative shadow-sm border border-border/10">
                    <img 
                      src={project.image || "/placeholder.svg"} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                    
                    {/* Top Left: Category Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-4 py-1.5 bg-background/80 backdrop-blur-xl border border-border/50 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg">
                        {project.category}
                      </span>
                    </div>

                    {/* Top Right: Year & Status */}
                    <div className="absolute top-4 right-4 flex flex-col items-end gap-2 z-10">
                      <span className="px-3 py-1.5 bg-background/80 backdrop-blur-xl border border-border/50 text-foreground text-xs font-bold rounded-full shadow-lg">
                        {project.year}
                      </span>
                      <span className="px-3 py-1.5 bg-background/80 backdrop-blur-xl border border-border/50 text-foreground text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg flex items-center gap-2">
                        <Circle className={`w-2 h-2 fill-current ${getStatusColor(project.status)}`} />
                        {project.status || "Completed"}
                      </span>
                    </div>
                  </div>
                </Link>
                
                {/* Card Body */}
                <div className="flex flex-col flex-grow p-6 sm:p-8 relative z-10">
                  <Link href={`/projects/${project.id}`}>
                    <h3 className="text-2xl font-bold tracking-tight mb-3 group-hover:text-primary transition-colors duration-300">{project.title}</h3>
                    <p className="text-muted-foreground font-light line-clamp-2 mb-6 leading-relaxed">{project.description}</p>
                  </Link>
                  
                  {/* Action Bar */}
                  <div className="mt-auto pt-6 border-t border-border/30 flex flex-wrap items-center justify-between gap-4">
                    <Link href={`/projects/${project.id}`} className="inline-flex items-center text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      Case Study
                      <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </Link>

                    {project.link && (
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors bg-secondary/50 hover:bg-secondary px-4 py-2 rounded-xl border border-border/50"
                      >
                        <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-32 text-center bg-card/30 backdrop-blur-2xl rounded-[3rem] border border-border/50 shadow-xl"
          >
            <h3 className="text-3xl font-bold mb-3">No projects found.</h3>
            <p className="text-muted-foreground text-lg">Adjust your search parameters to explore the archive.</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}