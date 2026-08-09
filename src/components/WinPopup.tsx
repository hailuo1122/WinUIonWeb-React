import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import './WinPopup.css'

type Props = {
  IsOpen?: boolean
  HorizontalOffset?: number
  VerticalOffset?: number
  IsLightDismissEnabled?: boolean
  trigger?: ReactNode
  children?: ReactNode
  onIsOpenChange?: (open: boolean) => void
}

export function WinPopup({
  IsOpen = false,
  HorizontalOffset = 0,
  VerticalOffset = 0,
  IsLightDismissEnabled = true,
  trigger,
  children,
  onIsOpenChange
}: Props) {
  const anchorRef = useRef<HTMLSpanElement>(null)
  const popupRef = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState<CSSProperties>({ visibility: 'hidden' })

  useLayoutEffect(() => {
    if (!IsOpen || !anchorRef.current || !popupRef.current) return
    const triggerEl =
      anchorRef.current.querySelector('[data-popup-trigger]') ||
      anchorRef.current.firstElementChild ||
      anchorRef.current
    const rect = triggerEl.getBoundingClientRect()
    const popupRect = popupRef.current.getBoundingClientRect()
    const margin = 8
    const left = Math.max(
      margin,
      Math.min(window.innerWidth - popupRect.width - margin, rect.left + HorizontalOffset)
    )
    const top = Math.max(
      margin,
      Math.min(window.innerHeight - popupRect.height - margin, rect.top + VerticalOffset)
    )
    setStyle({ top, left, visibility: 'visible' })
  }, [IsOpen, HorizontalOffset, VerticalOffset, children])

  return (
    <span className="win-popup-anchor" ref={anchorRef}>
      {trigger}
      {IsOpen && typeof document !== 'undefined'
        ? createPortal(
            <>
              {IsLightDismissEnabled ? (
                <div className="win-popup-dismiss-layer" onPointerDown={() => onIsOpenChange?.(false)} />
              ) : null}
              <div
                ref={popupRef}
                className="win-popup win-popup-enter-active"
                style={style}
                onPointerDown={(e) => e.stopPropagation()}
              >
                {children}
              </div>
            </>,
            document.body
          )
        : null}
    </span>
  )
}

export default WinPopup
