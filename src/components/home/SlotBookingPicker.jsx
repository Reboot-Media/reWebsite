import React, { useMemo, useState } from 'react'
import { getAttribution, newEventId, postSchedule, trackSchedule } from '../../roofers/tracking'

const TIME_SLOTS = ['9:00 AM', '10:00 AM', '11:30 AM', '1:30 PM', '3:00 PM', '4:00 PM']

function getNextBusinessDays(count = 5) {
  const days = []
  const cursor = new Date()
  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1)
    const dow = cursor.getDay()
    if (dow === 0 || dow === 6) continue
    const iso = cursor.toISOString().slice(0, 10)
    const short = cursor.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'America/Chicago' })
    const num = cursor.toLocaleDateString('en-US', { day: 'numeric', timeZone: 'America/Chicago' })
    const full = cursor.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      timeZone: 'America/Chicago',
    })
    days.push({ iso, short, num, full })
  }
  return days
}

/**
 * Option C — Fast 5-Day Week Strip booking picker.
 * Replaces Calendly with a native, token-locked picker wired to POST /api/lead.
 */
export default function SlotBookingPicker({ name, email, phone, company, onScheduled }) {
  const days = useMemo(() => getNextBusinessDays(5), [])
  const [selectedDayIdx, setSelectedDayIdx] = useState(0)
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1])
  const [submitting, setSubmitting] = useState(false)

  const activeDay = days[selectedDayIdx]

  const handleConfirm = async () => {
    setSubmitting(true)
    const eventId = newEventId()
    trackSchedule(eventId)
    try {
      await postSchedule({
        event_id: eventId,
        event_name: 'Schedule',
        fullName: name,
        name,
        email,
        phone,
        company,
        scheduled_date: activeDay.iso,
        scheduled_time: selectedTime,
        timezone: 'America/Chicago',
        page: 'reboot_partners',
        tags: ['Booked'],
        qualified: true,
        attribution: getAttribution(),
      })
    } catch {
      // Proceed to /before-your-call even if offline preview lacks /api/lead
    } finally {
      setSubmitting(false)
      if (onScheduled) onScheduled()
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs text-ink-subtle">
        <span>Next available business days</span>
        <span className="font-mono">Central Time (CT)</span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {days.map((day, idx) => {
          const active = idx === selectedDayIdx
          return (
            <button
              key={day.iso}
              type="button"
              onClick={() => setSelectedDayIdx(idx)}
              className={`rounded-[4px] border py-2.5 text-center transition-colors ${
                active
                  ? 'border-charcoal-950 bg-charcoal-950 text-white'
                  : 'border-hairline bg-white text-ink hover:border-ink'
              }`}
            >
              <div className="text-[11px] opacity-75">{day.short}</div>
              <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums">{day.num}</div>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {TIME_SLOTS.map((slot) => {
          const active = slot === selectedTime
          return (
            <button
              key={slot}
              type="button"
              onClick={() => setSelectedTime(slot)}
              className={`rounded-[4px] border px-3 py-2.5 font-mono text-xs tabular-nums transition-colors ${
                active
                  ? 'border-charcoal-950 bg-charcoal-950 font-semibold text-white'
                  : 'border-hairline bg-white text-ink hover:border-ink'
              }`}
            >
              {slot}
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4">
        <div className="font-mono text-xs text-ink-muted tabular-nums">
          {activeDay.full} · {selectedTime} CT · 20-min call
        </div>
        <button
          type="button"
          onClick={handleConfirm}
          disabled={submitting}
          className="rounded-[4px] bg-charcoal-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-charcoal-850 disabled:opacity-50"
        >
          {submitting ? 'Booking...' : 'Confirm & Continue ›'}
        </button>
      </div>
    </div>
  )
}
