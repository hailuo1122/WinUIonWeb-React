import type { CSSProperties, ReactNode } from 'react'
import './WinRichTextBlock.css'

type Props = {
  IsTextSelectionEnabled?: boolean
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

/** Simplified RichTextBlock: rich text display container. */
export function WinRichTextBlock({
  IsTextSelectionEnabled = false,
  className = '',
  style,
  children
}: Props) {
  return (
    <div
      className={[
        'win-richtextblock',
        IsTextSelectionEnabled ? 'is-selectable' : '',
        className
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
    >
      {children}
    </div>
  )
}

export default WinRichTextBlock
