import { useEffect, useState, type KeyboardEvent } from 'react'
import { cssLength } from '../utils/css'
import WinTextBox from './WinTextBox'
import './WinNumberBox.css'

type Props = {
  Value?: number
  Minimum?: number
  Maximum?: number
  SmallChange?: number
  Header?: string
  Description?: string
  PlaceholderText?: string
  SpinButtonPlacementMode?: 'Hidden' | 'Compact' | 'Inline'
  IsEnabled?: boolean
  Width?: string | number
  className?: string
  onValueChange?: (value: number) => void
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function WinNumberBox({
  Value,
  Minimum = Number.NEGATIVE_INFINITY,
  Maximum = Number.POSITIVE_INFINITY,
  SmallChange = 1,
  Header = '',
  Description = '',
  PlaceholderText = '',
  SpinButtonPlacementMode = 'Inline',
  IsEnabled = true,
  Width = '',
  className = '',
  onValueChange
}: Props) {
  const [text, setText] = useState(() => (Number.isFinite(Value) ? String(Value) : ''))

  useEffect(() => {
    if (Value === undefined || Number.isNaN(Value)) return
    setText(String(Value))
  }, [Value])

  const current = Number.parseFloat(text)
  const numeric = Number.isFinite(current) ? current : Number.NaN
  const canIncrease = !Number.isFinite(numeric) || numeric < Maximum
  const canDecrease = !Number.isFinite(numeric) || numeric > Minimum

  const commit = (next: number) => {
    const clamped = clamp(next, Minimum, Maximum)
    setText(String(clamped))
    onValueChange?.(clamped)
  }

  const changeBy = (delta: number) => {
    if (IsEnabled === false) return
    const base = Number.isFinite(numeric) ? numeric : 0
    commit(base + delta)
  }

  const onBlur = () => {
    if (text.trim() === '') {
      onValueChange?.(Number.NaN)
      return
    }
    const parsed = Number.parseFloat(text)
    if (!Number.isFinite(parsed)) {
      setText(Number.isFinite(Value) ? String(Value) : '')
      return
    }
    commit(parsed)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      changeBy(SmallChange)
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      changeBy(-SmallChange)
    }
  }

  return (
    <div
      className={[
        'win-number-box',
        !IsEnabled ? 'is-disabled' : '',
        SpinButtonPlacementMode === 'Inline' ? 'is-inline' : '',
        SpinButtonPlacementMode === 'Compact' ? 'is-compact' : '',
        className
      ]
        .filter(Boolean)
        .join(' ')}
      style={Width !== '' ? { width: cssLength(Width) } : undefined}
    >
      <div className="win-number-shell">
        <WinTextBox
          className="win-number-textbox"
          Text={text}
          Header={Header}
          Description={Description}
          PlaceholderText={PlaceholderText}
          IsEnabled={IsEnabled}
          ShowDeleteButton={false}
          onTextChange={setText}
          onBlur={onBlur}
          onKeyDown={onKeyDown}
          actions={
            SpinButtonPlacementMode === 'Inline' ? (
              <div className="win-number-spin inline">
                <button
                  type="button"
                  className="win-textbox-action-button win-number-spin-button"
                  disabled={!canIncrease || !IsEnabled}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => changeBy(SmallChange)}
                >
                  <span>&#xE70E;</span>
                </button>
                <button
                  type="button"
                  className="win-textbox-action-button win-number-spin-button"
                  disabled={!canDecrease || !IsEnabled}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => changeBy(-SmallChange)}
                >
                  <span>&#xE70D;</span>
                </button>
              </div>
            ) : undefined
          }
        />
      </div>
    </div>
  )
}

export default WinNumberBox
