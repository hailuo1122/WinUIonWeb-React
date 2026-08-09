import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import './WinFlyout.css'

type Props = {
  IsOpen?: boolean
  Placement?: string
  IsLightDismissEnabled?: boolean
  Theme?: string
  trigger?: ReactNode
  children?: ReactNode
  onIsOpenChange?: (open: boolean) => void
}

export function WinFlyout({
  IsOpen,
  Placement = 'Bottom',
  IsLightDismissEnabled = true,
  Theme = '',
  trigger,
  children,
  onIsOpenChange
}: Props) {
  const anchorRef = useRef<HTMLSpanElement>(null)
  const flyoutRef = useRef<HTMLDivElement>(null)
  const [localOpen, setLocalOpen] = useState(false)
  const [style, setStyle] = useState<CSSProperties>({})
  const [opensUp, setOpensUp] = useState(false)
  const open = IsOpen ?? localOpen

  const setOpen = (value: boolean) => {
    setLocalOpen(value)
    onIsOpenChange?.(value)
  }

  useLayoutEffect(() => {
    if (!open || !anchorRef.current) return
    const rect = anchorRef.current.getBoundingClientRect()
    const gap = 6
    const margin = 8
    const preferTop = Placement.toLowerCase().includes('top')
    let top = preferTop ? rect.top - gap : rect.bottom + gap
    let left = rect.left
    setStyle({
      top,
      left,
      minWidth: rect.width,
      maxHeight: Math.max(120, window.innerHeight - margin * 2)
    })

    requestAnimationFrame(() => {
      const flyout = flyoutRef.current
      if (!flyout) return
      const flyoutRect = flyout.getBoundingClientRect()
      const spaceBelow = window.innerHeight - rect.bottom - gap - margin
      const spaceAbove = rect.top - gap - margin
      const shouldOpenUp = preferTop || (spaceBelow < flyoutRect.height && spaceAbove > spaceBelow)
      setOpensUp(shouldOpenUp)
      top = shouldOpenUp ? rect.top - gap - flyoutRect.height : rect.bottom + gap
      left = Math.min(Math.max(margin, left), window.innerWidth - flyoutRect.width - margin)
      setStyle({
        top: Math.max(margin, top),
        left,
        minWidth: rect.width,
        maxHeight: Math.max(120, window.innerHeight - margin * 2)
      })
    })
  }, [open, Placement, children])

  useEffect(() => {
    if (!open || !IsLightDismissEnabled) return
    const onDoc = (e: MouseEvent) => {
      if (anchorRef.current?.contains(e.target as Node)) return
      if (flyoutRef.current?.contains(e.target as Node)) return
      setOpen(false)
    }
    window.addEventListener('mousedown', onDoc)
    return () => window.removeEventListener('mousedown', onDoc)
  })

  return (
    <span className="win-flyout-anchor" ref={anchorRef}>
      {trigger}
      {open && typeof document !== 'undefined'
        ? createPortal(
            <>
              <div className="win-flyout-dismiss-layer" onPointerDown={() => setOpen(false)} />
              <div
                ref={flyoutRef}
                className={[
                  'win-flyout',
                  opensUp ? 'opens-up' : 'opens-down',
                  Theme === 'light' || Theme === 'dark' ? `win-theme-scope theme-${Theme}` : ''
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={style}
                onPointerDown={(e) => e.stopPropagation()}
              >
                <div className="win-flyout-scroll">{children}</div>
              </div>
            </>,
            document.body
          )
        : null}
    </span>
  )
}

export default WinFlyout
