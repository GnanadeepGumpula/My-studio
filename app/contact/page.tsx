"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Send, Mail, MapPin, Sparkles, Github, Linkedin, Twitter, CheckCircle2, X } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { motion, AnimatePresence } from "framer-motion"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [isCollaborateOpen, setIsCollaborateOpen] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false)
      setStatus("success")
      ;(e.target as HTMLFormElement).reset()
    }, 1500)
  }

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isCollaborateOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => { document.body.style.overflow = "unset" }
  }, [isCollaborateOpen])

  return (
    <div className="min-h-screen bg-mesh text-foreground">
      <Navigation />

      <div className="pt-32 pb-24 px-6 sm:px-12 max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Conversational & Info Left Side */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-5 space-y-12"
          >
            {/* Header with Glowing Popup Trigger */}
            <div>
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-medium">Accepting New Clients</span>
                </div>
                
                {/* Glowing Button */}
                <button 
                  onClick={() => setIsCollaborateOpen(true)}
                  className="relative group inline-flex items-center justify-center px-5 py-2 rounded-full overflow-hidden"
                >
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary transition-colors duration-300" />
                  {/* Outer Glow */}
                  <div className="absolute inset-0 opacity-50 group-hover:opacity-100 blur-md bg-primary/50 transition-opacity duration-300" />
                  <span className="relative z-10 text-sm font-semibold text-primary group-hover:text-primary-foreground transition-colors duration-300">
                    Why Collaborate?
                  </span>
                </button>
              </div>
              <h1 className="text-5xl font-bold tracking-tight mb-6">Let's build something brilliant.</h1>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {/* Contact Info Card */}
              <div className="bg-card/40 backdrop-blur-xl border border-border/50 p-6 rounded-3xl shadow-sm">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Email me directly</p>
                      <a href="mailto:gumpulagnanadeep@gmail.com" className="font-semibold hover:text-primary transition-colors text-sm sm:text-base break-all">gumpulagnanadeep@gmail.com</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Location</p>
                      <p className="font-semibold text-sm sm:text-base">Working globally from India</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Follow Me Card */}
              <div className="bg-card/40 backdrop-blur-xl border border-border/50 p-6 rounded-3xl shadow-sm flex flex-col justify-center">
                <h3 className="text-lg font-bold mb-2">Follow Me</h3>
                <p className="text-sm text-muted-foreground mb-6">Connect with me on social media and professional platforms.</p>
                <div className="flex gap-3">
                  <a href="https://github.com/GnanadeepGumpula" target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-secondary/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-medium text-sm border border-border/50">
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                  <a href="https://linkedin.com/in/gnanadeepgumpula" target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-secondary/50 hover:bg-[#0A66C2] hover:text-white transition-all duration-300 font-medium text-sm border border-border/50">
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </a>
                  <a href="#" target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-secondary/50 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 font-medium text-sm border border-border/50">
                    <Twitter className="w-4 h-4" /> Twitter
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Elegant Form Right Side */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7 bg-card/40 backdrop-blur-2xl border border-border/50 p-8 sm:p-12 rounded-[2rem] shadow-2xl shadow-primary/5"
          >
            <div className="mb-10">
              <h2 className="text-3xl font-bold mb-3">Send a Message</h2>
              <p className="text-muted-foreground">Fill out the form below and I'll get back to you as soon as possible.</p>
            </div>

            {/* Tightened the spacing here from space-y-8 to space-y-6 */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                <div className="space-y-3">
                  <label htmlFor="name" className="text-sm font-medium ml-1">Your Name</label>
                  <input 
                    id="name" name="name" required 
                    className="w-full bg-secondary/50 border border-transparent focus:border-primary focus:bg-background rounded-2xl px-5 py-4 outline-none transition-all shadow-sm"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-3">
                  <label htmlFor="email" className="text-sm font-medium ml-1">Email Address</label>
                  <input 
                    id="email" name="email" type="email" required 
                    className="w-full bg-secondary/50 border border-transparent focus:border-primary focus:bg-background rounded-2xl px-5 py-4 outline-none transition-all shadow-sm"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label htmlFor="project" className="text-sm font-medium ml-1">Project Details</label>
                {/* Shrunk the rows from 6 to 4 to balance the columns */}
                <textarea 
                  id="project" name="project" rows={4} required 
                  className="w-full bg-secondary/50 border border-transparent focus:border-primary focus:bg-background rounded-2xl px-5 py-4 outline-none transition-all resize-none shadow-sm"
                  placeholder="Tell me about your business goals and what you want to build..."
                />
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-6">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:scale-105 transition-transform flex items-center justify-center gap-2 disabled:opacity-50 disabled:hover:scale-100 shadow-lg shadow-primary/25"
                >
                  {isSubmitting ? "Sending..." : "Send Message"} 
                  {!isSubmitting && <Send className="w-4 h-4" />}
                </button>

                {status === "success" && <span className="text-green-500 font-medium text-sm flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Message sent successfully!</span>}
                {status === "error" && <span className="text-red-500 font-medium text-sm">Failed to send message.</span>}
                {status === "idle" && <span className="hidden sm:block" />}
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* The Modal / Popup */}
      <AnimatePresence>
        {isCollaborateOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCollaborateOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            
            {/* Modal Content */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
              className="relative w-full max-w-lg bg-card/90 backdrop-blur-2xl border border-border/50 p-8 sm:p-10 rounded-[2.5rem] shadow-2xl z-10"
            >
              <button 
                onClick={() => setIsCollaborateOpen(false)}
                className="absolute top-6 right-6 p-2 bg-secondary/50 hover:bg-secondary rounded-full transition-colors text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-6">
                <Sparkles className="w-7 h-7 text-primary" />
              </div>
              
              <h3 className="text-3xl font-bold mb-4">Let's Collaborate</h3>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology and development. Here is what I can bring to your team:
              </p>
              
              <ul className="space-y-5">
                {[
                  "End-to-End Web & Mobile Development",
                  "Full Stack Architecture & Scaling",
                  "Technical Consulting & Strategy",
                  "Code Reviews & Mentoring"
                ].map((item, i) => (
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + (i * 0.1) }}
                    key={i} 
                    className="flex items-center gap-4 text-base font-medium"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}