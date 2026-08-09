import { useId, useState, type CSSProperties, type ReactNode } from 'react'
import { xamlThickness } from '../utils/css'
import WinTextBlock from './WinTextBlock'
import './WinRadioButton.css'

type Item = string | number | { Text?: string; Content?: string; label?: string; Value?: unknown }

type Props = {
  Header?: string
  ItemsSource?: Item[]
  SelectedIndex?: number
  MaxColumns?: number
  IsEnabled?: boolean
  Margin?: string
  className?: string
  children?: ReactNode
  onSelectionChanged?: (payload: { SelectedIndex: number; SelectedItem: unknown }) => void
  onSelectedIndexChange?: (index: number) => void
}

function normalize(item: Item) {
  if (typeof item === 'string' || typeof item === 'number') {
    return { Text: String(item), Value: item }
  }
  return {
    Text: item.Text ?? item.Content ?? item.label ?? String(item),
    Value: item.Value ?? item
  }
}

export function WinRadioButtons({
  Header = '',
  ItemsSource = [],
  SelectedIndex,
  MaxColumns = 1,
  IsEnabled = true,
  Margin = '',
  className = '',
  children,
  onSelectionChanged,
  onSelectedIndexChange
}: Props) {
  const groupName = useId()
  const [internalIndex, setInternalIndex] = useState(SelectedIndex ?? -1)
  const index = SelectedIndex ?? internalIndex
  const items = ItemsSource.map(normalize)
  const cols = Math.max(1, Number(MaxColumns) || 1)

  const select = (next: number) => {
    if (!IsEnabled) return
    setInternalIndex(next)
    onSelectedIndexChange?.(next)
    onSelectionChanged?.({ SelectedIndex: next, SelectedItem: items[next]?.Value })
  }

  return (
    <div
      className={`win-radio-buttons ${!IsEnabled ? 'is-disabled' : ''} ${className}`.trim()}
      style={Margin ? { margin: xamlThickness(Margin) } : undefined}
    >
      {Header ? <WinTextBlock className="win-radio-buttons-header" Text={Header} /> : null}
      <div
        className="win-radio-buttons-items"
        style={
          {
            gridTemplateColumns: cols > 1 ? `repeat(${cols}, max-content)` : 'max-content'
          } as CSSProperties
        }
      >
        {items.length > 0
          ? items.map((item, i) => (
              <label
                key={`${item.Text}-${i}`}
                className={`win-radio-button ${index === i ? 'is-checked' : ''} ${!IsEnabled ? 'is-disabled' : ''}`}
              >
                <input
                  className="win-radio-input"
                  type="radio"
                  name={groupName}
                  checked={index === i}
                  disabled={!IsEnabled}
                  onChange={() => select(i)}
                />
                <span className="win-radio-glyph" aria-hidden>
                  <span className="win-radio-check" />
                </span>
                <WinTextBlock className="win-radio-content" Text={item.Text} />
              </label>
            ))
          : children}
      </div>
    </div>
  )
}

export default WinRadioButtons
