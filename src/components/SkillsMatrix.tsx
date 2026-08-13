import { motion } from 'framer-motion'
import SectionHeading from './ui/SectionHeading'

const GROUPS = [
  {
    label: 'Backend',
    color: 'amber' as const,
    skills: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'WebSockets', 'JDBC'],
  },
  {
    label: 'Frontend',
    color: 'cyan' as const,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Thymeleaf'],
  },
  {
    label: 'Data & Tools',
    color: 'amber' as const,
    skills: ['MySQL', 'PostgreSQL', 'Git', 'GitHub', 'Docker', 'Postman', 'IntelliJ IDEA', 'Visual Studio Code'],
  },
  {
    label: 'Computer Science',
    color: 'cyan' as const,
    skills: [
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'Computer Networks',
      'Operating Systems',
      'Software Engineering',
      'Design Patterns',
      'SOLID Principles',
      'System Design',
      'API Design',
      'Database Design',
      'Caching',
      'Scalability',
    ],
  },
]

export default function SkillsMatrix() {
  return (
    <section id="skills" className="py-24 md:py-32 border-t border-slate-border">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills Matrix"
          title="Technologies, tools, and concepts I build with."
        />

        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {GROUPS.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: gi * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel p-7"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    group.color === 'amber' ? 'bg-amber' : 'bg-cyan'
                  }`}
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                  {group.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`text-[13px] px-3.5 py-2 rounded-lg border border-slate-border text-ink-dim transition-all duration-200 hover:-translate-y-0.5 ${
                      group.color === 'amber'
                        ? 'hover:border-amber/50 hover:text-amber'
                        : 'hover:border-cyan/50 hover:text-cyan'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
