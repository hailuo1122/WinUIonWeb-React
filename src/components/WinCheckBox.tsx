import { useState, type KeyboardEvent, type ReactNode } from 'react'
import { xamlThickness } from '../utils/css'
import './WinCheckBox.css'

type Checked = boolean | null

type Props = {
  Content?: string | number
  IsChecked?: Checked
  IsThreeState?: boolean
  IsEnabled?: boolean
  Margin?: string
  className?: string
  children?: ReactNode
  onIsCheckedChange?: (value: Checked) => void
  onChecked?: () => void
  onUnchecked?: () => void
  onIndeterminate?: () => void
}

export function WinCheckBox({
  Content = '',
  IsChecked,
  IsThreeState = false,
  IsEnabled = true,
  Margin = '',
  className = '',
  children,
  onIsCheckedChange,
  onChecked,
  onUnchecked,
  onIndeterminate
}: Props) {
  const [local, setLocal] = useState<Checked>(false)
  const controlled = IsChecked !== undefined
  const current = controlled ? IsChecked : local
  const disabled = IsEnabled === false
  const isChecked = current === true
  const isIndeterminate = IsThreeState && current === null

  const emitState = (value: Checked) => {
    if (!controlled) setLocal(value)
    onIsCheckedChange?.(value)
    if (value === true) onChecked?.()
    else if (value === null) onIndeterminate?.()
    else onUnchecked?.()
  }

  const toggle = () => {
    if (disabled) return
    if (IsThreeState) {
      if (current === false) emitState(true)
      else if (current === true) emitState(null)
      else emitState(false)
      return
    }
    emitState(!isChecked)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      toggle()
    }
  }

  return (
    <div
      className={[
        'win-checkbox',
        isChecked ? 'is-checked' : '',
        !isChecked && !isIndeterminate ? 'is-unchecked' : '',
        isIndeterminate ? 'is-indeterminate' : '',
        disabled ? 'is-disabled' : '',
        className
      ]
        .filter(Boolean)
        .join(' ')}
      style={Margin ? { margin: xamlThickness(Margin) } : undefined}
      tabIndex={disabled ? -1 : 0}
      role="checkbox"
      aria-checked={isIndeterminate ? 'mixed' : isChecked}
      aria-disabled={disabled}
      onClick={toggle}
      onKeyDown={onKeyDown}
    >
      <span className="checkbox-box" aria-hidden>
        <span className={`checkbox-glyph check-glyph ${isChecked ? 'checked' : ''} ${isIndeterminate ? 'hidden' : ''}`.trim()}>
          &#xE73E;
        </span>
        {isIndeterminate ? <span className="checkbox-glyph indeterminate-glyph">&#xE73C;</span> : null}
      </span>
      <span className="checkbox-content">{children ?? Content}</span>
    </div>
  )
}

export default WinCheckBox
