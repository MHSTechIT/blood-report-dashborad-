import { formatRiskLevel } from '../utils/formatters'

const riskColors = {
  LOW: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  LOW_MODERATE: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  MODERATE: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  HIGH: 'bg-red-500/10 text-red-400 border-red-500/20',
  'N/A': 'bg-slate-500/10 text-slate-400 border-slate-500/20',
}

export default function StatusBadge({ risk }) {
  const colorClass = riskColors[risk] || riskColors['N/A']

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClass}`}>
      {formatRiskLevel(risk)}
    </span>
  )
}
