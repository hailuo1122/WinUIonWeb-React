import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import WinButton from './WinButton'
import WinCalendarView, { type DayOfWeekName } from './WinCalendarView'
import WinTextBlock from './WinTextBlock'
import './WinCalendarDatePicker.css'

type Props = {
  Header?: string
  Description?: string
  PlaceholderText?: string
  Date?: Date | null
  DateFormat?: 'shortdate' | 'longdate'
  IsEnabled?: boolean
  MinDate?: Date
  MaxDate?: Date
  FirstDayOfWeek?: DayOfWeekName
  IsTodayHighlighted?: boolean
  onDateChange?: (date: Date | null) => void
}

const FLYOUT_MARGIN = 8
const FLYOUT_GAP = 4

function isValidDate(value: unknown): value is Date {
  return value instanceof Date && !Number.isNaN(value.getTime())
}

export function WinCalendarDatePicker({
  Header = '',
  Description = '',
  PlaceholderText = 'Select a date',
  Date: dateProp = null,
  DateFormat = 'shortdate',
  IsEnabled = true,
  MinDate,
  MaxDate,
  FirstDayOfWeek = 'Sunday',
  IsTodayHighlighted = true,
  onDateChange
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const flyoutRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [flyoutStyle, setFlyoutStyle] = useState<CSSProperties>({})
  const [localDate, setLocalDate] = useState<Date | null>(null)

  const effectiveDate = isValidDate(dateProp) ? dateProp : localDate
  const selectedDates = effectiveDate ? [effectiveDate] : []

  const displayText = effectiveDate
    ? effectiveDate.toLocaleDateString(
        undefined,
        DateFormat === 'longdate' ? { dateStyle: 'long' } : undefined
      )
    : PlaceholderText

  const positionFlyout = () => {
    const rect = containerRef.current?.getBoundingClientRect()
    const flyoutRect = flyoutRef.current?.getBoundingClientRect()
    if (!rect) return

    const flyoutWidth = flyoutRect?.width || 304
    const flyoutHeight = flyoutRect?.height || 404
    const belowTop = rect.bottom + FLYOUT_GAP
    const aboveTop = rect.top - flyoutHeight - FLYOUT_GAP
    const fitsBelow = belowTop + flyoutHeight <= window.innerHeight - FLYOUT_MARGIN
    const fitsAbove = aboveTop >= FLYOUT_MARGIN
    const maxTop = Math.max(FLYOUT_MARGIN, window.innerHeight - flyoutHeight - FLYOUT_MARGIN)
    const top = fitsBelow
      ? belowTop
      : fitsAbove
        ? aboveTop
        : Math.min(Math.max(FLYOUT_MARGIN, belowTop), maxTop)
    const left = Math.min(
      Math.max(FLYOUT_MARGIN, rect.left),
      Math.max(FLYOUT_MARGIN, window.innerWidth - flyoutWidth - FLYOUT_MARGIN)
    )

    setFlyoutStyle({
      top: `${top}px`,
      left: `${left}px`,
      transformOrigin: top < rect.top ? 'bottom center' : 'top center'
    })
  }

  const openCalendar = () => {
    if (!IsEnabled) return
    setOpen(true)
  }

  const closeCalendar = () => {
    setOpen(false)
  }

  const toggleOpen = () => {
    if (!IsEnabled) return
    if (open) closeCalendar()
    else openCalendar()
  }

  useLayoutEffect(() => {
    if (!open) return
    positionFlyout()
  }, [open])

  const onDateSelect = (dates: Date[]) => {
    const newDate = dates[0] ?? null
    if (dateProp == null) setLocalDate(newDate)
    onDateChange?.(newDate)
    closeCalendar()
  }

  return (
    <div className="win-calendar-date-picker" ref={containerRef}>
      {Header ? <WinTextBlock className="picker-header" Text={Header} /> : null}
      <WinButton
        className="calendar-date-picker-button"
        Padding="0"
        MinHeight={32}
        IsEnabled={IsEnabled}
        onClick={toggleOpen}
      >
        <span className={`picker-text ${effectiveDate ? '' : 'placeholder'}`}>{displayText}</span>
        <span className="picker-icon" aria-hidden="true">
          &#xE787;
        </span>
      </WinButton>
      {Description ? <WinTextBlock className="picker-description" Text={Description} /> : null}

      {open && typeof document !== 'undefined'
        ? createPortal(
            <>
              <div className="picker-overlay" onClick={closeCalendar} />
              <div ref={flyoutRef} className="picker-flyout picker-flyout-animate" style={flyoutStyle}>
                <WinCalendarView
                  SelectedDates={selectedDates}
                  MinDate={MinDate}
                  MaxDate={MaxDate}
                  FirstDayOfWeek={FirstDayOfWeek}
                  IsTodayHighlighted={IsTodayHighlighted}
                  IsEnabled={IsEnabled}
                  onSelectedDatesChange={onDateSelect}
                />
              </div>
            </>,
            document.body
          )
        : null}
    </div>
  )
}

export default WinCalendarDatePicker
