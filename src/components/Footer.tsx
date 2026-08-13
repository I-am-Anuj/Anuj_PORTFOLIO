import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './ui/icons'

const GITHUB_URL = 'https://github.com/I-am-Anuj'
const LINKEDIN_URL = 'https://www.linkedin.com/in/anuj-codes/'
const LEETCODE_URL = 'https://leetcode.com/u/anuj_is_coding__/'

export default function Footer() {
  return (
    <footer className="border-t border-slate-border py-8">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-[12px] text-ink-faint">
          © 2026 Anuj.dev — All rights reserved.
        </span>
        <div className="flex items-center gap-5">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-ink-faint hover:text-cyan transition-colors duration-200"
          >
            <GithubIcon size={16} />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-ink-faint hover:text-amber transition-colors duration-200"
          >
            <LinkedinIcon size={16} />
          </a>
          <a
            href={LEETCODE_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode"
            className="text-ink-faint hover:text-cyan transition-colors duration-200"
          >
            <LeetcodeIcon size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
