import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react'
import { cssLength } from '../utils/css'
import WinTextBlock from './WinTextBlock'
import './WinRating.css'

const NO_VALUE = -1

type Props = {
  Value?: number
  MaxRating?: number
  PlaceholderValue?: number
  Caption?: string
  InitialSetValue?: number
  IsClearEnabled?: boolean
  IsReadOnly?: boolean
  IsEnabled?: boolean
  Width?: string | number
  onValueChange?: (value: number) => void
}

function coerce(value: number, max: number) {
  if (!Number.isFinite(value) || value < 0) return NO_VALUE
  if (value <= 1) return 1
  return Math.min(max, value)
}

export function WinRating({
  Value = NO_VALUE,
  MaxRating = 5,
  PlaceholderValue = NO_VALUE,
  Caption = '',
  InitialSetValue = 1,
  IsClearEnabled = true,
  IsReadOnly = false,
  IsEnabled = true,
  Width = '',
  onValueChange
}: Props) {
  const max = Math.max(1, Math.trunc(MaxRating))
  const itemsRef = useRef<HTMLDivElement>(null)
  const [internal, setInternal] = useState(() => coerce(Value, max))
  const [pointerOver, setPointerOver] = useState(false)
  const [pointerRating, setPointerRating] = useState(0)

  useEffect(() => {
    setInternal(coerce(Value, max))
  }, [Value, max])

  const placeholder = coerce(PlaceholderValue, max)
  const displayed =
    pointerOver && !IsReadOnly && IsEnabled
      ? Math.max(0, Math.min(max, pointerRating))
      : internal > NO_VALUE
        ? internal
        : placeholder > NO_VALUE
          ? placeholder
          : 0

  const visualState =
    !IsEnabled
      ? 'disabled'
      : pointerOver && !IsReadOnly
        ? internal > NO_VALUE
          ? 'pointer-over-set'
          : 'pointer-over-placeholder'
        : internal > NO_VALUE
          ? 'set'
          : placeholder > NO_VALUE
            ? 'placeholder'
            : 'unset'

  const ratingFromEvent = (clientX: number) => {
    const rect = itemsRef.current?.getBoundingClientRect()
    if (!rect || rect.width <= 0) return 0
    return Math.max(0, Math.min(max, Math.ceil(((clientX - rect.left) / rect.width) * max)))
  }

  const commit = (newRating: number, fromMouse = false) => {
    const oldValue = internal
    const bounded = Math.max(0, Math.min(max, newRating))
    let next = oldValue
    if (oldValue > NO_VALUE || bounded !== 0) {
      if (!IsClearEnabled && bounded <= 0) next = 1
      else if (bounded === oldValue && IsClearEnabled && (bounded !== max || fromMouse)) next = NO_VALUE
      else if (bounded > 0) next = bounded
      else next = NO_VALUE
    }
    if (next !== oldValue) {
      setInternal(next)
      onValueChange?.(next)
    }
  }

  const changeBy = (delta: number) => {
    if (delta === 0) return
    if (internal !== NO_VALUE) commit(internal + delta)
    else commit(Math.max(1, Math.min(max, InitialSetValue)))
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!IsEnabled || IsReadOnly) return
    let handled = true
    switch (e.key) {
      case 'ArrowLeft':
      case 'ArrowDown':
        changeBy(-1)
        break
      case 'ArrowRight':
      case 'ArrowUp':
        changeBy(1)
        break
      case 'Home':
        commit(0)
        break
      case 'End':
        commit(max)
        break
      default:
        handled = false
    }
    if (handled) e.preventDefault()
  }

  const style: CSSProperties = {}
  if (Width !== '') style.width = cssLength(Width)

  return (
    <div
      className={[
        'win-rating-control',
        IsReadOnly ? 'is-readonly' : '',
        !IsEnabled ? 'is-disabled' : '',
        `state-${visualState}`
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
      role="slider"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.max(0, internal)}
      aria-readonly={IsReadOnly}
      aria-disabled={!IsEnabled}
      tabIndex={IsEnabled ? 0 : -1}
      onKeyDown={onKeyDown}
    >
      <div className="win-rating-caption-stack">
        <div
          ref={itemsRef}
          className="win-rating-background-stack"
          onPointerEnter={(e: ReactPointerEvent) => {
            if (!IsEnabled || IsReadOnly) return
            setPointerOver(true)
            setPointerRating(ratingFromEvent(e.clientX))
          }}
          onPointerMove={(e: ReactPointerEvent) => {
            if (!IsEnabled || IsReadOnly) return
            setPointerRating(ratingFromEvent(e.clientX))
          }}
          onPointerLeave={() => setPointerOver(false)}
          onPointerDown={(e: ReactPointerEvent) => {
            if (!IsEnabled || IsReadOnly) return
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerUp={(e: ReactPointerEvent) => {
            if (!IsEnabled || IsReadOnly) return
            commit(ratingFromEvent(e.clientX), true)
          }}
        >
          {Array.from({ length: max }, (_, i) => (
            <span key={`bg-${i}`} className="win-rating-item win-rating-background-item" aria-hidden>
              <span className="win-rating-glyph">&#xE734;</span>
            </span>
          ))}
        </div>
        {Caption ? <WinTextBlock className="win-rating-caption" Text={Caption} /> : null}
      </div>
      <div className="win-rating-foreground-presenter" aria-hidden>
        <div className="win-rating-foreground-outer">
          <div className="win-rating-foreground-stack">
            {Array.from({ length: max }, (_, i) => {
              const amount = Math.max(0, Math.min(1, displayed - i))
              return (
                <span
                  key={`fg-${i}`}
                  className="win-rating-item win-rating-foreground-item"
                  style={{ clipPath: `inset(0 ${100 - amount * 100}% 0 0)` }}
                >
                  <span className="win-rating-glyph">&#xE735;</span>
                </span>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default WinRating
