import type { CSSProperties, ReactNode } from 'react'
import { cssLength, xamlThickness } from '../utils/css'
import './WinBorder.css'

type Props = {
  BorderThickness?: string | number
  BorderBrush?: string
  Background?: string
  CornerRadius?: string | number
  Padding?: string | number
  Margin?: string | number
  Width?: string | number
  Height?: string | number
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

export function WinBorder({
  BorderThickness = 1,
  BorderBrush = 'var(--card-stroke)',
  Background = 'transparent',
  CornerRadius = 0,
  Padding = '',
  Margin = '',
  Width = '',
  Height = '',
  className = '',
  style,
  children
}: Props) {
  const rootStyle: CSSProperties = {
    ...style,
    borderStyle: 'solid',
    borderColor: BorderBrush,
    borderWidth: typeof BorderThickness === 'number' ? `${BorderThickness}px` : BorderThickness,
    background: Background,
    borderRadius: cssLength(CornerRadius) || undefined
  }
  if (Padding !== '') rootStyle.padding = xamlThickness(Padding)
  if (Margin !== '') rootStyle.margin = xamlThickness(Margin)
  if (Width !== '') rootStyle.width = cssLength(Width)
  if (Height !== '') rootStyle.height = cssLength(Height)

  return (
    <div className={`win-border ${className}`.trim()} style={rootStyle}>
      {children}
    </div>
  )
}

export default WinBorder
