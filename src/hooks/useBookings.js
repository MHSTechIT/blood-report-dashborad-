import { useState, useEffect, useRef, useCallback } from 'react'
import { supabase } from '../lib/supabase'

const PAGE_SIZE = 20

export function useBookings({ searchTerm, dateRange, sortConfig, currentPage }) {
  const [data, setData] = useState([])
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const requestId = useRef(0)

  const fetchData = useCallback(async () => {
    const currentRequestId = ++requestId.current
    setLoading(true)
    setError(null)

    try {
      let query = supabase
        .from('home_test_bookings')
        .select('id, created_at, full_name, mobile, address, pincode, preferred_date, time_slot, test_panel, profile_id', { count: 'exact' })

      if (searchTerm) {
        query = query.or(`full_name.ilike.%${searchTerm}%,mobile.ilike.%${searchTerm}%`)
      }
      if (dateRange.from) query = query.gte('preferred_date', dateRange.from)
      if (dateRange.to)   query = query.lte('preferred_date', dateRange.to)

      const sortableColumns = ['full_name', 'mobile', 'preferred_date', 'time_slot', 'test_panel', 'created_at']
      query = query.order(
        sortableColumns.includes(sortConfig.column) ? sortConfig.column : 'created_at',
        { ascending: sortConfig.direction === 'asc' }
      )

      const from = (currentPage - 1) * PAGE_SIZE
      query = query.range(from, from + PAGE_SIZE - 1)

      const { data: bookings, count, error: queryError } = await query
      if (queryError) throw queryError
      if (currentRequestId !== requestId.current) return

      setData(bookings ?? [])
      setTotalCount(count ?? 0)
    } catch (err) {
      if (currentRequestId === requestId.current) setError(err.message)
    } finally {
      if (currentRequestId === requestId.current) setLoading(false)
    }
  }, [searchTerm, dateRange, sortConfig, currentPage])

  useEffect(() => { fetchData() }, [fetchData])

  useEffect(() => {
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [fetchData])

  return { data, totalCount, loading, error, refetch: fetchData }
}
