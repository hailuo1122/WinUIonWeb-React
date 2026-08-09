import { useId, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import WinButton from './WinButton'
import WinScrollViewer from './WinScrollViewer'
import WinTextBlock from './WinTextBlock'
import './WinContentDialog.css'

type Props = {
  IsOpen?: boolean
  Title?: string
  PrimaryButtonText?: string
  SecondaryButtonText?: string
  CloseButtonText?: string
  DefaultButton?: 'None' | 'Primary' | 'Secondary' | 'Close'
  IsPrimaryButtonEnabled?: boolean
  IsSecondaryButtonEnabled?: boolean
  IsLightDismissEnabled?: boolean
  Theme?: string
  children?: ReactNode
  onIsOpenChange?: (open: boolean) => void
  onPrimaryButtonClick?: () => void
  onSecondaryButtonClick?: () => void
  onCloseButtonClick?: () => void
  onClosed?: (result: 'Primary' | 'Secondary' | 'None') => void
}

export function WinContentDialog({
  IsOpen,
  Title = '',
  PrimaryButtonText = '',
  SecondaryButtonText = '',
  CloseButtonText = '',
  DefaultButton = 'None',
  IsPrimaryButtonEnabled = true,
  IsSecondaryButtonEnabled = true,
  IsLightDismissEnabled = false,
  Theme = '',
  children,
  onIsOpenChange,
  onPrimaryButtonClick,
  onSecondaryButtonClick,
  onCloseButtonClick,
  onClosed
}: Props) {
  const [localOpen, setLocalOpen] = useState(false)
  const open = IsOpen ?? localOpen
  const titleId = useId()

  const setOpen = (value: boolean) => {
    setLocalOpen(value)
    onIsOpenChange?.(value)
  }

  const closeWithResult = (result: 'Primary' | 'Secondary' | 'None') => {
    if (result === 'Primary') onPrimaryButtonClick?.()
    if (result === 'Secondary') onSecondaryButtonClick?.()
    if (result === 'None') onCloseButtonClick?.()
    setOpen(false)
    onClosed?.(result)
  }

  if (!open || typeof document === 'undefined') return null

  const hasPrimary = Boolean(PrimaryButtonText)
  const hasSecondary = Boolean(SecondaryButtonText)
  const hasClose = Boolean(CloseButtonText)
  const hasCommands = hasPrimary || hasSecondary || hasClose

  const commandClass = [
    hasPrimary && hasSecondary && hasClose ? 'all-visible' : '',
    hasPrimary && hasSecondary && !hasClose ? 'primary-secondary-visible' : '',
    hasPrimary && !hasSecondary && hasClose ? 'primary-close-visible' : '',
    !hasPrimary && hasSecondary && hasClose ? 'secondary-close-visible' : '',
    hasPrimary && !hasSecondary && !hasClose ? 'primary-visible' : '',
    !hasPrimary && hasSecondary && !hasClose ? 'secondary-visible' : '',
    !hasPrimary && !hasSecondary && hasClose ? 'close-visible' : ''
  ]
    .filter(Boolean)
    .join(' ')

  return createPortal(
    <div
      className={`win-content-dialog-overlay win-theme-scope ${Theme === 'light' || Theme === 'dark' ? `theme-${Theme}` : ''}`.trim()}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget && IsLightDismissEnabled) closeWithResult('None')
      }}
    >
      <section className="win-content-dialog" role="dialog" aria-modal aria-labelledby={Title ? titleId : undefined}>
        <WinScrollViewer className="win-content-dialog-content" VerticalScrollBarVisibility="Auto">
          {Title ? (
            <WinTextBlock
              id={titleId}
              className="win-content-dialog-title"
              Text={Title}
              FontSize={20}
              FontWeight={600}
              TextWrapping="WrapWholeWords"
            />
          ) : null}
          <div className="win-content-dialog-body">{children}</div>
        </WinScrollViewer>
        {hasCommands ? (
          <div className={`win-content-dialog-command-space ${commandClass}`.trim()}>
            {hasPrimary ? (
              <WinButton
                className="win-content-dialog-button win-content-dialog-primary"
                Style={DefaultButton === 'Primary' ? 'AccentButtonStyle' : 'DefaultButtonStyle'}
                IsEnabled={IsPrimaryButtonEnabled}
                onClick={() => closeWithResult('Primary')}
              >
                <WinTextBlock Text={PrimaryButtonText} FontSize={14} />
              </WinButton>
            ) : null}
            {hasSecondary ? (
              <WinButton
                className="win-content-dialog-button win-content-dialog-secondary"
                Style={DefaultButton === 'Secondary' ? 'AccentButtonStyle' : 'DefaultButtonStyle'}
                IsEnabled={IsSecondaryButtonEnabled}
                onClick={() => closeWithResult('Secondary')}
              >
                <WinTextBlock Text={SecondaryButtonText} FontSize={14} />
              </WinButton>
            ) : null}
            {hasClose ? (
              <WinButton
                className="win-content-dialog-button win-content-dialog-close"
                Style={DefaultButton === 'Close' ? 'AccentButtonStyle' : 'DefaultButtonStyle'}
                onClick={() => closeWithResult('None')}
              >
                <WinTextBlock Text={CloseButtonText} FontSize={14} />
              </WinButton>
            ) : null}
          </div>
        ) : null}
      </section>
    </div>,
    document.body
  )
}

export default WinContentDialog
