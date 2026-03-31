export function formatNumber(value) {
  if (value === null || value === undefined || value === '') return 'N/A'
  return Number(value).toFixed(2)
}

export function formatDate(dateString) {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatDateTime(dateString) {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatRiskLevel(risk) {
  if (!risk || risk === 'N/A') return 'N/A'
  return risk.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
}
