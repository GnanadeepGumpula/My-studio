"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Home, FolderGit2, User, Mail, Github } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Projects", href: "/projects", icon: FolderGit2 },
  { name: "About", href: "/about", icon: User },
  { name: "Contact", href: "/contact", icon: Mail },
]

export function Navigation() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* DESKTOP NAVIGATION */}
      <nav
        className={cn(
          "hidden md:flex fixed top-0 w-full z-50 transition-all duration-500 justify-center",
          scrolled ? "py-4" : "py-6"
        )}
      >
        <div className={cn(
          "flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 w-full max-w-5xl",
          scrolled 
            ? "bg-background/70 backdrop-blur-xl border border-border/50 shadow-2xl shadow-primary/5" 
            : "bg-transparent border border-transparent"
        )}>
          
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="hidden lg:block overflow-hidden">
              <h1 className="text-sm font-bold leading-tight">Gnanadeep.studio</h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Developer</p>
            </div>
          </Link>

          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link 
                  key={item.name} 
                  href={item.href} 
                  className={cn(
                    "relative px-4 py-2 rounded-full text-sm font-medium transition-colors z-10",
                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span className="relative z-10">{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="desktop-active"
                      className="absolute inset-0 bg-primary/10 rounded-full -z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" asChild className="rounded-full hover:bg-primary/10 hover:text-primary transition-colors">
              <Link href="https://github.com/GnanadeepGumpula" target="_blank">
                <Github className="h-4 w-4" />
                <span className="sr-only">GitHub</span>
              </Link>
            </Button>
            <ThemeToggle />
            <Button size="sm" asChild className="rounded-full px-6 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
              <Link href="/contact">Let's Talk</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      <nav className="md:hidden fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold text-xs">GG</span>
            </div>
            <div>
              <h1 className="text-sm font-bold leading-none">Gnanadeep</h1>
            </div>
          </Link>
          <ThemeToggle />
        </div>
      </nav>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe">
        <div className="bg-background/85 backdrop-blur-xl border-t border-border/50 flex justify-around items-center p-2 px-4 shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.1)]">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "relative flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 w-16",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className={cn("w-5 h-5 transition-transform duration-300", isActive && "scale-110 -translate-y-1")} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-medium tracking-wide">{item.name}</span>
                {isActive && (
                   <motion.div
                   layoutId="mobile-active"
                   className="absolute bottom-1 w-1 h-1 rounded-full bg-primary"
                   transition={{ type: "spring", stiffness: 300, damping: 25 }}
                 />
                )}
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}