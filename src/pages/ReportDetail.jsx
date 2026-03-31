import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, User, MapPin, Phone, Calendar, Clock, TestTube, Stethoscope } from 'lucide-react'
import { useBookingDetail } from '../hooks/useBookingDetail'
import StatusBadge from '../components/StatusBadge'
import { formatNumber, formatDate, formatDateTime, formatRiskLevel } from '../utils/formatters'

function InfoCard({ title, icon: Icon, children }) {
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="w-5 h-5 text-emerald-400" />
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {children}
      </div>
    </div>
  )
}

function InfoItem({ label, value }) {
  return (
    <div>
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-sm text-white">{value || 'N/A'}</p>
    </div>
  )
}

export default function ReportDetail() {
  const { bookingId } = useParams()
  const { booking, expertCall, loading, error } = useBookingDetail(bookingId)

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-slate-800 rounded w-48" />
          <div className="h-48 bg-slate-800 rounded-xl" />
          <div className="h-48 bg-slate-800 rounded-xl" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
          Error: {error}
        </div>
      </div>
    )
  }

  if (!booking) return null

  const profile = booking.user_profiles

  return (
    <div className="p-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">{booking.full_name}</h1>
          <p className="text-sm text-slate-400 mt-1">Booking ID: {booking.id}</p>
        </div>
        {expertCall && <StatusBadge risk={expertCall.risk_level} />}
      </div>

      <div className="space-y-6">
        <InfoCard title="Booking Information" icon={Calendar}>
          <InfoItem label="Test Panel" value={booking.test_panel} />
          <InfoItem label="Preferred Date" value={formatDate(booking.preferred_date)} />
          <InfoItem label="Time Slot" value={booking.time_slot} />
          <InfoItem label="Address" value={booking.address} />
          <InfoItem label="Pincode" value={booking.pincode} />
          <InfoItem label="Booked At" value={formatDateTime(booking.created_at)} />
        </InfoCard>

        <InfoCard title="Contact Information" icon={Phone}>
          <InfoItem label="Full Name" value={booking.full_name} />
          <InfoItem label="Mobile" value={booking.mobile} />
          <InfoItem label="Profile Name" value={profile?.name} />
          <InfoItem label="Profile Phone" value={profile?.phone} />
        </InfoCard>

        <InfoCard title="Profile Details" icon={User}>
          <InfoItem label="Gender" value={profile?.gender} />
          <InfoItem label="Age" value={profile?.age ?? profile?.age_range ?? 'N/A'} />
          <InfoItem label="Location" value={profile?.location} />
          <InfoItem label="Weight (kg)" value={formatNumber(profile?.weight_kg)} />
          <InfoItem label="Height (cm)" value={formatNumber(profile?.height_cm)} />
          <InfoItem label="Hip Size" value={formatNumber(profile?.hip_size)} />
        </InfoCard>

        <InfoCard title="Health Metrics" icon={TestTube}>
          <InfoItem label="HbA1c" value={formatNumber(profile?.hba1c)} />
          <InfoItem label="Fasting Glucose" value={formatNumber(profile?.fasting_glucose)} />
          <InfoItem label="Blood Report Analyzed" value={formatDateTime(profile?.blood_report_analyzed_at)} />
          <InfoItem label="Family History" value={profile?.family_history} />
          <InfoItem label="Physical Activity" value={profile?.physical_activity_level} />
          <InfoItem label="Stress Level" value={profile?.stress_level} />
        </InfoCard>

        <InfoCard title="Lifestyle" icon={Stethoscope}>
          <InfoItem label="Junk Food Frequency" value={profile?.junk_food_frequency} />
          <InfoItem label="Outside Food Frequency" value={profile?.outside_food_frequency} />
          <InfoItem label="Carbohydrate Type" value={profile?.carbohydrate_type} />
          <InfoItem label="Sugary Beverages" value={profile?.sugary_beverages} />
          <InfoItem label="Sleep Duration" value={profile?.sleep_duration} />
          <InfoItem label="Snoring" value={profile?.snoring} />
        </InfoCard>

        {expertCall && (
          <InfoCard title="Expert Call Booking" icon={Phone}>
            <InfoItem label="Call Date" value={formatDate(expertCall.call_date)} />
            <InfoItem label="Time Slot" value={expertCall.time_slot} />
            <InfoItem label="Status" value={expertCall.status} />
            <InfoItem label="Risk Level" value={formatRiskLevel(expertCall.risk_level)} />
          </InfoCard>
        )}
      </div>
    </div>
  )
}
