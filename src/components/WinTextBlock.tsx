import type { CSSProperties, ReactNode } from 'react'
import { cssLength, xamlThickness } from '../utils/css'
import './WinTextBlock.css'

type Props = {
  Text?: string | number
  FontSize?: string | number
  FontWeight?: string | number
  FontFamily?: string
  FontStyle?: string
  CharacterSpacing?: string | number
  LineHeight?: string | number
  Margin?: string
  Foreground?: string
  TextWrapping?: 'NoWrap' | 'Wrap' | 'WrapWholeWords'
  TextTrimming?: string
  IsTextSelectionEnabled?: boolean
  SelectionHighlightColor?: string
  className?: string
  style?: CSSProperties
  id?: string
  children?: ReactNode
}

export function WinTextBlock({
  Text = '',
  FontSize,
  FontWeight,
  FontFamily,
  FontStyle,
  CharacterSpacing,
  LineHeight,
  Margin,
  Foreground,
  TextWrapping,
  TextTrimming,
  IsTextSelectionEnabled = false,
  SelectionHighlightColor,
  className = '',
  style,
  id,
  children
}: Props) {
  const textBlockStyle: CSSProperties = { ...style }
  if (FontSize !== undefined && FontSize !== '') textBlockStyle.fontSize = cssLength(FontSize)
  if (FontWeight !== undefined && FontWeight !== '') textBlockStyle.fontWeight = FontWeight as CSSProperties['fontWeight']
  if (FontFamily) textBlockStyle.fontFamily = FontFamily
  if (FontStyle) textBlockStyle.fontStyle = FontStyle.toLowerCase() as CSSProperties['fontStyle']
  if (CharacterSpacing !== undefined && CharacterSpacing !== '') {
    const spacing = typeof CharacterSpacing === 'number' ? CharacterSpacing : Number(CharacterSpacing)
    if (Number.isFinite(spacing)) textBlockStyle.letterSpacing = `${spacing / 1000}em`
  }
  if (LineHeight !== undefined && LineHeight !== '') textBlockStyle.lineHeight = cssLength(LineHeight)
  if (Margin) textBlockStyle.margin = xamlThickness(Margin)
  if (Foreground) textBlockStyle.color = Foreground
  if (TextWrapping === 'Wrap' || TextWrapping === 'WrapWholeWords') {
    textBlockStyle.whiteSpace = 'normal'
    textBlockStyle.overflowWrap = 'break-word'
  } else if (TextWrapping === 'NoWrap') {
    textBlockStyle.whiteSpace = 'nowrap'
  }
  if (TextTrimming === 'CharacterEllipsis' || TextTrimming === 'WordEllipsis') {
    textBlockStyle.overflow = 'hidden'
    textBlockStyle.textOverflow = 'ellipsis'
    textBlockStyle.whiteSpace = textBlockStyle.whiteSpace || 'nowrap'
  }
  textBlockStyle.userSelect = IsTextSelectionEnabled ? 'text' : 'none'
  if (SelectionHighlightColor) {
    Object.assign(textBlockStyle, { '--win-text-selection-color': SelectionHighlightColor })
  }

  return (
    <span
      id={id}
      className={`win-text-block ${IsTextSelectionEnabled ? 'is-selectable' : ''} ${className}`.trim()}
      style={textBlockStyle}
    >
      {children ?? Text}
    </span>
  )
}

export default WinTextBlock
