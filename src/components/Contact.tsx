import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { GithubIcon } from './ui/icons'
import SectionHeading from './ui/SectionHeading'
import MagneticButton from './ui/MagneticButton'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:freesubscribe897@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="py-24 md:py-32 border-t border-slate-border">
      <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something that holds up."
            description="Open to software engineering internships and roles where I can learn, ship and solve real backend problems."
          />
          <div className="mt-10 flex flex-col gap-4">
            <a
              href="mailto:freesubscribe897@gmail.com"
              className="flex items-center gap-3 text-[14.5px] text-ink-dim hover:text-amber transition-colors duration-200"
            >
              <Mail size={16} /> freesubscribe897@gmail.com
            </a>
            <a
              href="https://github.com/I-am-Anuj"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-[14.5px] text-ink-dim hover:text-cyan transition-colors duration-200"
            >
              <GithubIcon size={16} /> github.com/I-am-Anuj
            </a>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onSubmit={handleSubmit}
          className="glass-panel p-7 space-y-5"
        >
          <div className="flex items-center gap-2 pb-4 mb-1 border-b border-slate-border font-mono text-[11px] text-ink-faint">
            <span className="w-2 h-2 rounded-full bg-amber" /> new_message.sh
          </div>
          <div>
            <label htmlFor="name" className="block font-mono text-[11.5px] text-ink-dim mb-2">
              name
            </label>
            <input
              id="name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-obsidian-900 border border-slate-border rounded-lg px-4 py-3 text-sm text-ink focus:border-cyan/60 outline-none transition-colors duration-200"
            />
          </div>
          <div>
            <label htmlFor="email" className="block font-mono text-[11.5px] text-ink-dim mb-2">
              email
            </label>
            <input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-obsidian-900 border border-slate-border rounded-lg px-4 py-3 text-sm text-ink focus:border-cyan/60 outline-none transition-colors duration-200"
            />
          </div>
          <div>
            <label htmlFor="message" className="block font-mono text-[11.5px] text-ink-dim mb-2">
              message
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-obsidian-900 border border-slate-border rounded-lg px-4 py-3 text-sm text-ink focus:border-cyan/60 outline-none transition-colors duration-200 resize-none"
            />
          </div>
          <MagneticButton className="w-full justify-center">Send message</MagneticButton>
        </motion.form>
      </div>
    </section>
  )
}
