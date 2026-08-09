import type { CSSProperties, ReactNode } from 'react'
import './WinVariableSizedWrapGrid.css'

type Props = {
  ItemWidth?: string | number
  ItemHeight?: string | number
  MaximumRowsOrColumns?: number
  Orientation?: 'Horizontal' | 'Vertical' | string
  Width?: string | number
  Height?: string | number
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

/**
 * Simplified VariableSizedWrapGrid: wraps children into a grid using CSS grid
 * auto placement. Children can span multiple cells by passing an inline style
 * with gridRow/gridColumn (e.g. 'span 2').
 */
export function WinVariableSizedWrapGrid({
  ItemWidth = 44,
  ItemHeight = 44,
  MaximumRowsOrColumns = 0,
  Orientation = 'Horizontal',
  Width = '',
  Height = '',
  className = '',
  style,
  children
}: Props) {
  const itemSize = (value: string | number) =>
    typeof value === 'number' ? `${value}px` : value

  const rootStyle: CSSProperties = {
    ...style,
    display: 'grid',
    gridAutoFlow: String(Orientation).toLowerCase() === 'vertical' ? 'column' : 'row',
    gridTemplateColumns: `repeat(${Math.max(1, Number(MaximumRowsOrColumns) || 1)}, ${itemSize(ItemWidth)})`,
    gridAutoRows: itemSize(ItemHeight)
  }
  if (Width !== '') rootStyle.width = itemSize(Width)
  if (Height !== '') rootStyle.height = itemSize(Height)

  return (
    <div className={`win-variable-sized-wrap-grid ${className}`.trim()} style={rootStyle}>
      {children}
    </div>
  )
}

export default WinVariableSizedWrapGrid
