'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Code2,
  Coffee,
  FileCode,
  Code,
  Palette,
  Wind,
  Server,
  Zap,
  Share2,
  Database,
  Table,
  Cloud,
  GitBranch,
  Box,
  Network,
} from 'lucide-react'
import { GithubIcon } from './icons'
import { skills, skillCategories } from '@/data/skills'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  Coffee,
  FileCode,
  Atom: Code2,
  Code,
  Palette,
  Wind,
  Server,
  Zap,
  Share2,
  Database,
  Table,
  Cloud,
  GitBranch,
  Github: GithubIcon,
  Box,
  Network,
}

export function Skills() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })

  return (
    <section id="skills" className="relative py-24 px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-secondary/5 blur-3xl" />
        <div className="absolute left-0 bottom-1/4 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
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
            className="mb-4 inline-block rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1 text-sm text-secondary"
          >
            Technical Skills
          </motion.span>
          <h2 className="text-4xl font-bold text-foreground sm:text-5xl">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="space-y-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="mb-4 text-lg font-semibold text-foreground">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills[category.key as keyof typeof skills].map(
                  (skill, skillIndex) => {
                    const IconComponent = iconMap[skill.icon] || Code2
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{
                          duration: 0.4,
                          delay: categoryIndex * 0.1 + skillIndex * 0.05,
                        }}
                        whileHover={{
                          scale: 1.05,
                          y: -5,
                        }}
                        className="group relative"
                      >
                        <div
                          className={`flex items-center gap-2 rounded-xl border border-border bg-card/50 px-4 py-3 backdrop-blur-sm transition-all hover:border-transparent hover:shadow-lg`}
                          style={{
                            boxShadow: 'none',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = `0 10px 30px -10px rgba(59, 130, 246, 0.3)`
                            e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = 'none'
                            e.currentTarget.style.borderColor = ''
                          }}
                        >
                          <div
                            className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${category.color}`}
                          >
                            <IconComponent className="h-4 w-4 text-white" />
                          </div>
                          <span className="font-medium text-foreground">
                            {skill.name}
                          </span>
                        </div>
                      </motion.div>
                    )
                  }
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 rounded-2xl border border-border bg-card/30 p-8 backdrop-blur-sm"
        >
          <h3 className="mb-6 text-center text-lg font-semibold text-foreground">
            Additional Technologies & Concepts
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'JWT Authentication',
              'Context API',
              'Axios',
              'bcrypt',
              'Responsive Design',
              'REST APIs',
              'Spring Boot',
              'Design Thinking',
              'Problem Solving',
              'Agile Methodology',
            ].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.9 + index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="rounded-full border border-border bg-muted/50 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
