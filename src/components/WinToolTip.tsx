import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import './WinToolTip.css'

type Placement = 'Top' | 'Bottom' | 'Left' | 'Right'

type Props = {
  Content?: string
  Placement?: Placement
  children?: ReactNode
  className?: string
}

function clamp(value: number, min: number, max: number) {
  if (max < min) return min
  return Math.max(min, Math.min(max, value))
}

export function WinToolTip({ Content = '', Placement = 'Top', children, className = '' }: Props) {
  const id = useId()
  const hostRef = useRef<HTMLSpanElement>(null)
  const tipRef = useRef<HTMLSpanElement>(null)
  const [open, setOpen] = useState(false)
  const [style, setStyle] = useState<CSSProperties>({ visibility: 'hidden' })
  const [actualPlacement, setActualPlacement] = useState(Placement.toLowerCase())

  useLayoutEffect(() => {
    if (!open || !hostRef.current || !tipRef.current) return

    const update = () => {
      const host = hostRef.current
      const tip = tipRef.current
      if (!host || !tip) return

      const targetRect = host.getBoundingClientRect()
      const tipRect = tip.getBoundingClientRect()
      const gap = 8
      const margin = 8
      const mode = Placement.toLowerCase() as 'top' | 'bottom' | 'left' | 'right'
      const horizontalCenter = targetRect.left + (targetRect.width - tipRect.width) / 2
      const verticalCenter = targetRect.top + (targetRect.height - tipRect.height) / 2

      const candidates = {
        top: { top: targetRect.top - tipRect.height - gap, left: horizontalCenter },
        bottom: { top: targetRect.bottom + gap, left: horizontalCenter },
        left: { top: verticalCenter, left: targetRect.left - tipRect.width - gap },
        right: { top: verticalCenter, left: targetRect.right + gap }
      }

      const order: Array<'top' | 'bottom' | 'left' | 'right'> =
        mode === 'bottom'
          ? ['bottom', 'top', 'left', 'right']
          : mode === 'left'
            ? ['left', 'right', 'top', 'bottom']
            : mode === 'right'
              ? ['right', 'left', 'top', 'bottom']
              : ['top', 'bottom', 'left', 'right']

      const fits = (key: keyof typeof candidates) => {
        const c = candidates[key]
        if (key === 'top') return c.top >= margin
        if (key === 'bottom') return c.top + tipRect.height <= window.innerHeight - margin
        if (key === 'left') return c.left >= margin
        return c.left + tipRect.width <= window.innerWidth - margin
      }

      const resolved = order.find(fits) || mode
      const pos = candidates[resolved]
      setActualPlacement(resolved)
      setStyle({
        top: clamp(pos.top, margin, window.innerHeight - tipRect.height - margin),
        left: clamp(pos.left, margin, window.innerWidth - tipRect.width - margin),
        visibility: 'visible'
      })
    }

    update()
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)
    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update, true)
    }
  }, [open, Placement, Content])

  useEffect(() => {
    if (!open) setStyle({ visibility: 'hidden' })
  }, [open])

  return (
    <span
      ref={hostRef}
      className={`win-tooltip-host ${className}`.trim()}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <span aria-describedby={open ? id : undefined}>{children}</span>
      {open && Content && typeof document !== 'undefined'
        ? createPortal(
            <span
              id={id}
              ref={tipRef}
              role="tooltip"
              className={`win-tooltip placement-${actualPlacement} win-tooltip-enter-active`}
              style={style}
            >
              {Content}
            </span>,
            document.body
          )
        : null}
    </span>
  )
}

export default WinToolTip
