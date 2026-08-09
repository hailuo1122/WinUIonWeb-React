import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import WinScrollViewer from './WinScrollViewer'
import WinCheckBox from './WinCheckBox'
import './WinItemsView.css'

export type ItemsViewLayout = {
  Type: 'StackLayout' | 'UniformGridLayout' | 'LinedFlowLayout' | string
  Spacing?: number
  MinItemWidth?: number
  MinItemHeight?: number
  MinColumnSpacing?: number
  MinRowSpacing?: number
  MaximumRowsOrColumns?: number
  LineHeight?: number
  MinItemSpacing?: number
  LineSpacing?: number
}

type Props<T = unknown> = {
  ItemsSource?: T[]
  renderItem?: (item: T, index: number) => ReactNode
  Layout?: ItemsViewLayout
  SelectionMode?: 'None' | 'Single' | 'Multiple' | 'Extended' | string
  IsItemInvokedEnabled?: boolean
  SelectedItems?: T[]
  className?: string
  style?: CSSProperties
  onItemInvoked?: (payload: { InvokedItem: T; Index: number }) => void
  onSelectedItemsChange?: (items: T[]) => void
  onSelectionChanged?: (payload: { SelectedItems: T[] }) => void
}

/**
 * Simplified ItemsView: presents a collection using a Stack or UniformGrid
 * layout, with selection and item invocation support.
 */
export function WinItemsView<T = unknown>({
  ItemsSource = [],
  renderItem,
  Layout = { Type: 'UniformGridLayout' },
  SelectionMode = 'None',
  IsItemInvokedEnabled = false,
  SelectedItems,
  className = '',
  style,
  onItemInvoked,
  onSelectedItemsChange,
  onSelectionChanged
}: Props<T>) {
  const [internalSelected, setInternalSelected] = useState<T[]>(SelectedItems ?? [])
  const selected = SelectedItems ?? internalSelected
  const multi = SelectionMode === 'Multiple' || SelectionMode === 'Extended'

  useEffect(() => {
    if (SelectedItems) setInternalSelected(SelectedItems)
  }, [SelectedItems])

  const isSelected = (item: T) => selected.includes(item)

  const setSelected = (next: T[]) => {
    setInternalSelected(next)
    onSelectedItemsChange?.(next)
    onSelectionChanged?.({ SelectedItems: next })
  }

  const onClickItem = (item: T, index: number) => {
    if (SelectionMode !== 'None') {
      if (multi) {
        setSelected(isSelected(item) ? selected.filter((x) => x !== item) : [...selected, item])
      } else {
        setSelected([item])
      }
    }
    if (IsItemInvokedEnabled) onItemInvoked?.({ InvokedItem: item, Index: index })
  }

  const layoutType = Layout.Type
  const contentStyle: CSSProperties = {}
  if (layoutType === 'StackLayout') {
    contentStyle.display = 'flex'
    contentStyle.flexDirection = 'column'
    contentStyle.gap = `${Layout.Spacing ?? 0}px`
  } else if (layoutType === 'LinedFlowLayout') {
    contentStyle.display = 'grid'
    contentStyle.gridTemplateColumns = `repeat(auto-fill, minmax(${Layout.MinItemWidth ?? 70}px, 1fr))`
    contentStyle.gap = `${Layout.LineSpacing ?? 5}px ${Layout.MinItemSpacing ?? 5}px`
  } else {
    const maxCols = Layout.MaximumRowsOrColumns || 3
    contentStyle.display = 'grid'
    contentStyle.gridTemplateColumns = `repeat(${maxCols}, minmax(${Layout.MinItemWidth ?? 150}px, 1fr))`
    contentStyle.gap = `${Layout.MinRowSpacing ?? 5}px ${Layout.MinColumnSpacing ?? 5}px`
  }

  return (
    <div className={`win-items-view ${className}`.trim()} style={style}>
      <WinScrollViewer className="win-items-viewport" VerticalScrollBarVisibility="Auto">
        <div className="win-items-container" style={contentStyle}>
          {ItemsSource.map((item, index) => (
            <div
              key={index}
              className={[
                'win-items-item',
                isSelected(item) ? 'selected' : '',
                IsItemInvokedEnabled ? 'clickEnabled' : ''
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => onClickItem(item, index)}
            >
              {multi ? (
                <div className="items-checkbox" onClick={(e) => e.stopPropagation()}>
                  <WinCheckBox
                    IsChecked={isSelected(item)}
                    onIsCheckedChange={(checked) => {
                      setSelected(
                        checked ? [...selected, item] : selected.filter((x) => x !== item)
                      )
                    }}
                  />
                </div>
              ) : null}
              <div className="win-items-item-body">{renderItem ? renderItem(item, index) : String(item)}</div>
            </div>
          ))}
        </div>
      </WinScrollViewer>
    </div>
  )
}

export default WinItemsView
