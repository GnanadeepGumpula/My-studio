"use client"

import Link from "next/link"
import { ArrowRight, ExternalLink, ArrowUpRight, Code2, Database, Brain, Smartphone, Sparkles, Lightbulb, Github, Linkedin, IdCard } from "lucide-react"
import { motion, useScroll } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { projects } from "@/lib/projects"
import confetti from "canvas-confetti"

// --- THE ORIGINAL PORTFOLIO PARTICLE ENGINE (WITH MOUSE INTERACTIVITY) ---
const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let particles: any[] = []
    const dotColor = '#5cbdaa'
    
    // Track mouse position
    let mouse = { x: -9999, y: -9999, radius: 120 }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }

    const handleMouseLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mouseleave', handleMouseLeave)
    
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      initParticles()
    }

    const initParticles = () => {
      particles = []
      const numParticles = Math.round((canvas.width * canvas.height) / 8000)
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          radius: 2.5
        })
      }
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = dotColor
      ctx.lineWidth = 1

      // Update positions
      particles.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy
        
        // Bounce off edges
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        // Mouse Interactivity (Connecting lines & Repulsion)
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < mouse.radius) {
          // Draw connecting line to mouse
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.strokeStyle = `rgba(92, 189, 170, ${1 - distance / mouse.radius})`
          ctx.stroke()

          // Gentle physical repulsion
          const forceDirectionX = dx / distance
          const forceDirectionY = dy / distance
          const force = (mouse.radius - distance) / mouse.radius
          p.x -= forceDirectionX * force * 2
          p.y -= forceDirectionY * force * 2
        }

        // Draw particle dot
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()

        // Connect to other nearby particles
        ctx.strokeStyle = `rgba(92, 189, 170, 0.3)`
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dist2 = Math.sqrt(Math.pow(p.x - p2.x, 2) + Math.pow(p.y - p2.y, 2))
          if (dist2 < 80) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        }
      })
      animationFrameId = requestAnimationFrame(drawParticles)
    }

    resizeCanvas()
    drawParticles()
    window.addEventListener('resize', resizeCanvas)

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mouseleave', handleMouseLeave)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 pointer-events-auto" style={{ display: 'block' }} />
}

export default function HomePage() {
  const recentProjects = [...projects].sort((a, b) => b.id - a.id).slice(0, 4)
  const containerRef = useRef(null)
  
  // Parallax effect for the hero
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  // --- TEXT SWITCHER LOGIC (CONVERTED FROM YOUR INDEX.JS) ---
  const [text, setText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopNum, setLoopNum] = useState(0)
  const [typingSpeed, setTypingSpeed] = useState(150)
  const toRotate = ["Web_Developer..", "Android App_Developer...", "AI_Engineer...", "Game_Developer...", "Creative_Thinker...", "Digital_Architect...", "Full_Stack_Engineer...", "Machine_Learning_Engineer...", "Software_Engineer...", "UI/UX_Designer...", "Problem_Solver...", "Innovator...",]

  useEffect(() => {
    let ticker = setTimeout(() => {
      tick()
    }, typingSpeed)
    return () => clearTimeout(ticker)
  }, [text, isDeleting])

  const tick = () => {
    let i = loopNum % toRotate.length
    let fullText = toRotate[i]
    let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1)

    setText(updatedText)

    if (isDeleting) setTypingSpeed(prev => prev / 2)

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true)
      setTypingSpeed(1000) // The hold time you had in data-hold-time="1000"
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false)
      setLoopNum(loopNum + 1)
      setTypingSpeed(150)
    } else if (!isDeleting) {
      setTypingSpeed(150 - Math.random() * 50)
    }
  }

  // Fire the celebration effect
  const triggerCelebration = () => {
    const duration = 3000;
    const end = Date.now() + duration;
    const frame = () => {
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#a855f7', '#06b6d4', '#22c55e'] });
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#a855f7', '#06b6d4', '#22c55e'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }

  // Capabilities Data
  const coreCapabilities = [
    { 
      icon: Code2, title: "Frontend Engineering", color: "text-primary", bg: "bg-primary/10",
      stats: [{ name: "HTML/CSS", count: "3 projects" }, { name: "React", count: "2 projects" }, { name: "Next.js", count: "1 projects" }]
    },
    { 
      icon: Database, title: "Backend & Full Stack", color: "text-accent", bg: "bg-accent/10",
      stats: [{ name: "Full Stack", count: "5 projects" }, { name: "Node.js", count: "0 projects" }]
    },
    { 
      icon: Brain, title: "AI & Data Science", color: "text-primary", bg: "bg-primary/10",
      stats: [{ name: "Python", count: "1 projects" }, { name: "AI / Computer Vision", count: "1 projects" }]
    },
    { 
      icon: Smartphone, title: "Mobile & Interactive", color: "text-accent", bg: "bg-accent/10",
      stats: [{ name: "Mobile App", count: "2 projects" }, { name: "Game", count: "2 projects" }]
    },
    { 
      icon: Lightbulb, title: "Strategy & Creative", color: "text-primary", bg: "bg-primary/10",
      stats: [{ name: "Ideas(ppt)", count: "1 projects" }, { name: "VideoGraphy", count: "0 projects" }, { name: "Story Writing", count: "0 projects" }, { name: "Others", count: "" }]
    }
  ]

  return (
    <div ref={containerRef} className="min-h-screen bg-mesh text-foreground selection:bg-primary/30 pb-32">
      <Navigation />
      
      {/* 1. CUSTOM EXACT HERO CARD WITH MOVING LIGHTS & FIXED SIZE */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 md:px-12 flex justify-center items-center w-full min-h-[85vh]">
        
        {/* The Animated Glowing Border Wrapper */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0, backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ 
            opacity: { duration: 0.6, ease: "easeOut" },
            y: { duration: 0.6, ease: "easeOut" },
            backgroundPosition: { duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "linear" }
          }}
          style={{ backgroundSize: "200% 200%" }}
          className="relative w-full max-w-[1050px] rounded-[1.5rem] p-[2px] bg-gradient-to-r from-green-400 via-[#a855f7] to-[#06b6d4] shadow-[0_0_30px_rgba(168,85,247,0.2)]"
        >
          {/* Inner Card Container - LOCKED HEIGHT */}
          <div className="flex flex-col md:flex-row bg-[#0B1120] rounded-[calc(1.5rem-2px)] overflow-hidden md:h-[420px]">
            
            {/* ----------------------------------------------------------- */}
            {/* LEFT COLUMN: YOUR INTEGRATED HTML/CSS/JS ORIGINAL PORTFOLIO */}
            {/* ----------------------------------------------------------- */}
            <div className="md:w-[42%] h-[350px] md:h-full relative border-b md:border-b-0 md:border-r border-white/5 shrink-0 bg-[#080d15] overflow-hidden group">
              
              {/* The Live Interactive Particle Background */}
              <ParticleBackground />

              {/* The Original Content Overlay */}
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center p-4 pointer-events-none">
                <img 
                  src="project image/Profile_Pic.jpeg" 
                  alt="Profile pic" 
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full border-[3px] border-[#0a0f18] mb-3 transition-transform duration-500 group-hover:scale-105 pointer-events-auto"
                  // Applying the exact box-shadow from your original CSS
                  style={{ boxShadow: "10px 10px 20px #5b5d66, -10px -10px 20px #003b59" }} 
                />
                
                <h1 className="text-xl md:text-2xl font-semibold tracking-wide text-white mb-1 pointer-events-auto" style={{ fontFamily: "'Roboto', sans-serif" }}>
                  Gnanadeep Gumpula
                </h1>
                
                <h2 className="text-sm md:text-[1.1rem] font-light text-white mb-4 flex items-center pointer-events-auto">
                  I'm a&nbsp;
                  {/* The Live Typing Effect */}
                  <span className="border-r-[2px] border-[#666] pr-1">{text}</span>
                </h2>
                
                <hr className="w-[50%] border-t border-black mb-4 pointer-events-auto" />
                
                <div className="flex items-center gap-5 pointer-events-auto">
                  <a href="https://www.linkedin.com/in/gnanadeep-gumpula-9bb12b309" target="_blank" rel="noreferrer" className="text-[#beafaf] hover:text-white transition-colors hover:scale-110">
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a href="https://github.com/GnanadeepGumpula" target="_blank" rel="noreferrer" className="text-[#beafaf] hover:text-white transition-colors hover:scale-110">
                    <Github className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* ----------------------------------------------------------- */}
            {/* RIGHT COLUMN: THE NEW STUDIO DETAILS                        */}
            {/* ----------------------------------------------------------- */}
            <div className="md:w-[58%] p-6 sm:p-8 md:p-10 flex flex-col justify-center bg-[#090E17] h-full">
              
              {/* Top Badges */}
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">
                  <Sparkles className="w-3 h-3" />
                  <span className="text-[10px] font-bold tracking-widest uppercase">My Self GNANADEEP GUMPULA</span>
                </div>
                
                {/* Animated Button Border */}
                <motion.button 
                  onClick={triggerCelebration}
                  animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  style={{ backgroundSize: "200% 200%" }}
                  className="p-[1.5px] rounded-full bg-gradient-to-r from-green-400 via-[#a855f7] to-[#06b6d4] transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-primary/20 shrink-0"
                >
                  <div className="px-3 py-1 rounded-full bg-[#090E17] text-white text-[10px] font-bold whitespace-nowrap">
                    Welcome to My Studio
                  </div>
                </motion.button>
              </div>

              {/* Precise Sized Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase leading-[1.1] tracking-tight mb-3">
                <span className="text-white">DIGITAL</span><br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#06b6d4]">ARCHITECTURE.</span>
              </h1>

              {/* Description */}
              <p className="text-sm text-gray-400 font-light leading-relaxed mb-5 max-w-[90%]">
                Architecting high-performance web platforms, intelligent machine learning pipelines, and scalable enterprise infrastructure.
              </p>

              {/* Tag List */}
              <div className="flex flex-wrap gap-2 mb-6">
                {["node.js", "next.js", "express.js", "react", "TypeScript", "Tailwind CSS","MongoDB", "supabase", "Sql", "AWS", "GCP", "Azure", "Digital Ocean", "Vercel", "video"].map((tech, index) => (
                  <span key={index} className="px-3 py-1 rounded-full bg-white/10 text-[10px] font-semibold text-gray-200 whitespace-nowrap">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 w-full mt-auto">
                <Link 
                  href="https://gnanadeepgumpula.vercel.app" 
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white rounded-lg font-bold text-sm transition-all duration-300 shadow-lg shadow-purple-500/20"
                >
                  <ExternalLink className="w-4 h-4" />
                  Personal Portfolio page
                </Link>

                <Link 
                  href="/contact" 
                  className="group relative flex-shrink-0 inline-flex items-center justify-center w-12 h-12 rounded-full bg-transparent border border-white/20 hover:border-[#06b6d4] transition-colors duration-300 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-[#06b6d4]/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  <div className="flex flex-col items-center z-10">
                    <span className="text-[8px] font-bold uppercase tracking-wider text-white group-hover:text-[#06b6d4] transition-colors">Start</span>
                    <ArrowUpRight className="w-3 h-3 text-gray-400 group-hover:text-[#06b6d4] transition-colors" />
                  </div>
                </Link>
              </div>

            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. STICKY SCROLL: The Archive Showcase */}
      <section className="relative px-6 md:px-12 max-w-7xl mx-auto pt-16">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* The Sticky Left Column */}
          <div className="lg:w-1/3 lg:sticky lg:top-40 z-20">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">Selected <br/>Archive.</h2>
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-10">
              A curated selection of recent deployments, ranging from complex full-stack platforms to specialized machine learning models.
            </p>
            <Link 
              href="/projects" 
              className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-foreground hover:text-primary transition-colors group"
            >
              View All Works
              <span className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>

          {/* The Scrolling Right Column */}
          <div className="lg:w-2/3 flex flex-col gap-24 lg:gap-40">
            {recentProjects.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="group flex flex-col"
              >
                <Link href={`/projects/${project.id}`} className="relative w-full aspect-[4/3] rounded-[2.5rem] overflow-hidden bg-secondary/20 mb-8 border border-border/30 shadow-2xl shadow-primary/5 block">
                  <img src={project.image || "/placeholder.svg"} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60" />
                  
                  {/* Floating Action Button inside image */}
                  <div className="absolute bottom-8 right-8 w-16 h-16 bg-background/90 backdrop-blur-xl rounded-full flex items-center justify-center scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 shadow-2xl border border-border/50">
                    <ArrowUpRight className="w-6 h-6 text-primary" />
                  </div>
                </Link>
                
                <div className="px-2">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-bold text-primary tracking-widest uppercase">{project.category}</span>
                    <span className="text-xs font-bold text-muted-foreground">{project.year}</span>
                  </div>
                  <h3 className="text-4xl font-bold tracking-tight mb-4 group-hover:text-primary transition-colors duration-300">{project.title}</h3>
                  <p className="text-lg text-muted-foreground font-light mb-6 line-clamp-2">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="px-4 py-1.5 rounded-full border border-border/50 bg-secondary/30 text-xs font-bold text-muted-foreground tracking-wide">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STICKY SCROLL: Capabilities */}
      <section className="relative px-6 md:px-12 max-w-7xl mx-auto pt-40 pb-24 border-t border-border/30 mt-32">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* The Sticky Left Column */}
          <div className="lg:w-1/3 lg:sticky lg:top-40 z-20">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">Core <br/>Capabilities.</h2>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              Comprehensive technical expertise across the modern development stack, backed by measurable project experience.
            </p>
          </div>

          {/* The Scrolling Right Column */}
          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-8 lg:gap-8">
            {coreCapabilities.map((skill, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-card/40 backdrop-blur-2xl border border-border/50 p-8 rounded-[2rem] shadow-xl shadow-primary/5 hover:-translate-y-2 transition-transform duration-500"
              >
                <div className={`w-12 h-12 ${skill.bg} rounded-xl flex items-center justify-center mb-6`}>
                  <skill.icon className={`w-6 h-6 ${skill.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-6">{skill.title}</h3>
                
                <div className="space-y-3">
                  {skill.stats.map((stat, index) => (
                    <div key={index} className="flex items-center justify-between border-b border-border/30 pb-2 last:border-0 last:pb-0">
                      <span className="text-sm font-medium text-foreground">{stat.name}</span>
                      {stat.count && (
                        <span className="text-xs font-bold text-muted-foreground bg-secondary/50 px-2 py-1 rounded-md">
                          {stat.count}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Massive Footer CTA */}
      <section className="pt-24 px-6 md:px-12 max-w-7xl mx-auto text-center">
        <div className="bg-primary/5 border border-border/30 rounded-[3rem] py-32 px-6 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-mesh opacity-50 mix-blend-overlay" />
          <h2 className="text-5xl sm:text-7xl font-black tracking-tighter mb-8 relative z-10">Ready to initiate?</h2>
          <Link 
            href="/contact" 
            className="relative z-10 inline-flex items-center gap-3 px-10 py-5 rounded-full bg-foreground text-background font-bold text-lg hover:scale-105 transition-transform shadow-2xl"
          >
            Start the Conversation <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}