import { useEffect, useRef, type CSSProperties } from 'react'
import { cssLength, xamlThickness, type StyleMap } from '../utils/css'
import './WinProgressRing.css'

type Props = {
  IsActive?: boolean
  IsIndeterminate?: boolean
  Value?: number
  Minimum?: number
  Maximum?: number
  Width?: string | number
  Height?: string | number
  Margin?: string | number
  Foreground?: string
  Background?: string
  className?: string
}

function setTrim(element: SVGCircleElement | null, start: number, end: number, opacity: number) {
  if (!element) return
  const length = Math.max(0.0001, (end - start) * 100)
  const gap = Math.max(0.0001, 100 - length)
  element.style.strokeDasharray = `${length} ${gap}`
  element.style.strokeDashoffset = `${-start * 100}`
  element.style.opacity = String(opacity)
}

export function WinProgressRing({
  IsActive = true,
  IsIndeterminate = true,
  Value = 0,
  Minimum = 0,
  Maximum = 100,
  Width = 32,
  Height = 32,
  Margin = '',
  Foreground = '',
  Background = '',
  className = ''
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const indeterminateARef = useRef<SVGCircleElement>(null)
  const indeterminateBRef = useRef<SVGCircleElement>(null)

  const min = Number.isFinite(Minimum) ? Minimum : 0
  const max = Number.isFinite(Maximum) ? Maximum : 100
  const range = Math.max(0.0001, max - min)
  const clamped = Math.min(max, Math.max(min, Value))
  const percent = ((clamped - min) / range) * 100

  useEffect(() => {
    let frame = 0
    let start = 0

    const render = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = ((timestamp - start) % 2000) / 2000
      const firstHalf = progress < 0.5
      const local = firstHalf ? progress * 2 : (progress - 0.5) * 2
      const rotationProgress = firstHalf ? local * 0.5 : 0.5 + local * 0.5
      const rotation = rotationProgress * 900 - 90
      const transform = `rotate(${rotation} 50 50)`

      indeterminateARef.current?.setAttribute('transform', transform)
      indeterminateBRef.current?.setAttribute('transform', transform)

      if (firstHalf) {
        setTrim(indeterminateARef.current, 0, 0.5, 0)
        setTrim(indeterminateBRef.current, 0, 0.0001 + local * 0.5, 1)
      } else {
        setTrim(indeterminateARef.current, local * 0.5, 0.5, 1)
        setTrim(indeterminateBRef.current, 0, 0.5, 0)
      }

      frame = window.requestAnimationFrame(render)
    }

    if (IsActive && IsIndeterminate) {
      frame = window.requestAnimationFrame(render)
    }

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [IsActive, IsIndeterminate])

  const rootStyle: StyleMap = {
    width: cssLength(Width),
    height: cssLength(Height),
    '--ProgressRingForeground': Foreground || 'var(--AccentFillColorDefaultBrush, var(--accent-base))',
    '--ProgressRingBackground': Background || 'transparent'
  }
  if (Margin !== '') rootStyle.margin = xamlThickness(Margin)

  return (
    <div
      ref={rootRef}
      className={[
        'win-progress-ring',
        IsIndeterminate ? 'is-indeterminate' : 'is-determinate',
        !IsActive ? 'is-inactive' : '',
        className
      ]
        .filter(Boolean)
        .join(' ')}
      style={rootStyle as CSSProperties}
      role="progressbar"
      aria-valuenow={IsIndeterminate || !IsActive ? undefined : clamped}
      aria-valuemin={IsIndeterminate || !IsActive ? undefined : min}
      aria-valuemax={IsIndeterminate || !IsActive ? undefined : max}
      aria-busy={IsIndeterminate && IsActive ? true : undefined}
      aria-hidden={!IsActive ? true : undefined}
    >
      <div className="LayoutRoot">
        <svg className="ProgressRingVisual" viewBox="0 0 100 100" aria-hidden>
          <circle className="ProgressRingTrack" cx="50" cy="50" r="42" />
          <circle
            className="ProgressRingDeterminateIndicator"
            cx="50"
            cy="50"
            r="42"
            pathLength={100}
            style={{ strokeDashoffset: `${100 - percent}` }}
          />
          <circle
            ref={indeterminateARef}
            className="ProgressRingIndeterminateIndicator ProgressRingIndeterminateIndicatorA"
            cx="50"
            cy="50"
            r="42"
            pathLength={100}
          />
          <circle
            ref={indeterminateBRef}
            className="ProgressRingIndeterminateIndicator ProgressRingIndeterminateIndicatorB"
            cx="50"
            cy="50"
            r="42"
            pathLength={100}
          />
        </svg>
      </div>
    </div>
  )
}

export default WinProgressRing
