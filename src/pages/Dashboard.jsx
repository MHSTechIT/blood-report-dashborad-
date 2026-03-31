import { useState } from 'react'
import { Activity, RefreshCw } from 'lucide-react'
import { useDebounce } from '../hooks/useDebounce'
import { useBookings } from '../hooks/useBookings'
import DashboardFilters from '../components/DashboardFilters'
import BookingsTable from '../components/BookingsTable'
import Pagination from '../components/Pagination'
import ExportCSV from '../components/ExportCSV'

const PAGE_SIZE = 20

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('')
  const [dateRange, setDateRange] = useState({ from: '', to: '' })
  const [sortConfig, setSortConfig] = useState({ column: 'created_at', direction: 'desc' })
  const [currentPage, setCurrentPage] = useState(1)

  const debouncedSearch = useDebounce(searchTerm, 300)

  const { data, totalCount, loading, error, refetch } = useBookings({
    searchTerm: debouncedSearch,
    dateRange,
    sortConfig,
    currentPage,
  })

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE))

  const handleSearchChange = (value) => { setSearchTerm(value); setCurrentPage(1) }
  const handleDateChange = (range) => { setDateRange(range); setCurrentPage(1) }

  const handleSort = (column) => {
    setSortConfig(prev => ({
      column,
      direction: prev.column === column && prev.direction === 'asc' ? 'desc' : 'asc',
    }))
    setCurrentPage(1)
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
            <Activity className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">MHS Blood Report</h1>
            <p className="text-sm text-slate-400">
              {totalCount} total booking{totalCount !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ExportCSV bookings={data} />
          <button
            onClick={refetch}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white hover:bg-slate-700 disabled:opacity-40 transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
          Error loading data: {error}
        </div>
      )}

      <DashboardFilters
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        dateRange={dateRange}
        onDateChange={handleDateChange}
      />

      <BookingsTable
        bookings={data}
        sortConfig={sortConfig}
        onSort={handleSort}
        loading={loading}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={totalCount}
        onPageChange={setCurrentPage}
      />

      <p className="text-xs text-slate-600 mt-4 text-center">
        Auto-refreshes every 30 seconds
      </p>
    </div>
  )
}
