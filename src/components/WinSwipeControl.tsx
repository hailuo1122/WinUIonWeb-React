import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import './WinSwipeControl.css'

export type SwipeItem = {
  text?: string
  icon?: string
  background?: string
  foreground?: string
  mode?: 'Reveal' | 'Execute'
  behaviorOnInvoked?: 'Auto' | 'Close'
  onInvoked?: () => void
}

type Props = {
  leftItems?: SwipeItem[]
  rightItems?: SwipeItem[]
  Width?: string | number
  Height?: string | number
  className?: string
  children?: ReactNode
}

const itemWidth = 72
const threshold = 30

/**
 * Simplified SwipeControl: swipe left/right to reveal action buttons
 * (Reveal mode) or trigger an action (Execute mode).
 */
export function WinSwipeControl({
  leftItems = [],
  rightItems = [],
  Width = '100%',
  Height = 68,
  className = '',
  children
}: Props) {
  const [offset, setOffset] = useState(0)
  const [dragging, setDragging] = useState(false)
  const startX = useRef(0)
  const baseOffset = useRef(0)
  const moved = useRef(false)

  const leftWidth = leftItems.length * itemWidth
  const rightWidth = rightItems.length * itemWidth

  const clamp = (value: number) =>
    Math.max(-rightWidth, Math.min(leftWidth, value))

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true)
    moved.current = false
    startX.current = event.clientX
    baseOffset.current = offset
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    const delta = event.clientX - startX.current
    if (Math.abs(delta) > 4) moved.current = true
    setOffset(clamp(baseOffset.current + delta))
  }

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    setDragging(false)
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    if (!moved.current) {
      setOffset(0)
      return
    }
    const current = clamp(baseOffset.current + (event.clientX - startX.current))
    const side = current < 0 ? 'right' : 'left'
    const items = side === 'left' ? leftItems : rightItems
    const max = side === 'left' ? leftWidth : rightWidth
    if (Math.abs(current) > threshold && Math.abs(current) > max / 2) {
      setOffset(side === 'left' ? leftWidth : -rightWidth)
      if (items.some((item) => item.mode === 'Execute')) {
        items
          .filter((item) => item.mode === 'Execute')
          .forEach((item) => item.onInvoked?.())
        setOffset(0)
      }
    } else {
      setOffset(0)
    }
  }

  const rootStyle: CSSProperties = {
    width: typeof Width === 'number' ? `${Width}px` : Width,
    height: typeof Height === 'number' ? `${Height}px` : Height
  }

  const invokeItem = (item: SwipeItem) => {
    item.onInvoked?.()
    if (item.behaviorOnInvoked !== 'Auto' || item.mode !== 'Execute') setOffset(0)
  }

  return (
    <div
      className={`win-swipe-control ${className}`.trim()}
      style={rootStyle}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <div
        className="win-swipe-left"
        style={{ width: leftWidth, display: leftItems.length ? undefined : 'none' }}
      >
        {leftItems.map((item, index) => (
          <button
            key={`l-${index}`}
            type="button"
            className="win-swipe-item"
            style={{
              width: itemWidth,
              background: item.background ?? 'var(--ctrl-strong-fill, #8a8a8a)',
              color: item.foreground ?? '#ffffff'
            }}
            onClick={() => invokeItem(item)}
          >
            {item.icon ? <span className="win-swipe-icon">{item.icon}</span> : null}
            <span className="win-swipe-text">{item.text ?? ''}</span>
          </button>
        ))}
      </div>
      <div
        className="win-swipe-right"
        style={{ width: rightWidth, display: rightItems.length ? undefined : 'none' }}
      >
        {rightItems.map((item, index) => (
          <button
            key={`r-${index}`}
            type="button"
            className="win-swipe-item"
            style={{
              width: itemWidth,
              background: item.background ?? 'var(--ctrl-strong-fill, #8a8a8a)',
              color: item.foreground ?? '#ffffff'
            }}
            onClick={() => invokeItem(item)}
          >
            {item.icon ? <span className="win-swipe-icon">{item.icon}</span> : null}
            <span className="win-swipe-text">{item.text ?? ''}</span>
          </button>
        ))}
      </div>
      <div
        className="win-swipe-content"
        style={{ transform: `translateX(${offset}px)`, transition: dragging ? 'none' : 'transform 0.2s ease' }}
      >
        {children}
      </div>
    </div>
  )
}

export default WinSwipeControl
