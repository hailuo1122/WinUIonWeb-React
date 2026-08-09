import { useState, type CSSProperties, type ReactNode, type TouchEvent, type WheelEvent } from 'react'
import './WinFlipView.css'

type Props<T = unknown> = {
  ItemsSource?: T[]
  SelectedIndex?: number
  Orientation?: 'Horizontal' | 'Vertical' | string
  IsEnabled?: boolean
  Width?: string | number
  Height?: string | number
  className?: string
  style?: CSSProperties
  renderItem?: (item: T, index: number) => ReactNode
  onSelectedIndexChange?: (index: number) => void
}

export function WinFlipView<T = unknown>({
  ItemsSource = [],
  SelectedIndex,
  Orientation = 'Horizontal',
  IsEnabled = true,
  Width = '',
  Height = '',
  className = '',
  style,
  renderItem,
  onSelectedIndexChange
}: Props<T>) {
  const [hover, setHover] = useState(false)
  const [internalIndex, setInternalIndex] = useState(0)
  const [touchStart, setTouchStart] = useState(0)
  const index = SelectedIndex ?? internalIndex
  const vertical = String(Orientation).toLowerCase() === 'vertical'

  const setIndex = (next: number) => {
    const bounded = Math.max(0, Math.min(ItemsSource.length - 1, next))
    if (bounded === index) return
    setInternalIndex(bounded)
    onSelectedIndexChange?.(bounded)
  }

  const onWheel = (e: WheelEvent) => {
    if (!IsEnabled) return
    e.preventDefault()
    const delta = vertical ? e.deltaY : e.deltaX || e.deltaY
    if (delta > 0) setIndex(index + 1)
    else if (delta < 0) setIndex(index - 1)
  }

  const onTouchStart = (e: TouchEvent) => {
    const touch = e.touches[0]
    if (!touch || !IsEnabled) return
    setTouchStart(vertical ? touch.clientY : touch.clientX)
  }

  const onTouchEnd = (e: TouchEvent) => {
    const touch = e.changedTouches[0]
    if (!touch || !IsEnabled) return
    const end = vertical ? touch.clientY : touch.clientX
    const diff = touchStart - end
    if (diff > 30) setIndex(index + 1)
    else if (diff < -30) setIndex(index - 1)
  }

  const rootStyle: CSSProperties = { ...style }
  if (Width !== '') rootStyle.width = typeof Width === 'number' ? `${Width}px` : Width
  if (Height !== '') rootStyle.height = typeof Height === 'number' ? `${Height}px` : Height

  return (
    <div
      className={`win-flip-view ${vertical ? 'vertical' : 'horizontal'} ${className}`.trim()}
      style={rootStyle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onWheel={onWheel}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="flip-view-track"
        style={{ transform: vertical ? `translateY(-${index * 100}%)` : `translateX(-${index * 100}%)` }}
      >
        {ItemsSource.map((item, i) => (
          <div key={i} className="flip-view-item">
            {renderItem?.(item, i)}
          </div>
        ))}
      </div>
      {hover && index > 0 ? (
        <button type="button" className="flip-btn prev" onClick={() => setIndex(index - 1)}>
          <span className="icon flip-arrow">{vertical ? '\uEDDB' : '\uEDD9'}</span>
        </button>
      ) : null}
      {hover && index < ItemsSource.length - 1 ? (
        <button type="button" className="flip-btn next" onClick={() => setIndex(index + 1)}>
          <span className="icon flip-arrow">{vertical ? '\uEDDC' : '\uEDDA'}</span>
        </button>
      ) : null}
    </div>
  )
}

export default WinFlipView
