import { useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { useI18n } from '../i18n'
import { cssLength } from '../utils/css'
import './WinTextBox.css'

type Props = {
  Text?: string
  PlaceholderText?: string
  Header?: string
  Description?: string
  AcceptsReturn?: boolean
  IsReadOnly?: boolean
  IsEnabled?: boolean
  MaxLength?: number
  Width?: string | number
  Foreground?: string
  ShowDeleteButton?: boolean
  type?: 'text' | 'password'
  className?: string
  actions?: ReactNode
  children?: ReactNode
  onTextChange?: (value: string) => void
  onFocus?: () => void
  onBlur?: () => void
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}

export function WinTextBox({
  Text,
  PlaceholderText = '',
  Header = '',
  Description = '',
  AcceptsReturn = false,
  IsReadOnly = false,
  IsEnabled = true,
  MaxLength = 0,
  Width = '',
  Foreground = '',
  ShowDeleteButton = true,
  type = 'text',
  className = '',
  actions,
  onTextChange,
  onFocus,
  onBlur,
  onKeyDown
}: Props) {
  const { t } = useI18n()
  const [internalText, setInternalText] = useState(Text ?? '')
  const [isFocused, setIsFocused] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const currentText = Text ?? internalText
  const disabled = IsEnabled === false
  const showDelete =
    ShowDeleteButton && !disabled && !IsReadOnly && currentText.length > 0 && isFocused && type !== 'password'

  const rootStyle = useMemo<CSSProperties>(() => {
    const style: CSSProperties = {}
    if (Width !== '') style.width = cssLength(Width)
    if (Foreground) style.color = Foreground
    return style
  }, [Foreground, Width])

  const setText = (value: string) => {
    setInternalText(value)
    onTextChange?.(value)
  }

  const clearText = () => setText('')

  const fieldProps = {
    className: `win-textbox-field${AcceptsReturn ? ' win-textbox-textarea' : ''}`,
    value: currentText,
    placeholder: PlaceholderText,
    readOnly: IsReadOnly,
    disabled,
    maxLength: MaxLength > 0 ? MaxLength : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setText(e.target.value),
    onFocus: () => {
      setIsFocused(true)
      onFocus?.()
    },
    onBlur: () => {
      setIsFocused(false)
      onBlur?.()
    },
    onKeyDown,
    onPointerEnter: () => setIsHovered(true),
    onPointerLeave: () => setIsHovered(false)
  }

  return (
    <div
      className={[
        'win-textbox',
        IsReadOnly ? 'is-readonly' : '',
        disabled ? 'is-disabled' : '',
        isFocused ? 'is-focused' : '',
        isHovered ? 'is-hovered' : '',
        className
      ]
        .filter(Boolean)
        .join(' ')}
      style={rootStyle}
    >
      {Header ? <div className="win-textbox-header">{Header}</div> : null}
      <div
        className="win-textbox-border"
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
      >
        <div className="win-textbox-focus-border" aria-hidden />
        <div className="win-textbox-content">
          {AcceptsReturn ? (
            <textarea {...fieldProps} />
          ) : (
            <input type={type} {...fieldProps} />
          )}
          {showDelete ? (
            <button
              className="win-textbox-delete-button"
              type="button"
              aria-label={t('text.clear-text')}
              onPointerDown={(e) => e.preventDefault()}
              onClick={clearText}
            >
              <span className="win-textbox-delete-button-layout">
                <span className="win-textbox-delete-glyph">&#xE894;</span>
              </span>
            </button>
          ) : null}
          {actions}
        </div>
      </div>
      {Description ? <div className="win-textbox-description">{Description}</div> : null}
    </div>
  )
}

export default WinTextBox
