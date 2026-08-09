import { useState, type ReactNode } from 'react'
import { useI18n } from '../i18n'
import WinButton from './WinButton'
import WinTextBlock from './WinTextBlock'
import './WinInfoBar.css'

type Severity = 'Informational' | 'Success' | 'Warning' | 'Error'

type Props = {
  Title?: string
  Message?: string
  Severity?: Severity
  IsOpen?: boolean
  IsClosable?: boolean
  className?: string
  actionButton?: ReactNode
  children?: ReactNode
  onIsOpenChange?: (open: boolean) => void
  onClose?: () => void
}

const icons: Record<Severity, string> = {
  Informational: '\uE946',
  Success: '\uE73E',
  Warning: '\uE7BA',
  Error: '\uE783'
}

export function WinInfoBar({
  Title = '',
  Message = '',
  Severity = 'Informational',
  IsOpen,
  IsClosable = true,
  className = '',
  actionButton,
  children,
  onIsOpenChange,
  onClose
}: Props) {
  const { t } = useI18n()
  const [internalOpen, setInternalOpen] = useState(true)
  const open = IsOpen ?? internalOpen

  if (!open) return null

  const close = () => {
    setInternalOpen(false)
    onIsOpenChange?.(false)
    onClose?.()
  }

  const severityClass = `win-infobar-${Severity.toLowerCase()}`

  return (
    <section
      className={['win-infobar', severityClass, className].filter(Boolean).join(' ')}
      role="alert"
      aria-live={Severity === 'Error' ? 'assertive' : 'polite'}
    >
      <div className="win-infobar-layout">
        <div className="win-infobar-standard-icon-area" aria-hidden>
          <WinTextBlock className="win-infobar-standard-icon" Text={icons[Severity]} FontSize={16} LineHeight={16} />
        </div>
        <div className="win-infobar-panel">
          {Title ? (
            <WinTextBlock className="win-infobar-title" Text={Title} FontSize={14} FontWeight={600} LineHeight={20} TextWrapping="WrapWholeWords" />
          ) : null}
          {Message ? (
            <WinTextBlock className="win-infobar-message" Text={Message} FontSize={14} LineHeight={20} TextWrapping="WrapWholeWords" />
          ) : null}
          {actionButton ? <div className="win-infobar-action">{actionButton}</div> : null}
        </div>
        {children ? <div className="win-infobar-content-area">{children}</div> : null}
        {IsClosable ? (
          <WinButton className="win-infobar-close-button" Style="SubtleButtonStyle" onClick={close}>
            <span className="win-infobar-close-glyph" aria-label={t('text.close')}>&#xE711;</span>
          </WinButton>
        ) : null}
      </div>
    </section>
  )
}

export default WinInfoBar
