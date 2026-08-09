import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { useI18n } from '../i18n'
import WinButton from './WinButton'
import WinTextBlock from './WinTextBlock'
import './WinDatePicker.css'

type Props = {
  Header?: string
  Date?: Date | null
  SelectedDate?: Date | null
  DayVisible?: boolean
  MonthVisible?: boolean
  YearVisible?: boolean
  IsEnabled?: boolean
  MinYear?: Date
  MaxYear?: Date
  onDateChange?: (date: Date) => void
}

function isValidDate(value: unknown): value is Date {
  return value instanceof Date && !Number.isNaN(value.getTime())
}

function SimpleColumn({
  items,
  value,
  onChange,
  ariaLabel
}: {
  items: string[]
  value: number
  onChange: (index: number) => void
  ariaLabel: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.scrollTop = Math.max(0, value * 40)
  }, [value, items.length])

  return (
    <div className="picker-col-root" aria-label={ariaLabel}>
      <div
        ref={ref}
        className="picker-col-scroll"
        onScroll={(e) => {
          const index = Math.round(e.currentTarget.scrollTop / 40)
          if (index !== value && index >= 0 && index < items.length) onChange(index)
        }}
      >
        <div className="picker-list" style={{ height: items.length * 40 + 240 }}>
          <div style={{ height: 120 }} />
          {items.map((label, index) => (
            <div
              key={`${label}-${index}`}
              className={`picker-item ${index === value ? 'is-selected' : ''}`}
              onClick={() => onChange(index)}
            >
              {label}
            </div>
          ))}
          <div style={{ height: 120 }} />
        </div>
      </div>
    </div>
  )
}

export function WinDatePicker({
  Header = '',
  Date: dateProp = null,
  SelectedDate = null,
  DayVisible = true,
  MonthVisible = true,
  YearVisible = true,
  IsEnabled = true,
  MinYear,
  MaxYear,
  onDateChange
}: Props) {
  const { t, locale } = useI18n()
  const rootRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [style, setStyle] = useState<CSSProperties>({})
  const [localDate, setLocalDate] = useState<Date>(() => new Date())

  const current = useMemo(() => {
    if (isValidDate(SelectedDate)) return SelectedDate
    if (isValidDate(dateProp)) return dateProp
    return localDate
  }, [SelectedDate, dateProp, localDate])

  const [tempMonth, setTempMonth] = useState(current.getMonth())
  const [tempDay, setTempDay] = useState(current.getDate())
  const [tempYear, setTempYear] = useState(current.getFullYear())

  const minY = MinYear?.getFullYear() ?? new Date().getFullYear() - 50
  const maxY = MaxYear?.getFullYear() ?? new Date().getFullYear() + 50
  const years = useMemo(
    () => Array.from({ length: Math.max(1, maxY - minY + 1) }, (_, i) => minY + i),
    [minY, maxY]
  )
  const months = useMemo(
    () =>
      Array.from({ length: 12 }, (_, month) =>
        new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date(2024, month, 1))
      ),
    [locale]
  )
  const daysInMonth = new Date(tempYear, tempMonth + 1, 0).getDate()
  const days = useMemo(
    () => Array.from({ length: daysInMonth }, (_, i) => String(i + 1)),
    [daysInMonth]
  )

  useEffect(() => {
    if (tempDay > daysInMonth) setTempDay(daysInMonth)
  }, [daysInMonth, tempDay])

  const openFlyout = () => {
    if (!IsEnabled) return
    setTempMonth(current.getMonth())
    setTempDay(current.getDate())
    setTempYear(current.getFullYear())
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
    const next = new Date(tempYear, tempMonth, Math.min(tempDay, new Date(tempYear, tempMonth + 1, 0).getDate()))
    setLocalDate(next)
    onDateChange?.(next)
    setOpen(false)
  }

  const monthText = months[current.getMonth()]
  const dayText = String(current.getDate())
  const yearText = String(current.getFullYear())

  return (
    <div className="win-date-picker" ref={rootRef}>
      {Header ? <WinTextBlock className="picker-header" Text={Header} /> : null}
      <WinButton className="picker-btn" Padding="0" MinHeight={32} IsEnabled={IsEnabled} onClick={openFlyout}>
        {MonthVisible ? <div className="picker-column-text picker-month-text">{monthText}</div> : null}
        {DayVisible ? <div className="picker-column-text picker-day-text">{dayText}</div> : null}
        {YearVisible ? <div className="picker-column-text picker-year-text">{yearText}</div> : null}
      </WinButton>
      {open && typeof document !== 'undefined'
        ? createPortal(
            <>
              <div className="picker-overlay" onClick={() => setOpen(false)} />
              <div className="picker-flyout" style={style}>
                <div className="picker-columns">
                  {MonthVisible ? (
                    <SimpleColumn
                      items={months}
                      value={tempMonth}
                      onChange={setTempMonth}
                      ariaLabel={t('control.datepicker.month') || 'Month'}
                    />
                  ) : null}
                  {MonthVisible && DayVisible ? <div className="picker-col-divider" /> : null}
                  {DayVisible ? (
                    <SimpleColumn
                      items={days}
                      value={tempDay - 1}
                      onChange={(i) => setTempDay(i + 1)}
                      ariaLabel={t('control.datepicker.day') || 'Day'}
                    />
                  ) : null}
                  {YearVisible ? (
                    <>
                      {MonthVisible || DayVisible ? <div className="picker-col-divider" /> : null}
                      <SimpleColumn
                        items={years.map(String)}
                        value={Math.max(0, years.indexOf(tempYear))}
                        onChange={(i) => setTempYear(years[i] ?? tempYear)}
                        ariaLabel={t('control.datepicker.year') || 'Year'}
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

export default WinDatePicker
