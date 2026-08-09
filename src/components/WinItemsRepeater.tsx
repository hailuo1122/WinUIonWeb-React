import type { CSSProperties, ReactNode } from 'react'
import { cssLength, xamlThickness } from '../utils/css'
import WinTextBlock from './WinTextBlock'
import './WinItemsRepeater.css'

export type ItemsRepeaterLayout = {
  Type?: string
  type?: string
  Name?: string
  Orientation?: string
  Spacing?: number
  MinItemWidth?: number
  MinItemHeight?: number
  MinRowSpacing?: number
  MinColumnSpacing?: number
  MaximumRowsOrColumns?: number
  ItemWidth?: number
  ItemHeight?: number
}

type Props = {
  ItemsSource?: unknown[] | null
  Layout?: string | ItemsRepeaterLayout
  HorizontalAlignment?: string
  VerticalAlignment?: string
  Margin?: string | number
  MaxWidth?: string | number
  className?: string
  style?: CSSProperties
  renderItem?: (item: unknown, index: number) => ReactNode
  children?: never
}

function normalizeLayout(layout: string | ItemsRepeaterLayout | undefined) {
  const source = typeof layout === 'object' && layout !== null ? layout : { Type: layout }
  const type = source.Type ?? source.type ?? source.Name ?? 'StackLayout'
  return {
    Type: String(type),
    Orientation: source.Orientation ?? 'Vertical',
    Spacing: Number(source.Spacing ?? 0),
    MinItemWidth: Number(source.MinItemWidth ?? source.ItemWidth ?? 120),
    MinItemHeight: Number(source.MinItemHeight ?? source.ItemHeight ?? 80),
    MinRowSpacing: Number(source.MinRowSpacing ?? source.Spacing ?? 0),
    MinColumnSpacing: Number(source.MinColumnSpacing ?? source.Spacing ?? 0),
    MaximumRowsOrColumns: Number(source.MaximumRowsOrColumns ?? 0)
  }
}

function itemKey(item: unknown, index: number) {
  if (item && typeof item === 'object') {
    const record = item as Record<string, unknown>
    return String(record.Id ?? record.id ?? record.Key ?? record.key ?? index)
  }
  return String(index)
}

export function WinItemsRepeater({
  ItemsSource = [],
  Layout = 'StackLayout',
  HorizontalAlignment = 'Stretch',
  VerticalAlignment = 'Top',
  Margin = '',
  MaxWidth,
  className = '',
  style,
  renderItem
}: Props) {
  const items = Array.isArray(ItemsSource) ? ItemsSource : []
  const layout = normalizeLayout(Layout)
  const layoutType = layout.Type.toLowerCase().replace(/vertical|horizontal/, '') || 'stacklayout'
  const resolvedType =
    layout.Type === 'VerticalStackLayout' || layout.Type === 'HorizontalStackLayout'
      ? 'stacklayout'
      : layoutType.includes('uniform')
        ? 'uniformgridlayout'
        : layoutType.includes('activity')
          ? 'activityfeedlayout'
          : layoutType.includes('varied')
            ? 'variedimagesizelayout'
            : 'stacklayout'

  const orientation =
    layout.Type === 'HorizontalStackLayout' || layout.Orientation === 'Horizontal'
      ? 'horizontal'
      : 'vertical'

  const rootStyle = {
    ...style,
    '--items-repeater-spacing': `${layout.Spacing}px`,
    '--items-repeater-min-item-width': `${layout.MinItemWidth}px`,
    '--items-repeater-min-item-height': `${layout.MinItemHeight}px`,
    '--items-repeater-row-spacing': `${layout.MinRowSpacing}px`,
    '--items-repeater-column-spacing': `${layout.MinColumnSpacing}px`,
    ...(layout.MaximumRowsOrColumns > 0
      ? {
          '--items-repeater-grid-template': `repeat(${layout.MaximumRowsOrColumns}, minmax(${layout.MinItemWidth}px, 1fr))`
        }
      : {})
  } as CSSProperties
  if (Margin !== '') rootStyle.margin = xamlThickness(Margin)
  if (MaxWidth !== undefined) rootStyle.maxWidth = cssLength(MaxWidth)
  if (HorizontalAlignment === 'Left') rootStyle.justifyItems = 'start'
  if (HorizontalAlignment === 'Center') rootStyle.justifyItems = 'center'
  if (HorizontalAlignment === 'Right') rootStyle.justifyItems = 'end'
  if (VerticalAlignment === 'Center') rootStyle.alignItems = 'center'
  if (VerticalAlignment === 'Bottom') rootStyle.alignItems = 'end'

  return (
    <div
      className={`win-items-repeater layout-${resolvedType} orientation-${orientation} ${className}`.trim()}
      style={rootStyle}
      role="list"
    >
      {items.map((item, index) => (
        <div key={itemKey(item, index)} className="win-items-repeater-element" data-index={index} role="listitem">
          {renderItem ? renderItem(item, index) : <WinTextBlock Text={String(item)} />}
        </div>
      ))}
    </div>
  )
}

export default WinItemsRepeater
