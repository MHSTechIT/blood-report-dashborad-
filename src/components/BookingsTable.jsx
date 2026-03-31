import { Link } from 'react-router-dom'
import { ArrowUpDown, ArrowUp, ArrowDown, Eye } from 'lucide-react'
import { formatDate, formatDateTime } from '../utils/formatters'

const columns = [
  { key: 'full_name', label: 'Full Name', sortable: true },
  { key: 'mobile', label: 'Mobile', sortable: false },
  { key: 'address', label: 'Address', sortable: false },
  { key: 'pincode', label: 'Pincode', sortable: false },
  { key: 'preferred_date', label: 'Preferred Date', sortable: true },
  { key: 'time_slot', label: 'Time Slot', sortable: true },
  { key: 'test_panel', label: 'Test Panel', sortable: false },
  { key: 'created_at', label: 'Booked At', sortable: true },
]

function SortIcon({ column, sortConfig }) {
  if (sortConfig.column !== column) return <ArrowUpDown className="w-3.5 h-3.5 text-slate-600" />
  return sortConfig.direction === 'asc'
    ? <ArrowUp className="w-3.5 h-3.5 text-emerald-400" />
    : <ArrowDown className="w-3.5 h-3.5 text-emerald-400" />
}

export default function BookingsTable({ bookings, sortConfig, onSort, loading }) {
  if (loading) {
    return (
      <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
        <div className="animate-pulse p-8">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 bg-slate-800 rounded mb-3" />
          ))}
        </div>
      </div>
    )
  }

  if (!bookings.length) {
    return (
      <div className="bg-slate-900 rounded-xl border border-slate-800 p-12 text-center">
        <p className="text-slate-400 text-lg">No bookings found</p>
        <p className="text-slate-500 text-sm mt-1">Try adjusting your filters</p>
      </div>
    )
  }

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-800">
              {columns.map(col => (
                <th
                  key={col.key}
                  onClick={() => col.sortable && onSort(col.key)}
                  className={`px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap ${
                    col.sortable ? 'cursor-pointer hover:text-white select-none' : ''
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    {col.sortable && <SortIcon column={col.key} sortConfig={sortConfig} />}
                  </div>
                </th>
              ))}
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {bookings.map(booking => (
              <tr key={booking.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-medium text-white whitespace-nowrap">
                  {booking.full_name || 'N/A'}
                </td>
                <td className="px-4 py-3 text-slate-300 whitespace-nowrap">
                  {booking.mobile || 'N/A'}
                </td>
                <td className="px-4 py-3 text-slate-300 max-w-[200px] truncate">
                  {booking.address || 'N/A'}
                </td>
                <td className="px-4 py-3 text-slate-300 whitespace-nowrap">
                  {booking.pincode || 'N/A'}
                </td>
                <td className="px-4 py-3 text-slate-300 whitespace-nowrap">
                  {formatDate(booking.preferred_date)}
                </td>
                <td className="px-4 py-3 text-slate-300 whitespace-nowrap capitalize">
                  {booking.time_slot || 'N/A'}
                </td>
                <td className="px-4 py-3 text-slate-300 whitespace-nowrap max-w-[220px] truncate">
                  {booking.test_panel || 'N/A'}
                </td>
                <td className="px-4 py-3 text-slate-300 whitespace-nowrap">
                  {formatDateTime(booking.created_at)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <Link
                    to={`/report/${booking.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg text-xs font-medium hover:bg-emerald-500/20 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
