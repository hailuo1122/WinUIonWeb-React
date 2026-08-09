import type { ReactNode } from 'react'
import WinSplitButton from './WinSplitButton'
import type { MenuFlyoutItem } from './WinMenuFlyout'

type Props = {
  Content?: string | number
  IsChecked?: boolean
  IsEnabled?: boolean
  Theme?: string
  Options?: Array<string | MenuFlyoutItem>
  className?: string
  children?: ReactNode
  flyout?: ReactNode | ((close: () => void) => ReactNode)
  onIsCheckedChange?: (checked: boolean) => void
  onClick?: () => void
  onSelect?: (item: MenuFlyoutItem) => void
}

export function WinToggleSplitButton({
  Content = '',
  IsChecked = false,
  IsEnabled = true,
  Theme = '',
  Options = [],
  className = '',
  children,
  flyout,
  onIsCheckedChange,
  onClick,
  onSelect
}: Props) {
  return (
    <WinSplitButton
      className={`${IsChecked ? 'is-checked' : ''} ${className}`.trim()}
      Content={Content}
      IsEnabled={IsEnabled}
      Theme={Theme}
      Options={Options}
      flyout={flyout}
      onClick={() => {
        onIsCheckedChange?.(!IsChecked)
        onClick?.()
      }}
      onSelect={onSelect}
    >
      {children}
    </WinSplitButton>
  )
}

export default WinToggleSplitButton
