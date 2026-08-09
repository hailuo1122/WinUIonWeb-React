import { useEffect, useRef, useState, type CSSProperties } from 'react'
import './WinRichEditBox.css'

type Command = {
  Label?: string
  Icon?: string
  'ToolTipService.ToolTip'?: string
  Click?: () => void
}

type Props = {
  Text?: string
  Html?: string
  PlaceholderText?: string
  ShowFormattingCommands?: boolean
  PrimaryCommands?: Command[]
  Width?: string | number
  Height?: string | number
  IsEnabled?: boolean
  className?: string
  style?: CSSProperties
  onTextChange?: (text: string) => void
  onHtmlChange?: (html: string) => void
}

/**
 * Simplified RichEditBox: a contentEditable rich text editor with an optional
 * formatting command bar (bold/italic/underline via execCommand).
 */
export function WinRichEditBox({
  Text = '',
  Html = '',
  PlaceholderText = '',
  ShowFormattingCommands = true,
  PrimaryCommands = [],
  Width = '',
  Height = '',
  IsEnabled = true,
  className = '',
  style,
  onTextChange,
  onHtmlChange
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [hasContent, setHasContent] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (Html !== '' && element.innerHTML !== Html) {
      element.innerHTML = Html
      setHasContent(true)
    }
  }, [Html])

  const exec = (command: string, value?: string) => {
    ref.current?.focus()
    document.execCommand(command, false, value)
    emitChange()
  }

  const emitChange = () => {
    const element = ref.current
    if (!element) return
    onTextChange?.(element.innerText)
    onHtmlChange?.(element.innerHTML)
    setHasContent(element.innerText.trim().length > 0)
  }

  const rootStyle: CSSProperties = { ...style }
  if (Width !== '') rootStyle.width = typeof Width === 'number' ? `${Width}px` : Width
  if (Height !== '') rootStyle.height = typeof Height === 'number' ? `${Height}px` : Height

  return (
    <div
      className={`win-richtextbox ${!IsEnabled ? 'is-disabled' : ''} ${className}`.trim()}
      style={rootStyle}
    >
      {ShowFormattingCommands || PrimaryCommands.length > 0 ? (
        <div className="win-richtextbox-toolbar">
          {ShowFormattingCommands ? (
            <>
              <button
                type="button"
                className="win-richtextbox-tool"
                title="Bold"
                onClick={() => exec('bold')}
              >
                <span className="icon">&#xE8DD;</span>
              </button>
              <button
                type="button"
                className="win-richtextbox-tool"
                title="Italic"
                onClick={() => exec('italic')}
              >
                <span className="icon">&#xE8DB;</span>
              </button>
              <button
                type="button"
                className="win-richtextbox-tool"
                title="Underline"
                onClick={() => exec('underline')}
              >
                <span className="icon">&#xE8DC;</span>
              </button>
            </>
          ) : null}
          {PrimaryCommands.map((command, index) => (
            <button
              key={`${command.Label ?? 'cmd'}-${index}`}
              type="button"
              className="win-richtextbox-tool"
              title={command['ToolTipService.ToolTip'] ?? command.Label ?? ''}
              onClick={() => command.Click?.()}
            >
              {command.Icon ? <span className="icon">{command.Icon}</span> : (command.Label ?? '')}
            </button>
          ))}
        </div>
      ) : null}
      <div className="win-richtextbox-surface">
        <div
          ref={ref}
          className={`win-richtextbox-editor ${hasContent ? '' : 'is-empty'}`}
          contentEditable={IsEnabled}
          suppressContentEditableWarning
          data-placeholder={PlaceholderText}
          onInput={emitChange}
          onBlur={emitChange}
        />
      </div>
    </div>
  )
}

export default WinRichEditBox
