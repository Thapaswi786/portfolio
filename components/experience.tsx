'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, Calendar, Code, Terminal } from 'lucide-react'
import { experiences, codingProfiles } from '@/data/experience'

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })

  return (
    <section id="experience" className="relative py-24 px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute left-0 bottom-1/3 h-96 w-96 rounded-full bg-secondary/5 blur-3xl" />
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
            className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-sm text-primary"
          >
            Experience
          </motion.span>
          <h2 className="text-4xl font-bold text-foreground sm:text-5xl">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent md:left-1/2 md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative mb-12 pl-8 md:w-1/2 md:pl-0 ${
                index % 2 === 0
                  ? 'md:pr-12 md:text-right'
                  : 'md:ml-auto md:pl-12 md:text-left'
              }`}
            >
              {/* Timeline Dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.4, delay: index * 0.2 + 0.2 }}
                className={`absolute top-0 flex h-10 w-10 items-center justify-center rounded-full border-4 border-background bg-gradient-to-br from-primary to-secondary ${
                  index % 2 === 0
                    ? 'left-0 -translate-x-1/2 md:left-auto md:right-0 md:translate-x-1/2'
                    : 'left-0 -translate-x-1/2 md:left-0 md:-translate-x-1/2'
                }`}
              >
                <Briefcase className="h-5 w-5 text-white" />
              </motion.div>

              {/* Content Card */}
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                className="rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
              >
                <div
                  className={`mb-4 flex items-center gap-2 ${
                    index % 2 === 0 ? 'md:justify-end' : ''
                  }`}
                >
                  <Calendar className="h-4 w-4 text-primary" />
                  <span className="text-sm text-primary">{exp.duration}</span>
                </div>

                <h3 className="mb-2 text-xl font-bold text-foreground">
                  {exp.title}
                </h3>
                <p className="mb-4 text-muted-foreground">{exp.company}</p>
                <p className="text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>

                {/* Tech Stack */}
                <div
                  className={`mt-4 flex flex-wrap gap-2 ${
                    index % 2 === 0 ? 'md:justify-end' : ''
                  }`}
                >
                  {exp.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-muted/50 px-3 py-1 text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Coding Profiles Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20"
        >
          <h3 className="mb-8 text-center text-2xl font-bold text-foreground">
            Coding <span className="gradient-text">Profiles</span>
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            {codingProfiles.map((profile, index) => (
              <motion.a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
              >
                {/* Gradient Accent */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${profile.color}`}
                />

                <div className="flex items-start justify-between">
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${profile.color}`}
                      >
                        {profile.icon === 'Code' ? (
                          <Code className="h-6 w-6 text-white" />
                        ) : (
                          <Terminal className="h-6 w-6 text-white" />
                        )}
                      </div>
                      <h4 className="text-xl font-bold text-foreground">
                        {profile.platform}
                      </h4>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-3xl font-bold gradient-text">
                          {profile.stats.problems}
                        </span>
                        <span className="text-muted-foreground">
                          Problems Solved
                        </span>
                      </div>
                      {profile.stats.rating && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>Rating: {profile.stats.rating}</span>
                          {profile.stats.rank && (
                            <>
                              <span className="text-border">|</span>
                              <span>Rank: {profile.stats.rank}</span>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="text-muted-foreground transition-colors group-hover:text-primary"
                  >
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </motion.div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
