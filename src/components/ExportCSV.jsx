import { Download } from 'lucide-react'
import { exportToCSV } from '../utils/csvExport'

export default function ExportCSV({ bookings }) {
  return (
    <button
      onClick={() => exportToCSV(bookings)}
      disabled={!bookings.length}
      className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg text-sm font-medium hover:bg-emerald-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
    >
      <Download className="w-4 h-4" />
      Export CSV
    </button>
  )
}
