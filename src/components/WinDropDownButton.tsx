import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cssLength, xamlThickness, type StyleMap } from '../utils/css'
import WinMenuFlyout, { type MenuFlyoutItem } from './WinMenuFlyout'
import './WinButton.css'
import './WinDropDownButton.css'

type Props = {
  Content?: string | number
  Flyout?: MenuFlyoutItem[] | { Items?: MenuFlyoutItem[]; Placement?: string }
  IsEnabled?: boolean
  Width?: string | number
  Margin?: string
  className?: string
  children?: ReactNode
  onSelect?: (payload: { item: MenuFlyoutItem; index: number }) => void
  onClick?: () => void
}

export function WinDropDownButton({
  Content = '',
  Flyout = [],
  IsEnabled = true,
  Width = '',
  Margin = '',
  className = '',
  children,
  onSelect,
  onClick
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [anchor, setAnchor] = useState<DOMRect | null>(null)

  const items = Array.isArray(Flyout) ? Flyout : Flyout?.Items ?? []
  const placement = Array.isArray(Flyout) ? 'Bottom' : Flyout?.Placement || 'Bottom'

  const style: StyleMap = {}
  if (Width !== '') style.width = cssLength(Width)
  if (Margin) style.margin = xamlThickness(Margin)

  const toggle = () => {
    if (IsEnabled === false) return
    const rect = wrapRef.current?.getBoundingClientRect() ?? null
    setAnchor(rect)
    setOpen((v) => !v)
    onClick?.()
  }

  return (
    <div className="win-dropdown-btn-wrap" ref={wrapRef}>
      <button
        type="button"
        className={`win-btn DefaultButtonStyle win-dropdown-btn ${className}`.trim()}
        style={style as CSSProperties}
        disabled={IsEnabled === false}
        onClick={toggle}
      >
        <span className="win-dropdown-content">{children ?? Content}</span>
        <span className={`icon win-dd-chevron ${open ? 'open' : ''}`} aria-hidden>
          &#xE70D;
        </span>
      </button>
      <WinMenuFlyout
        Open={open}
        AnchorRect={anchor}
        Items={items}
        Placement={placement}
        onClose={() => setOpen(false)}
        onSelect={(payload) => onSelect?.(payload)}
      />
    </div>
  )
}

export default WinDropDownButton
