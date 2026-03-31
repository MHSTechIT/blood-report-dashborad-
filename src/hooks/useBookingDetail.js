import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useBookingDetail(bookingId) {
  const [booking, setBooking] = useState(null)
  const [expertCall, setExpertCall] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!bookingId) return

    async function fetchDetail() {
      setLoading(true)
      setError(null)

      try {
        // Query 1: fetch the booking
        const { data: bookingData, error: bookingError } = await supabase
          .from('home_test_bookings')
          .select('*')
          .eq('id', bookingId)
          .single()

        if (bookingError) throw bookingError

        // Query 2: fetch the linked profile
        let profile = null
        if (bookingData.profile_id) {
          const { data: profileData } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('id', bookingData.profile_id)
            .maybeSingle()

          profile = profileData
        }

        setBooking({ ...bookingData, user_profiles: profile })

        // Query 3: fetch expert call if exists
        if (bookingData.profile_id) {
          const { data: expertData } = await supabase
            .from('expert_call_bookings')
            .select('*')
            .eq('profile_id', bookingData.profile_id)
            .maybeSingle()

          setExpertCall(expertData)
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchDetail()
  }, [bookingId])

  return { booking, expertCall, loading, error }
}
