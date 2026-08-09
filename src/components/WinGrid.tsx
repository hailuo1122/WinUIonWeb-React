import type { CSSProperties, ReactNode } from 'react'
import { cssLength } from '../utils/css'
import './WinGrid.css'

type Props = {
  Width?: string | number
  Height?: string | number
  MinWidth?: string | number
  MaxWidth?: string | number
  Background?: string
  ColumnDefinitions?: string
  RowDefinitions?: string
  ColumnSpacing?: string | number
  RowSpacing?: string | number
  HorizontalAlignment?: string
  VerticalAlignment?: string
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

function gridDefinition(value: string) {
  return String(value || '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      if (part === '*') return '1fr'
      if (/^\d+(\.\d+)?\*$/.test(part)) return `${Number(part.slice(0, -1))}fr`
      if (!Number.isNaN(Number(part))) return `${Number(part)}px`
      return part
    })
    .join(' ')
}

export function WinGrid({
  Width = '',
  Height = '',
  MinWidth = '',
  MaxWidth = '',
  Background = '',
  ColumnDefinitions = '',
  RowDefinitions = '',
  ColumnSpacing = 0,
  RowSpacing = 0,
  HorizontalAlignment = '',
  VerticalAlignment = '',
  className = '',
  style,
  children
}: Props) {
  const rootStyle: CSSProperties = { ...style }
  if (Width !== '') rootStyle.width = cssLength(Width)
  if (Height !== '') rootStyle.height = cssLength(Height)
  if (MinWidth !== '') rootStyle.minWidth = cssLength(MinWidth)
  if (MaxWidth !== '') rootStyle.maxWidth = cssLength(MaxWidth)
  if (Background) rootStyle.background = Background
  if (ColumnDefinitions) rootStyle.gridTemplateColumns = gridDefinition(ColumnDefinitions)
  if (RowDefinitions) rootStyle.gridTemplateRows = gridDefinition(RowDefinitions)
  if (ColumnSpacing !== '') rootStyle.columnGap = cssLength(ColumnSpacing)
  if (RowSpacing !== '') rootStyle.rowGap = cssLength(RowSpacing)
  if (HorizontalAlignment) rootStyle.justifySelf = HorizontalAlignment.toLowerCase()
  if (VerticalAlignment) rootStyle.alignSelf = VerticalAlignment.toLowerCase()

  return (
    <div className={`win-grid ${className}`.trim()} style={rootStyle}>
      {children}
    </div>
  )
}

export default WinGrid
