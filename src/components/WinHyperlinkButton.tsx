import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import { cssLength, xamlThickness, type StyleMap } from '../utils/css'
import './WinHyperlinkButton.css'

type Props = {
  Content?: string | number
  NavigateUri?: string
  TargetName?: string
  IsEnabled?: boolean
  Background?: string
  Foreground?: string
  Width?: string | number
  Height?: string | number
  Margin?: string
  Padding?: string
  HorizontalAlignment?: string
  className?: string
  children?: ReactNode
  onClick?: (event: MouseEvent) => void
}

export function WinHyperlinkButton({
  Content = '',
  NavigateUri = '',
  TargetName = '',
  IsEnabled = true,
  Background,
  Foreground,
  Width,
  Height,
  Margin,
  Padding,
  HorizontalAlignment,
  className = '',
  children,
  onClick
}: Props) {
  const disabled = IsEnabled === false
  const style: StyleMap = {}
  if (Width !== undefined && Width !== '') style.width = cssLength(Width)
  if (Height !== undefined && Height !== '') style.height = cssLength(Height)
  if (Margin) style.margin = xamlThickness(Margin)
  if (Padding) style.padding = xamlThickness(Padding)
  if (Background) style.background = Background
  if (Foreground) style.color = Foreground
  if (HorizontalAlignment) {
    const map: Record<string, string> = {
      left: 'flex-start',
      center: 'center',
      right: 'flex-end',
      stretch: 'stretch'
    }
    style.alignSelf = map[HorizontalAlignment.toLowerCase()] || HorizontalAlignment.toLowerCase()
  }

  const classNames = ['win-hyperlink-button', disabled ? 'disabled' : '', className].filter(Boolean).join(' ')

  if (NavigateUri) {
    return (
      <a
        className={classNames}
        style={style as CSSProperties}
        href={NavigateUri}
        target={TargetName || '_self'}
        rel={TargetName === '_blank' ? 'noopener noreferrer' : undefined}
        aria-disabled={disabled}
        onClick={(e) => {
          if (disabled) {
            e.preventDefault()
            e.stopPropagation()
            return
          }
          onClick?.(e)
        }}
      >
        {children ?? Content}
      </a>
    )
  }

  return (
    <button type="button" className={classNames} style={style as CSSProperties} disabled={disabled} onClick={onClick}>
      {children ?? Content}
    </button>
  )
}

export default WinHyperlinkButton
