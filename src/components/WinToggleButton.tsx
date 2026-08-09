import type { MouseEvent, ReactNode } from 'react'
import WinButton from './WinButton'

type Checked = boolean | null

type Props = {
  IsChecked?: Checked
  IsThreeState?: boolean
  IsEnabled?: boolean
  Content?: string | number
  className?: string
  children?: ReactNode
  onIsCheckedChange?: (value: Checked) => void
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
}

export function WinToggleButton({
  IsChecked = false,
  IsThreeState = false,
  IsEnabled = true,
  Content = '',
  className = '',
  children,
  onIsCheckedChange,
  onClick
}: Props) {
  const isChecked = IsChecked === true
  const isIndeterminate = IsChecked === null

  const nextValue = (): Checked => {
    if (!IsThreeState) return !isChecked
    if (IsChecked === false) return true
    if (IsChecked === true) return null
    return false
  }

  return (
    <WinButton
      className={[
        'win-toggle-button',
        isChecked ? 'is-checked' : '',
        isIndeterminate ? 'is-indeterminate' : '',
        className
      ]
        .filter(Boolean)
        .join(' ')}
      Style={isChecked || isIndeterminate ? 'AccentButtonStyle' : ''}
      IsEnabled={IsEnabled}
      Content={Content}
      onClick={(e) => {
        if (IsEnabled === false) return
        const next = nextValue()
        onIsCheckedChange?.(next)
        onClick?.(e)
      }}
    >
      {children}
    </WinButton>
  )
}

export default WinToggleButton
