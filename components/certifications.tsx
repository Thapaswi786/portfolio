'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Database,
  Table,
  Coffee,
  Code2,
  Network,
  Award,
  Lightbulb,
  Cpu,
  Trophy,
  ExternalLink,
} from 'lucide-react'
import { certifications, achievements } from '@/data/certifications'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Database,
  Table,
  Coffee,
  Code2,
  Network,
  Award,
  Lightbulb,
  Cpu,
  Trophy,
}

export function Certifications() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.1 })

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute left-0 bottom-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div ref={containerRef} className="relative mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-block rounded-full border border-accent/30 bg-accent/10 px-4 py-1 text-sm text-accent"
          >
            Certifications & Achievements
          </motion.span>
          <h2 className="text-4xl font-bold text-foreground sm:text-5xl">
            Credentials & <span className="gradient-text">Recognition</span>
          </h2>
        </motion.div>

        {/* Certifications Grid */}
        <div className="mb-20">
          <h3 className="mb-8 text-2xl font-bold text-foreground">
            Professional <span className="gradient-text">Certifications</span>
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, index) => {
              const IconComponent = iconMap[cert.icon] || Award
              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
                >
                  {/* Gradient Accent */}
                  <div
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${cert.color}`}
                  />

                  {/* Icon */}
                  <div
                    className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${cert.color}`}
                  >
                    <IconComponent className="h-7 w-7 text-white" />
                  </div>

                  {/* Content */}
                  <h4 className="mb-2 text-lg font-semibold text-foreground line-clamp-2">
                    {cert.title}
                  </h4>
                  <p className="mb-3 text-sm text-muted-foreground">
                    {cert.issuer}
                  </p>

                  {/* Year Badge */}
                  <span className="inline-block rounded-full border border-border bg-muted/50 px-3 py-1 text-xs text-muted-foreground">
                    {cert.year}
                  </span>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 transition-opacity group-hover:opacity-100" />
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Achievements Section */}
        <div>
          <h3 className="mb-8 text-2xl font-bold text-foreground">
            Hackathons & <span className="gradient-text">Achievements</span>
          </h3>
          <div className="grid gap-6 md:grid-cols-3">
            {achievements.map((achievement, index) => {
              const IconComponent = iconMap[achievement.icon] || Trophy
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card/80 to-card/40 p-6 backdrop-blur-sm transition-all hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10"
                >
                  {/* Background Pattern */}
                  <div
                    className="absolute inset-0 opacity-5"
                    style={{
                      backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
                      backgroundSize: '20px 20px',
                    }}
                  />

                  {/* Icon */}
                  <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent/20 to-primary/20">
                    <IconComponent className="h-8 w-8 text-accent" />
                  </div>

                  {/* Content */}
                  <h4 className="mb-2 text-xl font-semibold text-foreground">
                    {achievement.title}
                  </h4>
                  <p className="mb-4 text-muted-foreground leading-relaxed">
                    {achievement.description}
                  </p>

                  {/* Year */}
                  <span className="text-sm font-medium text-accent">
                    {achievement.year}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <motion.a
            href="https://linkedin.com/in/thapaswi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 font-medium text-foreground backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-primary/5"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Credentials on LinkedIn
            <ExternalLink className="h-4 w-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
