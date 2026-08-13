import { motion } from 'framer-motion'
import { Layers, GitBranch, Cpu, Database } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

const PRINCIPLES = [
  {
    icon: Cpu,
    title: 'Fundamentals first',
    body: 'DSA, OOP, DBMS and networking — the foundations behind every reliable system.',
  },
  {
    icon: Layers,
    title: 'Backend by design',
    body: 'Java, Spring Boot, REST APIs and clean service boundaries built with maintainability in mind.',
  },
  {
    icon: Database,
    title: 'Data matters',
    body: 'Schema design, indexing and efficient queries — because good backend systems depend on good data decisions.',
  },
  {
    icon: GitBranch,
    title: 'Build end-to-end',
    body: 'From API design to database integration and frontend interaction, I care about the complete system.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 border-t border-slate-border">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="How I Engineer"
          title={
            <>
              Strong fundamentals. Reliable systems.
              <br /> Thoughtful engineering.
            </>
          }
          description="I focus on understanding what happens beneath the interface — how requests flow through a system, how data is stored and accessed, and how clean architecture makes software easier to maintain and scale."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-border rounded-2xl overflow-hidden border border-slate-border">
          {PRINCIPLES.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-obsidian-900 p-7 hover:bg-obsidian-800 transition-colors duration-300"
            >
              <p.icon size={20} strokeWidth={1.6} className="text-cyan" />
              <h3 className="mt-5 font-display text-[17px] font-semibold text-ink">{p.title}</h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-dim">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
