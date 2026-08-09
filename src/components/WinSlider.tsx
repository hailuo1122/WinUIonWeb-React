import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react'
import { cssLength, xamlThickness } from '../utils/css'
import WinTextBlock from './WinTextBlock'
import './WinSlider.css'

type Props = {
  Value?: number
  Minimum?: number
  Maximum?: number
  StepFrequency?: number
  Header?: string
  Orientation?: 'Horizontal' | 'Vertical'
  TickFrequency?: number
  TickPlacement?: string
  IsEnabled?: boolean
  IsThumbToolTipEnabled?: boolean
  Width?: string | number
  Height?: string | number
  Margin?: string
  className?: string
  onValueChange?: (value: number) => void
}

export function WinSlider({
  Value = 0,
  Minimum = 0,
  Maximum = 100,
  StepFrequency = 1,
  Header = '',
  Orientation = 'Horizontal',
  TickFrequency = 0,
  TickPlacement = 'None',
  IsEnabled = true,
  IsThumbToolTipEnabled = true,
  Width = '',
  Height = '',
  Margin = '',
  className = '',
  onValueChange
}: Props) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [dragValue, setDragValue] = useState<number | null>(null)
  const [pressed, setPressed] = useState(false)
  const [hover, setHover] = useState(false)

  const min = Number.isFinite(Minimum) ? Minimum : 0
  const max = Math.max(min, Number.isFinite(Maximum) ? Maximum : 100)
  const step = Math.max(0, StepFrequency || 1)
  const current = Math.max(min, Math.min(max, dragValue ?? Value))
  const range = Math.max(0.0001, max - min)
  const percent = ((current - min) / range) * 100
  const vertical = Orientation === 'Vertical'
  const showTicks = TickPlacement !== 'None' && TickFrequency > 0

  useEffect(() => {
    if (!pressed) setDragValue(null)
  }, [pressed])

  const snap = (raw: number) => {
    if (step <= 0) return Math.max(min, Math.min(max, raw))
    const snapped = Math.round((raw - min) / step) * step + min
    return Math.max(min, Math.min(max, Number(snapped.toFixed(4))))
  }

  const valueFromPointer = (clientX: number, clientY: number) => {
    const rect = trackRef.current?.getBoundingClientRect()
    if (!rect) return current
    if (vertical) {
      const ratio = 1 - (clientY - rect.top) / rect.height
      return snap(min + ratio * range)
    }
    const ratio = (clientX - rect.left) / rect.width
    return snap(min + ratio * range)
  }

  const commit = (next: number) => {
    setDragValue(next)
    onValueChange?.(next)
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!IsEnabled) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setPressed(true)
    commit(valueFromPointer(e.clientX, e.clientY))
  }

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!pressed) return
    commit(valueFromPointer(e.clientX, e.clientY))
  }

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    setPressed(false)
  }

  const ticks: number[] = []
  if (showTicks) {
    for (let v = min; v <= max + 0.0001; v += TickFrequency) ticks.push(Number(v.toFixed(4)))
  }

  const rootStyle: CSSProperties = {}
  if (Width !== '') rootStyle.width = cssLength(Width)
  if (Height !== '') rootStyle.height = cssLength(Height)
  if (Margin) rootStyle.margin = xamlThickness(Margin)

  const fillStyle: CSSProperties = vertical ? { height: `${percent}%` } : { width: `${percent}%` }
  const thumbStyle: CSSProperties = vertical
    ? { bottom: `calc(${percent}% - 9px)` }
    : { left: `calc(${percent}% - 9px)` }

  return (
    <div
      className={`win-slider-root ${!IsEnabled ? 'is-disabled' : ''} ${className}`.trim()}
      style={rootStyle}
    >
      {Header ? <WinTextBlock className="win-slider-header" Text={Header} /> : null}
      <div
        ref={trackRef}
        className={`win-slider ${vertical ? 'vertical' : ''} ${showTicks ? 'has-ticks' : ''}`.trim()}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="win-slider-track">
          <div className="win-slider-fill" style={fillStyle} />
        </div>
        {showTicks ? (
          <div className={`win-slider-ticks placement-${TickPlacement.toLowerCase()}`}>
            {ticks.map((tick) => {
              const p = ((tick - min) / range) * 100
              const style: CSSProperties = vertical
                ? { bottom: `${p}%` }
                : { left: `${p}%` }
              return <span key={tick} className="win-slider-tick bottom-right" style={style} />
            })}
          </div>
        ) : null}
        <div
          className={`win-slider-thumb ${hover ? 'is-pointer-over' : ''} ${pressed ? 'is-pressed' : ''}`.trim()}
          style={thumbStyle}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          title={IsThumbToolTipEnabled ? String(current) : undefined}
        />
      </div>
    </div>
  )
}

export default WinSlider
