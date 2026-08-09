import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import './WinMenuFlyout.css'

export type MenuFlyoutItem = {
  Text?: string
  Content?: string
  label?: string
  Value?: unknown
  Icon?: string
  IsEnabled?: boolean
  Kind?: 'MenuFlyoutItem' | 'MenuFlyoutSeparator' | 'MenuFlyoutSubItem'
  Items?: MenuFlyoutItem[]
}

type AnchorRect = { left: number; top: number; right: number; bottom: number; width: number; height: number }

type Props = {
  Open?: boolean
  AnchorRect?: AnchorRect | null
  Items?: MenuFlyoutItem[]
  Placement?: string
  MinWidth?: number | string
  Theme?: string
  Gap?: number
  children?: ReactNode
  onClose?: () => void
  onSelect?: (payload: { item: MenuFlyoutItem; index: number }) => void
}

function itemLabel(item: MenuFlyoutItem) {
  return item.Text ?? item.Content ?? item.label ?? String(item.Value ?? '')
}

function isDisabled(item: MenuFlyoutItem) {
  return item.IsEnabled === false
}

export function WinMenuFlyout({
  Open = false,
  AnchorRect = null,
  Items = [],
  Placement = 'Bottom',
  MinWidth = 20,
  Theme = '',
  Gap = 6,
  children,
  onClose,
  onSelect
}: Props) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (Open) setVisible(true)
    else setVisible(false)
  }, [Open])

  useEffect(() => {
    if (!visible) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [visible, onClose])

  const posStyle = useMemo<CSSProperties>(() => {
    if (!AnchorRect) return { visibility: 'hidden' }
    const margin = 8
    const estimatedHeight = Math.min(360, Items.length * 36 + 16)
    const estimatedWidth = typeof MinWidth === 'number' ? Math.max(MinWidth, 160) : 180
    const placeBottom = Placement.toLowerCase() !== 'top'
    let top = placeBottom ? AnchorRect.bottom + Gap : AnchorRect.top - estimatedHeight - Gap
    let left = AnchorRect.left
    if (top + estimatedHeight > window.innerHeight - margin) {
      top = Math.max(margin, AnchorRect.top - estimatedHeight - Gap)
    }
    if (top < margin) top = margin
    if (left + estimatedWidth > window.innerWidth - margin) {
      left = Math.max(margin, window.innerWidth - estimatedWidth - margin)
    }
    return {
      left: `${left}px`,
      top: `${top}px`,
      '--flyout-min-width': typeof MinWidth === 'number' ? `${MinWidth}px` : String(MinWidth)
    } as CSSProperties
  }, [AnchorRect, Gap, Items.length, MinWidth, Placement])

  if (!visible || typeof document === 'undefined') return null

  const themeClass = Theme === 'light' || Theme === 'dark' ? `win-theme-scope theme-${Theme}` : ''

  return createPortal(
    <>
      <div className="win-menu-flyout-overlay" onPointerDown={() => onClose?.()} />
      <div className={`win-menu-flyout-wrap shadow-visible ${themeClass}`.trim()} style={posStyle}>
        <div className="win-menu-flyout">
          <div className="win-menu-flyout-scroll">
            {children ??
              Items.map((item, index) => {
                if (item.Kind === 'MenuFlyoutSeparator') {
                  return <div key={index} className="win-menu-flyout-separator" role="separator" />
                }
                return (
                  <button
                    key={index}
                    type="button"
                    className={`win-menu-flyout-item ${isDisabled(item) ? 'is-disabled' : ''}`}
                    role="menuitem"
                    disabled={isDisabled(item)}
                    onClick={() => {
                      if (isDisabled(item)) return
                      onSelect?.({ item, index })
                      onClose?.()
                    }}
                  >
                    {item.Icon ? <span className="icon">{item.Icon}</span> : null}
                    <span className="win-menu-flyout-item-text">{itemLabel(item)}</span>
                  </button>
                )
              })}
          </div>
        </div>
      </div>
    </>,
    document.body
  )
}

export default WinMenuFlyout
