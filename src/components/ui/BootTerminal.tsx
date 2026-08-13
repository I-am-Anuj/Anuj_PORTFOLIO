import { useEffect, useState } from 'react'

const LINES = [
  { html: '<span class="text-cyan">$</span> ./gradlew bootRun', delay: 0 },
  { html: '&nbsp;&nbsp;Starting application...', delay: 450 },
  { html: '&nbsp;&nbsp;Loading Spring Boot context&nbsp;&nbsp;<span class="text-amber">✓</span>', delay: 900 },
  { html: '&nbsp;&nbsp;Connecting to PostgreSQL&nbsp;&nbsp;<span class="text-amber">✓</span>', delay: 1350 },
  { html: '&nbsp;&nbsp;REST API <span class="text-cyan">/api/users</span> ready&nbsp;&nbsp;<span class="text-amber">✓</span>', delay: 1800 },
  { html: '&nbsp;&nbsp;WebSocket <span class="text-cyan">/ws</span> ready&nbsp;&nbsp;<span class="text-amber">✓</span>', delay: 2250 },
  { html: '<span class="text-amber">● status: ONLINE</span>', delay: 2700 },
]

export default function BootTerminal() {
  const [visible, setVisible] = useState<number>(0)

  useEffect(() => {
    const timers = LINES.map((_, i) =>
      setTimeout(() => setVisible((v) => Math.max(v, i + 1)), LINES[i].delay)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="glass-panel overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-border">
        <span className="w-2.5 h-2.5 rounded-full bg-slate-borderStrong" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate-borderStrong" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate-borderStrong" />
        <span className="ml-2 font-mono text-[11px] text-ink-faint">backend — build.log</span>
      </div>
      <div className="px-5 py-5 font-mono text-[12.5px] leading-[1.9] min-h-[172px]">
        {LINES.slice(0, visible).map((line, i) => (
          <div
            key={i}
            className="text-ink-dim animate-rise"
            dangerouslySetInnerHTML={{ __html: line.html }}
          />
        ))}
        {visible >= LINES.length && (
          <span className="inline-block w-[7px] h-[14px] bg-amber align-middle animate-blink" />
        )}
      </div>
    </div>
  )
}
