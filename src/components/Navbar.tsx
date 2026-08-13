import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, TerminalSquare, FileText } from 'lucide-react'
import { LinkedinIcon, LeetcodeIcon } from './ui/icons'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

const LINKEDIN_URL = 'https://www.linkedin.com/in/anuj-codes/'
const LEETCODE_URL = 'https://leetcode.com/u/anuj_is_coding__/'
const RESUME_URL = 'https://drive.google.com/file/d/1DDkEUgFElVEU0AE3cB593AnLIJfjTnB7/view?usp=sharing'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-obsidian-950/80 backdrop-blur-xl border-b border-slate-border' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 h-[68px] flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-mono text-[15px] text-ink">
          <TerminalSquare size={16} className="text-amber" strokeWidth={1.8} />
          Anuj<span className="text-cyan">.dev</span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative px-4 py-2 text-sm text-ink-dim hover:text-ink transition-colors duration-200 group"
            >
              {link.label}
              <span className="absolute left-4 right-4 bottom-1.5 h-px bg-amber scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200" />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-border text-ink-dim hover:text-cyan hover:border-cyan/50 transition-colors duration-200"
          >
            <LinkedinIcon size={15} />
          </a>
          <a
            href={LEETCODE_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode"
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-border text-ink-dim hover:text-amber hover:border-amber/50 transition-colors duration-200"
          >
            <LeetcodeIcon size={15} />
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full border border-slate-borderStrong px-5 py-2 text-sm font-medium text-ink hover:border-amber/60 hover:text-amber transition-colors duration-200"
          >
            <FileText size={14} /> Resume
          </a>
          <a
            href="#contact"
            className="rounded-full border border-slate-borderStrong px-5 py-2 text-sm font-medium text-ink hover:border-cyan/60 hover:text-cyan transition-colors duration-200"
          >
            Let's talk
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg border border-slate-border text-ink"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="md:hidden border-t border-slate-border bg-obsidian-950/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-[15px] text-ink-dim border-b border-slate-border last:border-none"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="py-3 text-[15px] text-ink-dim border-b border-slate-border"
              >
                LinkedIn
              </a>
              <a
                href={LEETCODE_URL}
                target="_blank"
                rel="noreferrer"
                className="py-3 text-[15px] text-ink-dim border-b border-slate-border"
              >
                LeetCode
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="py-3 text-[15px] text-amber font-medium"
              >
                Resume
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
