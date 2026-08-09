import { useState, type CSSProperties, type DragEvent, type ReactNode } from 'react'
import WinCheckBox from './WinCheckBox'
import './WinGridView.css'

type Props<T = unknown> = {
  ItemsSource?: T[]
  SelectedItems?: T[]
  SelectionMode?: 'None' | 'Single' | 'Multiple' | 'Extended' | string
  IsItemClickEnabled?: boolean
  CanDragItems?: boolean
  CanReorderItems?: boolean
  AllowDrop?: boolean
  className?: string
  style?: CSSProperties
  renderItem?: (item: T, index: number) => ReactNode
  onItemClick?: (payload: { ClickedItem: T; Index: number }) => void
  onSelectedItemsChange?: (items: T[]) => void
  onItemsSourceChange?: (items: T[]) => void
}

function itemKey(item: unknown, index: number) {
  if (item && typeof item === 'object') {
    const record = item as Record<string, unknown>
    return String(record.id ?? record.Title ?? record.title ?? index)
  }
  return String(index)
}

export function WinGridView<T = unknown>({
  ItemsSource = [],
  SelectedItems,
  SelectionMode = 'Single',
  IsItemClickEnabled = true,
  CanDragItems = false,
  CanReorderItems = false,
  AllowDrop = false,
  className = '',
  style,
  renderItem,
  onItemClick,
  onSelectedItemsChange,
  onItemsSourceChange
}: Props<T>) {
  const [internalSelected, setInternalSelected] = useState<T[]>([])
  const [dragIndex, setDragIndex] = useState(-1)
  const selected = SelectedItems ?? internalSelected
  const multi = SelectionMode === 'Multiple' || SelectionMode === 'Extended'

  const setSelected = (next: T[]) => {
    setInternalSelected(next)
    onSelectedItemsChange?.(next)
  }

  const isSelected = (item: T) => selected.includes(item)

  const selectItem = (item: T) => {
    if (SelectionMode === 'None') return
    if (multi) {
      setSelected(isSelected(item) ? selected.filter((entry) => entry !== item) : [...selected, item])
      return
    }
    setSelected([item])
  }

  const onClickItem = (item: T, index: number) => {
    selectItem(item)
    if (IsItemClickEnabled) onItemClick?.({ ClickedItem: item, Index: index })
  }

  const onDropReorder = (targetIndex: number) => {
    if (!AllowDrop || !CanReorderItems || dragIndex < 0 || dragIndex === targetIndex) return
    const next = [...ItemsSource]
    const [moved] = next.splice(dragIndex, 1)
    if (moved === undefined) return
    next.splice(targetIndex, 0, moved)
    setDragIndex(-1)
    onItemsSourceChange?.(next)
  }

  return (
    <div className={`win-grid-view ${className}`.trim()} style={style}>
      <div className="win-grid-view-inner">
        {ItemsSource.map((item, index) => (
          <div
            key={itemKey(item, index)}
            className={`win-grid-item ${isSelected(item) ? 'selected' : ''} ${IsItemClickEnabled ? 'clickEnabled' : ''} ${dragIndex === index ? 'dragging-source' : ''}`.trim()}
            draggable={CanDragItems}
            onClick={() => onClickItem(item, index)}
            onDragStart={(e: DragEvent) => {
              if (!CanDragItems) return
              setDragIndex(index)
              e.dataTransfer.effectAllowed = 'move'
            }}
            onDragEnd={() => setDragIndex(-1)}
            onDragOver={(e) => {
              if (!AllowDrop || !CanReorderItems) return
              e.preventDefault()
            }}
            onDrop={(e) => {
              e.preventDefault()
              onDropReorder(index)
            }}
          >
            {multi ? (
              <div className="grid-checkbox" onClick={(e) => e.stopPropagation()}>
                <WinCheckBox
                  IsChecked={isSelected(item)}
                  onIsCheckedChange={(checked) => {
                    if (checked) setSelected([...selected, item])
                    else setSelected(selected.filter((entry) => entry !== item))
                  }}
                />
              </div>
            ) : null}
            <div className="grid-item-inner">{renderItem ? renderItem(item, index) : String(item)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WinGridView
