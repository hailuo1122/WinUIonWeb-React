import type { CSSProperties, ReactNode } from 'react'
import { cssLength, xamlThickness } from '../utils/css'
import './WinStackPanel.css'

type Props = {
  Orientation?: 'Horizontal' | 'Vertical' | string
  Spacing?: string | number
  Width?: string | number
  Height?: string | number
  Background?: string
  Padding?: string | number
  Margin?: string | number
  HorizontalAlignment?: string
  HorizontalContentAlignment?: string
  VerticalAlignment?: string
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

export function WinStackPanel({
  Orientation = 'Vertical',
  Spacing = 0,
  Width = '',
  Height = '',
  Background = '',
  Padding = '',
  Margin = '',
  HorizontalAlignment = '',
  HorizontalContentAlignment = 'Stretch',
  VerticalAlignment = '',
  className = '',
  style,
  children
}: Props) {
  const horizontal = String(Orientation).toLowerCase() === 'horizontal'
  const alignMap: Record<string, string> = {
    Left: 'flex-start',
    Center: 'center',
    Right: 'flex-end',
    Stretch: 'stretch'
  }

  const rootStyle: CSSProperties = {
    ...style,
    flexDirection: horizontal ? 'row' : 'column',
    gap: cssLength(Spacing) || undefined,
    justifyContent: horizontal ? (alignMap[HorizontalContentAlignment] ?? 'flex-start') : 'flex-start',
    alignItems: horizontal
      ? 'center'
      : (alignMap[HorizontalContentAlignment] ?? 'stretch')
  }
  if (Width !== '') rootStyle.width = cssLength(Width)
  if (Height !== '') rootStyle.height = cssLength(Height)
  if (Background) rootStyle.background = Background
  if (Padding !== '') rootStyle.padding = xamlThickness(Padding)
  if (Margin !== '') rootStyle.margin = xamlThickness(Margin)
  if (HorizontalAlignment) rootStyle.justifySelf = HorizontalAlignment.toLowerCase()
  if (VerticalAlignment) rootStyle.alignSelf = VerticalAlignment.toLowerCase()

  return (
    <div className={`win-stack-panel ${className}`.trim()} style={rootStyle}>
      {children}
    </div>
  )
}

export default WinStackPanel
