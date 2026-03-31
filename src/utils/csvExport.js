import { formatNumber, formatDate, formatRiskLevel } from './formatters'

function escapeCSV(value) {
  if (value === null || value === undefined) return ''
  const str = String(value)
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function exportToCSV(bookings, filename = 'blood-report-data.csv') {
  const headers = [
    'Full Name', 'Phone', 'Test Panel', 'Preferred Date', 'Time Slot',
    'Risk Level', 'HbA1c', 'Fasting Glucose', 'Age', 'Gender',
    'Location', 'Address', 'Pincode', 'Booked At'
  ]

  const rows = bookings.map(b => [
    escapeCSV(b.full_name),
    escapeCSV(b.mobile),
    escapeCSV(b.test_panel),
    escapeCSV(formatDate(b.preferred_date)),
    escapeCSV(b.time_slot),
    escapeCSV(formatRiskLevel(b.risk_level)),
    escapeCSV(formatNumber(b.user_profiles?.hba1c)),
    escapeCSV(formatNumber(b.user_profiles?.fasting_glucose)),
    escapeCSV(b.user_profiles?.age ?? 'N/A'),
    escapeCSV(b.user_profiles?.gender ?? 'N/A'),
    escapeCSV(b.user_profiles?.location ?? 'N/A'),
    escapeCSV(b.address),
    escapeCSV(b.pincode),
    escapeCSV(formatDate(b.created_at)),
  ])

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
