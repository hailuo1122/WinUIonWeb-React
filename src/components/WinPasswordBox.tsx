import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'
import { cssLength } from '../utils/css'
import WinTextBox from './WinTextBox'
import './WinPasswordBox.css'

type Props = {
  Password?: string
  Header?: string
  Description?: string
  PlaceholderText?: string
  PasswordRevealMode?: 'Peek' | 'Hidden' | 'Visible'
  MaxLength?: number
  IsEnabled?: boolean
  Width?: string | number
  className?: string
  onPasswordChange?: (value: string) => void
}

export function WinPasswordBox({
  Password = '',
  Header = '',
  Description = '',
  PlaceholderText = '',
  PasswordRevealMode = 'Peek',
  MaxLength = 0,
  IsEnabled = true,
  Width = '',
  className = '',
  onPasswordChange
}: Props) {
  const { t } = useI18n()
  const [value, setValue] = useState(Password)
  const [visible, setVisible] = useState(PasswordRevealMode === 'Visible')
  const [peeking, setPeeking] = useState(false)

  useEffect(() => {
    setValue(Password)
  }, [Password])

  const revealed = PasswordRevealMode === 'Visible' || visible || peeking
  const showReveal = PasswordRevealMode !== 'Hidden' && value.length > 0

  const apply = (next: string) => {
    const clipped = MaxLength > 0 ? next.slice(0, MaxLength) : next
    setValue(clipped)
    onPasswordChange?.(clipped)
  }

  return (
    <div
      className={`win-password-box ${className}`.trim()}
      style={Width !== '' ? { width: cssLength(Width) } : undefined}
    >
      <WinTextBox
        className="win-password-textbox"
        Text={value}
        Header={Header}
        Description={Description}
        PlaceholderText={PlaceholderText}
        MaxLength={MaxLength}
        IsEnabled={IsEnabled}
        ShowDeleteButton={false}
        type={revealed ? 'text' : 'password'}
        onTextChange={apply}
        actions={
          showReveal ? (
            <button
              className="win-textbox-action-button win-password-reveal"
              type="button"
              disabled={!IsEnabled}
              aria-label={t('text.reveal-password')}
              onPointerDown={(e) => {
                e.preventDefault()
                if (PasswordRevealMode === 'Peek') setPeeking(true)
              }}
              onPointerUp={() => {
                if (PasswordRevealMode === 'Peek') setPeeking(false)
              }}
              onPointerLeave={() => {
                if (PasswordRevealMode === 'Peek') setPeeking(false)
              }}
              onClick={() => {
                if (PasswordRevealMode === 'Peek') return
                setVisible((v) => !v)
              }}
            >
              <span>{revealed ? '\uF58D' : '\uF58D'}</span>
            </button>
          ) : undefined
        }
      />
    </div>
  )
}

export default WinPasswordBox
