import { useRef, useState, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './ui/icons'
import type { Project } from '../data/projects'

export default function ProjectCard({ project, i }: { project: Project; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMove = (e: MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -6, y: px * 8 })
  }
  const handleLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="[perspective:1200px]"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="group relative h-full rounded-2xl border border-slate-border bg-obsidian-900 p-7 hover:border-cyan/40 transition-colors duration-300"
      >
        <div className="flex items-start justify-between">
          <span className="font-mono text-[11px] text-ink-faint">
            {project.index} / {project.category}
          </span>
          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="w-8 h-8 rounded-full border border-slate-border flex items-center justify-center text-ink-dim hover:text-cyan hover:border-cyan/50 transition-colors duration-200"
              >
                <GithubIcon size={14} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live demo`}
                className="w-8 h-8 rounded-full border border-slate-border flex items-center justify-center text-ink-dim hover:text-amber hover:border-amber/50 transition-colors duration-200"
              >
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>

        <h3 className="mt-5 font-display text-xl font-semibold text-ink group-hover:text-cyan transition-colors duration-300">
          {project.title}
        </h3>
        <p className="mt-3 text-[13.5px] leading-relaxed text-ink-dim">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[10.5px] text-ink-dim border border-slate-border rounded-md px-2.5 py-1"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.article>
  )
}
