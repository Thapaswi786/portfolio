'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code, Briefcase, Award, BookOpen } from 'lucide-react'

const stats = [
  { icon: Briefcase, label: 'Major Projects', value: 4, suffix: '+' },
  { icon: Code, label: 'LeetCode Problems', value: 120, suffix: '+' },
  { icon: BookOpen, label: 'SkillRack Problems', value: 1152, suffix: '+' },
  { icon: Award, label: 'Certifications', value: 6, suffix: '+' },
]

function AnimatedCounter({
  value,
  suffix = '',
}: {
  value: number
  suffix?: string
}) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const stepValue = value / steps
      let current = 0

      const timer = setInterval(() => {
        current += stepValue
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)

      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })

  return (
    <section id="about" className="relative py-24 px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute right-0 bottom-1/4 h-96 w-96 rounded-full bg-secondary/5 blur-3xl" />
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
            About Me
          </motion.span>
          <h2 className="text-4xl font-bold text-foreground sm:text-5xl">
            Know Me <span className="gradient-text">Better</span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-6 text-2xl font-semibold text-foreground">
              Computer Science Engineering Student
            </h3>
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                I&apos;m a passionate Computer Science Engineering student at Sri
                Eshwar College of Engineering, dedicated to mastering full-stack
                development and creating scalable, impactful applications.
              </p>
              <p>
                My journey in tech is driven by curiosity and a commitment to
                continuous learning. I specialize in the MERN stack, with
                experience in building everything from professional marketplace
                platforms to AI-powered lifestyle applications.
              </p>
              <p>
                Beyond coding, I actively participate in hackathons and coding
                competitions, constantly challenging myself to grow. I believe
                in writing clean, efficient code and creating user experiences
                that make a difference.
              </p>
            </div>

            {/* Quick Info */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-border bg-card/50 p-4 backdrop-blur-sm">
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium text-foreground">Coimbatore,Tamil Nadu, India</p>
              </div>
              <div className="rounded-xl border border-border bg-card/50 p-4 backdrop-blur-sm">
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium text-foreground text-sm">
                  thapaswijayakumar786@gmail.com
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 transition-opacity group-hover:opacity-100" />

                <stat.icon className="mb-4 h-8 w-8 text-primary" />
                <div className="text-4xl font-bold gradient-text">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
