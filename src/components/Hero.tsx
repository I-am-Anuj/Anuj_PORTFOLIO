import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './ui/icons'
import MagneticButton from './ui/MagneticButton'
import BootTerminal from './ui/BootTerminal'
import SystemTrace from './ui/SystemTrace'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden schematic-bg"
    >
      <div className="absolute inset-0 bg-radial-fade pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-obsidian-950 pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-slate-border px-3.5 py-1.5 mb-8 font-mono text-[11.5px] text-ink-dim"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber" />
              </span>
              Open to Software Engineering Internships & Full-Time Roles
            </motion.div>

            <motion.h1
              variants={item}
              className="font-display text-[2.6rem] leading-[1.06] sm:text-6xl md:text-[4.2rem] font-semibold tracking-tight text-ink"
            >
              Java backend engineering,
              <br />
              built for <span className="text-amber">real-world</span>
              <br />
              systems.
            </motion.h1>

            <motion.p variants={item} className="mt-7 max-w-md text-[16.5px] leading-relaxed text-ink-dim">
              I'm Anuj — a Java developer and MCA student at NIT Raipur focused on building
              reliable backend systems with Spring Boot, REST APIs, PostgreSQL, WebSockets,
              and scalable architecture.
            </motion.p>

            <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton href="#work">
                Explore My Work <ArrowUpRight size={16} />
              </MagneticButton>
              <MagneticButton href="#contact" variant="ghost">
                Let's Connect
              </MagneticButton>
            </motion.div>

            <motion.div variants={item} className="mt-12 flex items-center gap-6">
              <a
                href="https://github.com/I-am-Anuj"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-[13.5px] text-ink-faint hover:text-ink transition-colors duration-200"
              >
                <GithubIcon size={15} /> github.com/I-am-Anuj
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5"
          >
            <BootTerminal />
            <div className="glass-panel px-6 py-6">
              <SystemTrace />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
