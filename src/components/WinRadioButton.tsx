import { useId, type ReactNode } from 'react'
import { xamlThickness } from '../utils/css'
import WinTextBlock from './WinTextBlock'
import './WinRadioButton.css'

type Props = {
  Content?: string | number
  IsChecked?: boolean
  IsEnabled?: boolean
  GroupName?: string
  Margin?: string
  className?: string
  children?: ReactNode
  onIsCheckedChange?: (checked: boolean) => void
  onChecked?: () => void
}

export function WinRadioButton({
  Content = '',
  IsChecked = false,
  IsEnabled = true,
  GroupName = '',
  Margin = '',
  className = '',
  children,
  onIsCheckedChange,
  onChecked
}: Props) {
  const autoName = useId()
  const name = GroupName || autoName

  return (
    <label
      className={`win-radio-button ${IsChecked ? 'is-checked' : ''} ${!IsEnabled ? 'is-disabled' : ''} ${className}`.trim()}
      style={Margin ? { margin: xamlThickness(Margin) } : undefined}
    >
      <input
        className="win-radio-input"
        type="radio"
        name={name}
        checked={IsChecked}
        disabled={!IsEnabled}
        onChange={() => {
          onIsCheckedChange?.(true)
          onChecked?.()
        }}
      />
      <span className="win-radio-glyph" aria-hidden>
        <span className="win-radio-check" />
      </span>
      <WinTextBlock className="win-radio-content">{children ?? Content}</WinTextBlock>
    </label>
  )
}

export default WinRadioButton
