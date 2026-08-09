import { useMemo, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { useI18n } from '../i18n'
import WinButton from './WinButton'
import WinPickerColumn from './WinPickerColumn'
import WinTextBlock from './WinTextBlock'
import './WinDatePicker.css'

export type TimeValue = { hours: number; minutes: number }

type Props = {
  Header?: string
  ClockIdentifier?: '12HourClock' | '24HourClock'
  MinuteIncrement?: number
  IsEnabled?: boolean
  Time?: TimeValue | null
  SelectedTime?: TimeValue | null
  onTimeChange?: (time: TimeValue) => void
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export function WinTimePicker({
  Header = '',
  ClockIdentifier = '12HourClock',
  MinuteIncrement = 1,
  IsEnabled = true,
  Time = null,
  SelectedTime = null,
  onTimeChange
}: Props) {
  const { t } = useI18n()
  const rootRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [style, setStyle] = useState<CSSProperties>({})
  const [local, setLocal] = useState<TimeValue>(() => {
    const now = new Date()
    return { hours: now.getHours(), minutes: now.getMinutes() }
  })

  const current = SelectedTime ?? Time ?? local
  const is12 = ClockIdentifier === '12HourClock'
  const step = Math.max(1, Math.min(60, Math.trunc(MinuteIncrement) || 1))

  const [tempHour, setTempHour] = useState(current.hours)
  const [tempMinute, setTempMinute] = useState(current.minutes)

  const hourItems = useMemo(() => {
    if (is12) return Array.from({ length: 12 }, (_, i) => String(i === 0 ? 12 : i))
    return Array.from({ length: 24 }, (_, i) => pad(i))
  }, [is12])

  const minuteItems = useMemo(
    () => Array.from({ length: Math.floor(60 / step) }, (_, i) => pad(i * step)),
    [step]
  )
  const ampmItems = [t('control.timepicker.am') || 'AM', t('control.timepicker.pm') || 'PM']

  const displayHour = is12 ? ((current.hours + 11) % 12) + 1 : current.hours
  const hourText = is12 ? String(displayHour) : pad(current.hours)
  const minuteText = pad(current.minutes)
  const amPmText = current.hours >= 12 ? ampmItems[1] : ampmItems[0]

  const openFlyout = () => {
    if (!IsEnabled) return
    setTempHour(current.hours)
    setTempMinute(Math.round(current.minutes / step) * step % 60)
    const rect = rootRef.current?.getBoundingClientRect()
    if (rect) {
      setStyle({
        top: Math.min(window.innerHeight - 360, rect.bottom + 6),
        left: Math.max(8, Math.min(rect.left, window.innerWidth - 304))
      })
    }
    setOpen(true)
  }

  const commit = () => {
    const next = { hours: tempHour, minutes: tempMinute }
    setLocal(next)
    onTimeChange?.(next)
    setOpen(false)
  }

  const hourIndex = is12 ? tempHour % 12 : tempHour
  const minuteIndex = Math.max(0, Math.round(tempMinute / step))
  const ampmIndex = tempHour >= 12 ? 1 : 0

  return (
    <div className="win-date-picker win-time-picker" ref={rootRef}>
      {Header ? <WinTextBlock className="picker-header" Text={Header} /> : null}
      <WinButton className="picker-btn" Padding="0" MinHeight={32} IsEnabled={IsEnabled} onClick={openFlyout}>
        <div className="picker-column-text picker-day-text">{hourText}</div>
        <div className="picker-column-text picker-day-text">{minuteText}</div>
        {is12 ? <div className="picker-column-text picker-day-text">{amPmText}</div> : null}
      </WinButton>
      {open && typeof document !== 'undefined'
        ? createPortal(
            <>
              <div className="picker-overlay" onClick={() => setOpen(false)} />
              <div className="picker-flyout" style={{ ...style, width: is12 ? 296 : 220 }}>
                <div className="picker-columns">
                  <WinPickerColumn
                    items={hourItems}
                    value={hourIndex}
                    onChange={(i) => {
                      if (is12) {
                        const base = tempHour >= 12 ? 12 : 0
                        setTempHour(i === 0 ? base : base + i)
                      } else setTempHour(i)
                    }}
                    ariaLabel={t('control.timepicker.hour') || 'Hour'}
                  />
                  <div className="picker-col-divider" />
                  <WinPickerColumn
                    items={minuteItems}
                    value={Math.min(minuteIndex, minuteItems.length - 1)}
                    onChange={(i) => setTempMinute(i * step)}
                    ariaLabel={t('control.timepicker.minute') || 'Minute'}
                  />
                  {is12 ? (
                    <>
                      <div className="picker-col-divider" />
                      <WinPickerColumn
                        items={ampmItems}
                        value={ampmIndex}
                        onChange={(i) => {
                          const h12 = tempHour % 12
                          setTempHour(i === 0 ? h12 : h12 + 12)
                        }}
                        ariaLabel={`${t('control.timepicker.am')}/${t('control.timepicker.pm')}`}
                      />
                    </>
                  ) : null}
                </div>
                <div className="picker-actions">
                  <WinButton Style="SubtleButtonStyle" className="picker-action-btn" onClick={commit}>
                    <span className="icon">&#xE8FB;</span>
                  </WinButton>
                  <WinButton Style="SubtleButtonStyle" className="picker-action-btn" onClick={() => setOpen(false)}>
                    <span className="icon">&#xE711;</span>
                  </WinButton>
                </div>
              </div>
            </>,
            document.body
          )
        : null}
    </div>
  )
}

export default WinTimePicker
