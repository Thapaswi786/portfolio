'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, School, MapPin, Calendar } from 'lucide-react'
import { education } from '@/data/experience'

export function Education() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })

  return (
    <section id="education" className="relative py-24 px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-secondary/5 blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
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
            Education
          </motion.span>
          <h2 className="text-4xl font-bold text-foreground sm:text-5xl">
            Academic <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        {/* Education Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-secondary via-primary to-accent md:left-1/2 md:-translate-x-1/2" />

          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative mb-12 pl-16 md:pl-0"
            >
              {/* Timeline Dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.4, delay: index * 0.2 + 0.2 }}
                className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border-4 border-background bg-gradient-to-br from-secondary to-primary md:left-1/2 md:-translate-x-1/2"
              >
                {edu.icon === 'GraduationCap' ? (
                  <GraduationCap className="h-6 w-6 text-white" />
                ) : (
                  <School className="h-6 w-6 text-white" />
                )}
              </motion.div>

              {/* Content Card */}
              <div
                className={`md:w-[calc(50%-2rem)] ${
                  index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-secondary/50 hover:shadow-xl hover:shadow-secondary/10"
                >
                  {/* Duration Badge */}
                  <div className="mb-4 flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-secondary" />
                    <span className="text-sm font-medium text-secondary">
                      {edu.duration}
                    </span>
                  </div>

                  <h3 className="mb-2 text-xl font-bold text-foreground">
                    {edu.degree}
                  </h3>

                  <div className="mb-4 flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{edu.institution}</span>
                  </div>

                  {/* Grade */}
                  <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-secondary/20 to-primary/20 px-4 py-2">
                    <span className="text-sm font-medium text-foreground">
                      {edu.grade}
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
