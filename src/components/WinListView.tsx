import { useEffect, useState, type ReactNode } from 'react'
import WinScrollViewer from './WinScrollViewer'
import './WinListView.css'

type Props<T = unknown> = {
  ItemsSource?: T[]
  SelectionMode?: 'None' | 'Single' | 'Multiple'
  SelectedItems?: T[]
  IsItemClickEnabled?: boolean
  className?: string
  style?: React.CSSProperties
  renderItem?: (item: T, index: number) => ReactNode
  children?: (item: T, index: number) => ReactNode
  onSelectedItemsChange?: (items: T[]) => void
  onItemClick?: (payload: { item: T; index: number }) => void
  onSelectionChanged?: (payload: { SelectedItems: T[] }) => void
}

export function WinListView<T = unknown>({
  ItemsSource = [],
  SelectionMode = 'Single',
  SelectedItems,
  IsItemClickEnabled = true,
  className = '',
  style,
  renderItem,
  children,
  onSelectedItemsChange,
  onItemClick,
  onSelectionChanged
}: Props<T>) {
  const [internalSelected, setInternalSelected] = useState<T[]>(SelectedItems ?? [])

  useEffect(() => {
    if (SelectedItems) setInternalSelected(SelectedItems)
  }, [SelectedItems])

  const selected = SelectedItems ?? internalSelected

  const isSelected = (item: T) => selected.includes(item)

  const select = (item: T, index: number) => {
    if (!IsItemClickEnabled || SelectionMode === 'None') {
      onItemClick?.({ item, index })
      return
    }

    let next: T[]
    if (SelectionMode === 'Multiple') {
      next = isSelected(item) ? selected.filter((x) => x !== item) : [...selected, item]
    } else {
      next = [item]
    }

    setInternalSelected(next)
    onSelectedItemsChange?.(next)
    onSelectionChanged?.({ SelectedItems: next })
    onItemClick?.({ item, index })
  }

  const render = children ?? renderItem

  return (
    <div className={`win-list-view ${className}`.trim()} style={style}>
      <WinScrollViewer className="win-list-viewport" VerticalScrollBarVisibility="Auto">
        <div className="win-list-content">
          {ItemsSource.map((item, index) => (
            <div
              key={index}
              className={`win-list-item ${isSelected(item) ? 'selected' : ''} ${IsItemClickEnabled ? 'clickEnabled' : ''}`}
              onClick={() => select(item, index)}
            >
              <div className={`list-indicator ${isSelected(item) ? 'active' : ''}`} />
              <div className="win-list-item-body">
                {render ? render(item, index) : String(item)}
              </div>
            </div>
          ))}
        </div>
      </WinScrollViewer>
    </div>
  )
}

export default WinListView
