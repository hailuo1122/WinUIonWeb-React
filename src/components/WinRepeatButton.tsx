import { useEffect, useRef, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from 'react'
import { cssLength, xamlThickness, type StyleMap } from '../utils/css'
import './WinButton.css'

type Props = {
  Content?: string | number
  IsEnabled?: boolean
  Delay?: number
  Interval?: number
  Width?: string | number
  Height?: string | number
  Margin?: string
  className?: string
  style?: CSSProperties
  children?: ReactNode
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick']
}

export function WinRepeatButton({
  Content = '',
  IsEnabled = true,
  Delay = 250,
  Interval = 150,
  Width = '',
  Height = '',
  Margin = '',
  className = '',
  style,
  children,
  onClick
}: Props) {
  const delayTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const intervalTimer = useRef<ReturnType<typeof setInterval> | null>(null)

  const stop = () => {
    if (delayTimer.current) {
      clearTimeout(delayTimer.current)
      delayTimer.current = null
    }
    if (intervalTimer.current) {
      clearInterval(intervalTimer.current)
      intervalTimer.current = null
    }
  }

  useEffect(() => stop, [])

  const buttonStyle: StyleMap = { ...(style as StyleMap) }
  if (Width !== '') buttonStyle.width = cssLength(Width)
  if (Height !== '') buttonStyle.height = cssLength(Height)
  if (Margin) buttonStyle.margin = xamlThickness(Margin)

  return (
    <button
      type="button"
      className={`win-btn DefaultButtonStyle ${className}`.trim()}
      style={buttonStyle as CSSProperties}
      disabled={IsEnabled === false}
      onPointerDown={(e) => {
        if (IsEnabled === false) return
        e.currentTarget.setPointerCapture(e.pointerId)
        onClick?.(e)
        delayTimer.current = setTimeout(() => {
          intervalTimer.current = setInterval(() => {
            onClick?.(e)
          }, Interval)
        }, Delay)
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
    >
      {children ?? Content}
    </button>
  )
}

export default WinRepeatButton
