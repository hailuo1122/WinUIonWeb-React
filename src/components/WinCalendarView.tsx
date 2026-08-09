import { useEffect, useMemo, useState } from 'react'
import { useI18n } from '../i18n'
import './WinCalendarView.css'

export type DayOfWeekName =
  | 'Sunday'
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'

type Props = {
  SelectedDates?: Date[]
  MinDate?: Date
  MaxDate?: Date
  FirstDayOfWeek?: DayOfWeekName
  IsTodayHighlighted?: boolean
  IsEnabled?: boolean
  IsGroupLabelVisible?: boolean
  IsOutOfScopeEnabled?: boolean
  SelectionMode?: 'None' | 'Single' | 'Multiple'
  CalendarIdentifier?: string
  Language?: string
  onSelectedDatesChange?: (dates: Date[]) => void
}

const DAY_OF_WEEK_INDEX: Record<DayOfWeekName, number> = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6
}

const WEEKS_IN_VIEW = 6

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function isDateDisabled(date: Date, minDate?: Date, maxDate?: Date) {
  const value = startOfDay(date).getTime()
  if (minDate && value < startOfDay(minDate).getTime()) return true
  if (maxDate && value > startOfDay(maxDate).getTime()) return true
  return false
}

type CalendarCell = {
  key: string
  date: Date
  dayNumber: number
  outOfScope: boolean
  isToday: boolean
  isSelected: boolean
  disabled: boolean
}

export function WinCalendarView({
  SelectedDates = [],
  MinDate,
  MaxDate,
  FirstDayOfWeek = 'Sunday',
  IsTodayHighlighted = true,
  IsEnabled = true,
  IsGroupLabelVisible = true,
  IsOutOfScopeEnabled = true,
  SelectionMode = 'Single',
  Language,
  onSelectedDatesChange
}: Props) {
  const { t, locale } = useI18n()
  const formatLocale = Language || locale
  const today = useMemo(() => startOfDay(new Date()), [])
  const firstDayIndex = DAY_OF_WEEK_INDEX[FirstDayOfWeek] ?? 0

  const anchorDate = SelectedDates[0] ?? today
  const [displayYear, setDisplayYear] = useState(anchorDate.getFullYear())
  const [displayMonth, setDisplayMonth] = useState(anchorDate.getMonth())

  useEffect(() => {
    if (SelectedDates[0]) {
      setDisplayYear(SelectedDates[0].getFullYear())
      setDisplayMonth(SelectedDates[0].getMonth())
    }
  }, [SelectedDates])

  const headerLabel = useMemo(
    () =>
      new Intl.DateTimeFormat(formatLocale, { month: 'long', year: 'numeric' }).format(
        new Date(displayYear, displayMonth, 1)
      ),
    [displayMonth, displayYear, formatLocale]
  )

  const dayNames = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(formatLocale, { weekday: 'short' })
    const names = Array.from({ length: 7 }, (_, day) =>
      formatter.format(new Date(2024, 0, 7 + day))
    )
    return [...names.slice(firstDayIndex), ...names.slice(0, firstDayIndex)]
  }, [firstDayIndex, formatLocale])

  const cells = useMemo(() => {
    const firstOfMonth = new Date(displayYear, displayMonth, 1)
    const startOffset = (firstOfMonth.getDay() - firstDayIndex + 7) % 7
    const gridStart = new Date(displayYear, displayMonth, 1 - startOffset)
    const result: CalendarCell[] = []

    for (let i = 0; i < WEEKS_IN_VIEW * 7; i++) {
      const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i)
      const outOfScope = date.getMonth() !== displayMonth || date.getFullYear() !== displayYear
      result.push({
        key: `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`,
        date,
        dayNumber: date.getDate(),
        outOfScope: IsOutOfScopeEnabled ? outOfScope : false,
        isToday: isSameDay(date, today),
        isSelected: SelectedDates.some((selected) => isSameDay(selected, date)),
        disabled: !IsEnabled || SelectionMode === 'None' || isDateDisabled(date, MinDate, MaxDate)
      })
    }

    return result
  }, [
    MinDate,
    MaxDate,
    SelectedDates,
    displayMonth,
    displayYear,
    firstDayIndex,
    IsEnabled,
    IsOutOfScopeEnabled,
    SelectionMode,
    today
  ])

  const canGoPrev = useMemo(() => {
    if (!MinDate) return true
    const prev = new Date(displayYear, displayMonth - 1, 1)
    const min = new Date(MinDate.getFullYear(), MinDate.getMonth(), 1)
    return prev >= min
  }, [MinDate, displayMonth, displayYear])

  const canGoNext = useMemo(() => {
    if (!MaxDate) return true
    const next = new Date(displayYear, displayMonth + 1, 1)
    const max = new Date(MaxDate.getFullYear(), MaxDate.getMonth(), 1)
    return next <= max
  }, [MaxDate, displayMonth, displayYear])

  const shiftMonth = (delta: number) => {
    const next = new Date(displayYear, displayMonth + delta, 1)
    setDisplayYear(next.getFullYear())
    setDisplayMonth(next.getMonth())
  }

  const onSelectDay = (cell: CalendarCell) => {
    if (cell.disabled || SelectionMode === 'None') return
    const next = startOfDay(cell.date)
    if (SelectionMode === 'Multiple') {
      const exists = SelectedDates.some((selected) => isSameDay(selected, next))
      onSelectedDatesChange?.(
        exists
          ? SelectedDates.filter((selected) => !isSameDay(selected, next))
          : [...SelectedDates, next]
      )
      return
    }
    onSelectedDatesChange?.([next])
  }

  return (
    <div className="win-calendar-view">
      <div className="calendar-header">
        {IsGroupLabelVisible ? (
          <button type="button" className="calendar-title-btn" disabled={!IsEnabled}>
            <span>{headerLabel}</span>
          </button>
        ) : (
          <span />
        )}
        <div className="calendar-nav">
          <button
            type="button"
            className="icon-btn"
            disabled={!IsEnabled || !canGoPrev}
            aria-label={t('text.previous') || 'Previous'}
            onClick={() => shiftMonth(-1)}
          >
            &#xEDDB;
          </button>
          <button
            type="button"
            className="icon-btn"
            disabled={!IsEnabled || !canGoNext}
            aria-label={t('text.next') || 'Next'}
            onClick={() => shiftMonth(1)}
          >
            &#xEDDC;
          </button>
        </div>
      </div>

      <div className="calendar-divider" />

      <div className="calendar-view-body">
        <div className="calendar-panel">
          <div className="calendar-day-headers">
            {dayNames.map((name) => (
              <div key={name} className="calendar-day-header">
                {name}
              </div>
            ))}
          </div>
          <div className="calendar-grid">
            {cells.map((cell) => (
              <button
                key={cell.key}
                type="button"
                className={[
                  'calendar-day',
                  cell.outOfScope ? 'out-of-scope' : '',
                  cell.isToday && IsTodayHighlighted ? 'today' : '',
                  cell.isSelected ? 'selected' : ''
                ]
                  .filter(Boolean)
                  .join(' ')}
                disabled={cell.disabled}
                onClick={() => onSelectDay(cell)}
              >
                <span className="day-text">{cell.dayNumber}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default WinCalendarView
