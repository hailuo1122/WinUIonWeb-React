import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import './WinCommandBar.css'

type Props = {
  isOpen?: boolean
  defaultLabelPosition?: 'Bottom' | 'Right' | 'Collapsed'
  primary?: ReactNode
  secondary?: ReactNode
  className?: string
  onIsOpenChange?: (open: boolean) => void
}

export function WinCommandBar({
  isOpen,
  defaultLabelPosition = 'Bottom',
  primary,
  secondary,
  className = '',
  onIsOpenChange
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [localOpen, setLocalOpen] = useState(false)
  const [menuStyle, setMenuStyle] = useState<CSSProperties>({})
  const open = isOpen ?? localOpen

  const setOpen = (value: boolean) => {
    setLocalOpen(value)
    onIsOpenChange?.(value)
    if (value && rootRef.current) {
      const rect = rootRef.current.getBoundingClientRect()
      setMenuStyle({
        top: rect.bottom + 4,
        right: Math.max(8, window.innerWidth - rect.right)
      })
    }
  }

  return (
    <div
      ref={rootRef}
      className={`win-commandbar ${open ? 'open' : ''} label-${defaultLabelPosition.toLowerCase()} ${className}`.trim()}
      role="toolbar"
    >
      <div className="commandbar-primary">
        <div className="commandbar-primary-content">{primary}</div>
        {secondary ? (
          <button
            type="button"
            className={`commandbar-overflow-button ${open ? 'active' : ''}`}
            aria-expanded={open}
            aria-label="More options"
            onClick={() => setOpen(!open)}
          >
            <span className="symbol-icon" aria-hidden>
              &#xE712;
            </span>
          </button>
        ) : null}
      </div>
      {open && secondary && typeof document !== 'undefined'
        ? createPortal(
            <>
              <div className="commandbar-secondary-overlay" onClick={() => setOpen(false)} />
              <div className="commandbar-secondary" style={menuStyle} role="menu">
                <div className="commandbar-secondary-content" onClick={() => setOpen(false)}>
                  {secondary}
                </div>
              </div>
            </>,
            document.body
          )
        : null}
    </div>
  )
}

export default WinCommandBar
