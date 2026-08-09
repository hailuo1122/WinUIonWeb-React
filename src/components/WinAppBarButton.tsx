import type { MouseEvent, ReactNode } from 'react'
import './WinAppBarButton.css'

const symbolGlyphs: Record<string, string> = {
  Accept: '\uE8FB',
  Add: '\uE710',
  Back: '\uE72B',
  Cancel: '\uE711',
  Delete: '\uE74D',
  Edit: '\uE70F',
  Forward: '\uE72A',
  Help: '\uE897',
  More: '\uE712',
  Refresh: '\uE72C',
  Save: '\uE74E',
  Send: '\uE724',
  Setting: '\uE713',
  Share: '\uE72D',
  Stop: '\uE71A',
  Sync: '\uE895',
  Undo: '\uE7A7',
  Redo: '\uE7A6',
  Favorite: '\uE734',
  Home: '\uE80F',
  Play: '\uE768',
  Pause: '\uE769',
  Download: '\uE896',
  Upload: '\uE898'
}

type Props = {
  icon?: string
  label?: string
  isCompact?: boolean
  labelPosition?: 'Default' | 'Right' | 'Collapsed' | 'Bottom'
  isEnabled?: boolean
  className?: string
  children?: ReactNode
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
}

export function WinAppBarButton({
  icon,
  label = '',
  isCompact = false,
  labelPosition = 'Default',
  isEnabled = true,
  className = '',
  children,
  onClick
}: Props) {
  const glyph = icon ? symbolGlyphs[icon] ?? icon : ''
  const collapsed = isCompact || labelPosition === 'Collapsed'

  return (
    <button
      type="button"
      className={[
        'win-appbar-button',
        isCompact ? 'compact' : '',
        labelPosition === 'Right' ? 'label-right' : '',
        collapsed ? 'label-collapsed' : '',
        !isEnabled ? 'disabled' : '',
        className
      ]
        .filter(Boolean)
        .join(' ')}
      disabled={!isEnabled}
      aria-label={label || undefined}
      onClick={(event) => {
        if (!isEnabled) return
        onClick?.(event)
      }}
    >
      {glyph || children ? (
        <span className="appbar-button-icon">
          {children ?? <span className="symbol-icon">{glyph}</span>}
        </span>
      ) : null}
      {!collapsed && label ? <span className="appbar-button-label">{label}</span> : null}
    </button>
  )
}

export default WinAppBarButton
