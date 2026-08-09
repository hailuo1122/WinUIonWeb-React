import type { CSSProperties, ReactNode } from 'react'
import { cssLength } from '../utils/css'
import './WinRelativePanel.css'

type Props = {
  Width?: string | number
  Height?: string | number
  Background?: string
  HorizontalAlignment?: string
  VerticalAlignment?: string
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

export function WinRelativePanel({
  Width = '',
  Height = '',
  Background = '',
  HorizontalAlignment = '',
  VerticalAlignment = '',
  className = '',
  style,
  children
}: Props) {
  const rootStyle: CSSProperties = { ...style }
  if (Width !== '') rootStyle.width = cssLength(Width)
  if (Height !== '') rootStyle.height = cssLength(Height)
  if (Background) rootStyle.background = Background
  if (HorizontalAlignment) rootStyle.justifySelf = HorizontalAlignment.toLowerCase()
  if (VerticalAlignment) rootStyle.alignSelf = VerticalAlignment.toLowerCase()

  return (
    <div className={`win-relative-panel ${className}`.trim()} style={rootStyle}>
      {children}
    </div>
  )
}

export default WinRelativePanel
