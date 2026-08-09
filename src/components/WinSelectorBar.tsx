import { useState } from 'react'
import './WinSelectorBar.css'

export type SelectorBarItemData = {
  Text?: string
  Icon?: string
  IsEnabled?: boolean
  IsSelected?: boolean
}

type Props = {
  Items?: SelectorBarItemData[]
  SelectedIndex?: number
  IsEnabled?: boolean
  className?: string
  onSelectedIndexChange?: (index: number) => void
  onSelectionChanged?: (payload: { SelectedIndex: number; SelectedItem: SelectorBarItemData | undefined }) => void
}

const iconMap: Record<string, string> = {
  Accept: '\uE8FB',
  Add: '\uE710',
  Clock: '\uE823',
  Favorite: '\uE734',
  Home: '\uE80F',
  Mail: '\uE715',
  Share: '\uE72D',
  Setting: '\uE713',
  Settings: '\uE713',
  Star: '\uE734'
}

function iconGlyph(icon?: string) {
  if (!icon) return ''
  return iconMap[icon] ?? icon
}

export function WinSelectorBar({
  Items = [],
  SelectedIndex,
  IsEnabled = true,
  className = '',
  onSelectedIndexChange,
  onSelectionChanged
}: Props) {
  const initial = Math.max(
    0,
    Items.findIndex((item) => item.IsSelected)
  )
  const [internal, setInternal] = useState(initial >= 0 ? initial : 0)
  const index = SelectedIndex ?? internal

  const select = (next: number) => {
    if (!IsEnabled || Items[next]?.IsEnabled === false) return
    setInternal(next)
    onSelectedIndexChange?.(next)
    onSelectionChanged?.({ SelectedIndex: next, SelectedItem: Items[next] })
  }

  return (
    <div className={`win-selector-bar ${!IsEnabled ? 'is-disabled' : ''} ${className}`.trim()} role="tablist">
      <div className="win-selector-bar-items-view">
        {Items.map((item, i) => (
          <button
            key={`${item.Text ?? ''}-${i}`}
            type="button"
            className={`win-selector-bar-item ${i === index ? 'is-selected' : ''}`}
            role="tab"
            aria-selected={i === index}
            disabled={!IsEnabled || item.IsEnabled === false}
            onClick={() => select(i)}
          >
            <span className="win-selector-bar-item-content">
              {item.Icon ? (
                <span className="win-selector-bar-item-icon" aria-hidden>
                  <span className="win-selector-bar-item-icon-glyph icon">{iconGlyph(item.Icon)}</span>
                </span>
              ) : null}
              {item.Text ? <span className="win-selector-bar-item-text">{item.Text}</span> : null}
            </span>
            <span className="win-selector-bar-item-selection-visual" aria-hidden />
          </button>
        ))}
      </div>
    </div>
  )
}

export default WinSelectorBar
