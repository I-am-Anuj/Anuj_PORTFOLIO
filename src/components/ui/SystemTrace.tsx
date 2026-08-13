import { motion } from 'framer-motion'

const NODES = [
  { label: 'CLIENT', x: 40 },
  { label: 'API', x: 180 },
  { label: 'SERVICE', x: 320 },
  { label: 'DATABASE', x: 460 },
]

export default function SystemTrace() {
  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 500 90"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Schematic diagram of a request tracing from client through gateway and service to database"
      >
        <line x1="40" y1="45" x2="460" y2="45" stroke="#22222e" strokeWidth="1.5" />
        <motion.line
          x1="40"
          y1="45"
          x2="460"
          y2="45"
          stroke="#33e6d8"
          strokeWidth="1.5"
          strokeDasharray="6 10"
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: -160 }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          opacity={0.7}
        />
        {NODES.map((node, i) => (
          <g key={node.label}>
            <motion.circle
              cx={node.x}
              cy={45}
              r={5}
              fill="#07070a"
              stroke="#f5a524"
              strokeWidth="1.5"
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.35, ease: 'easeInOut' }}
              style={{ transformOrigin: `${node.x}px 45px` }}
            />
            <text
              x={node.x}
              y={72}
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9"
              letterSpacing="0.05em"
              fill="#63636f"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}
