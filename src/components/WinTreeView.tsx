import { useState, type CSSProperties, type DragEvent, type ReactNode } from 'react'
import WinCheckBox from './WinCheckBox'
import './WinTreeView.css'

export type TreeNode = {
  Content?: string
  Name?: string
  expanded?: boolean
  selected?: boolean
  children?: TreeNode[]
  Type?: string
  [key: string]: unknown
}

type DragPayload = {
  node: TreeNode
  parentArr: TreeNode[]
  idx: number
}

type Props = {
  ItemsSource?: TreeNode[]
  SelectionMode?: 'None' | 'Single' | 'Multiple' | 'Extended' | string
  CanDragItems?: boolean
  AllowDrop?: boolean
  depth?: number
  rootItems?: TreeNode[]
  className?: string
  style?: CSSProperties
  renderItem?: (item: TreeNode) => ReactNode
  onItemsSourceChange?: (items: TreeNode[]) => void
  onSelectedItemChange?: (item: TreeNode | null) => void
  onItemInvoked?: (item: TreeNode) => void
}

declare global {
  interface Window {
    __treeDrag?: DragPayload | null
  }
}

function hasChildren(node: TreeNode) {
  return !!node.children?.length
}

function isAllSelected(node: TreeNode): boolean {
  if (!hasChildren(node)) return !!node.selected
  return node.children!.every((c) => isAllSelected(c))
}

function isAnySelected(node: TreeNode): boolean {
  if (!hasChildren(node)) return !!node.selected
  return node.children!.some((c) => isAnySelected(c))
}

function getCheckValue(node: TreeNode): boolean | null {
  if (!hasChildren(node)) return !!node.selected
  if (isAllSelected(node)) return true
  if (isAnySelected(node)) return null
  return false
}

function setAll(node: TreeNode, state: boolean) {
  node.selected = state
  node.children?.forEach((c) => setAll(c, state))
}

function clearSelection(items: TreeNode[]) {
  for (const item of items) {
    item.selected = false
    if (item.children) clearSelection(item.children)
  }
}

function isDescendant(parent: TreeNode, child: TreeNode): boolean {
  if (!parent.children) return false
  for (const c of parent.children) {
    if (c === child || isDescendant(c, child)) return true
  }
  return false
}

function findSelected(items: TreeNode[]): TreeNode | null {
  for (const item of items) {
    if (item.selected) return item
    if (item.children) {
      const nested = findSelected(item.children)
      if (nested) return nested
    }
  }
  return null
}

function TreeBranch({
  items,
  SelectionMode,
  CanDragItems,
  AllowDrop,
  depth,
  rootItems,
  renderItem,
  onItemInvoked,
  bump
}: {
  items: TreeNode[]
  SelectionMode: string
  CanDragItems: boolean
  AllowDrop: boolean
  depth: number
  rootItems: TreeNode[]
  renderItem?: (item: TreeNode) => ReactNode
  onItemInvoked?: (item: TreeNode) => void
  bump: () => void
}) {
  const [hover, setHover] = useState<{ idx: number; pos: string | null }>({ idx: -1, pos: null })

  const onCheck = (node: TreeNode, val: boolean | null) => {
    if (getCheckValue(node) === null) setAll(node, false)
    else setAll(node, val === true)
    bump()
  }

  const toggleSelect = (node: TreeNode) => {
    if (SelectionMode === 'Single') {
      clearSelection(rootItems)
      node.selected = true
    } else if (SelectionMode === 'Multiple' || SelectionMode === 'Extended') {
      const current = getCheckValue(node)
      onCheck(node, current !== true)
      onItemInvoked?.(node)
      return
    }
    onItemInvoked?.(node)
    bump()
  }

  const toggleExpand = (node: TreeNode) => {
    node.expanded = !node.expanded
    bump()
  }

  const removeFromSource = () => {
    const drag = window.__treeDrag
    if (!drag) return
    const idx = drag.parentArr.indexOf(drag.node)
    if (idx > -1) drag.parentArr.splice(idx, 1)
  }

  const onDropNode = (targetNode: TreeNode, idx: number) => {
    if (!AllowDrop) return
    const pos = hover.pos || 'inside'
    setHover({ idx: -1, pos: null })
    const drag = window.__treeDrag
    if (!drag || drag.node === targetNode || isDescendant(drag.node, targetNode)) return
    removeFromSource()
    let newIdx = items.indexOf(targetNode)
    if (newIdx === -1) newIdx = idx
    if (pos === 'top') items.splice(newIdx, 0, drag.node)
    else if (pos === 'bottom') items.splice(newIdx + 1, 0, drag.node)
    else {
      if (!targetNode.children) targetNode.children = []
      targetNode.children.push(drag.node)
      targetNode.expanded = true
    }
    window.__treeDrag = null
    bump()
  }

  return (
    <div
      className={`win-tree-view ${depth === 0 ? 'is-root' : ''}`.trim()}
      onDragOver={(e) => {
        if (!AllowDrop) return
        e.preventDefault()
        e.dataTransfer.dropEffect = 'move'
      }}
      onDrop={(e) => {
        if (!AllowDrop) return
        e.stopPropagation()
        const drag = window.__treeDrag
        if (!drag) return
        removeFromSource()
        items.push(drag.node)
        window.__treeDrag = null
        bump()
      }}
    >
      {items.map((node, idx) => {
        const selected =
          SelectionMode === 'Multiple' || SelectionMode === 'Extended'
            ? getCheckValue(node) === true
            : !!node.selected
        return (
          <div key={`${node.Content ?? node.Name ?? 'node'}-${depth}-${idx}`} className="win-tree-node">
            <div
              className={`tree-item ${selected ? 'selected' : ''} ${hover.idx === idx ? `drop-${hover.pos}` : ''}`.trim()}
              style={{ paddingLeft: depth * 16 + 8 }}
              draggable={CanDragItems}
              onDragStart={(e: DragEvent) => {
                if (!CanDragItems) return
                window.__treeDrag = { node, parentArr: items, idx }
                e.dataTransfer.effectAllowed = 'move'
              }}
              onDragOver={(e) => {
                if (!AllowDrop) return
                e.preventDefault()
                e.stopPropagation()
                e.dataTransfer.dropEffect = 'move'
                const rect = e.currentTarget.getBoundingClientRect()
                const y = e.clientY - rect.top
                let pos = 'inside'
                if (y < rect.height * 0.25) pos = 'top'
                else if (y > rect.height * 0.75) pos = 'bottom'
                setHover({ idx, pos })
              }}
              onDragLeave={() => {
                if (hover.idx === idx) setHover({ idx: -1, pos: null })
              }}
              onDrop={(e) => {
                e.stopPropagation()
                onDropNode(node, idx)
              }}
              onClick={() => toggleSelect(node)}
            >
              <span
                className={`icon tree-chevron ${node.expanded ? 'expanded' : ''} ${!hasChildren(node) ? 'hidden' : ''}`.trim()}
                onClick={(e) => {
                  e.stopPropagation()
                  toggleExpand(node)
                }}
              >
                {'\uE76C'}
              </span>
              {SelectionMode === 'Multiple' || SelectionMode === 'Extended' ? (
                <div className="tree-checkbox" onClick={(e) => e.stopPropagation()}>
                  <WinCheckBox
                    IsThreeState
                    IsChecked={getCheckValue(node)}
                    onIsCheckedChange={(value) => onCheck(node, value)}
                  />
                </div>
              ) : null}
              <div className="tree-item-content">
                {renderItem ? renderItem(node) : <span>{node.Content ?? node.Name ?? ''}</span>}
              </div>
            </div>
            {node.expanded && hasChildren(node) ? (
              <div className="tree-children">
                <TreeBranch
                  items={node.children!}
                  SelectionMode={SelectionMode}
                  CanDragItems={CanDragItems}
                  AllowDrop={AllowDrop}
                  depth={depth + 1}
                  rootItems={rootItems}
                  renderItem={renderItem}
                  onItemInvoked={onItemInvoked}
                  bump={bump}
                />
              </div>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}

export function WinTreeView({
  ItemsSource = [],
  SelectionMode = 'Single',
  CanDragItems = false,
  AllowDrop = false,
  depth = 0,
  rootItems,
  className = '',
  style,
  renderItem,
  onItemsSourceChange,
  onSelectedItemChange,
  onItemInvoked
}: Props) {
  const [, setVersion] = useState(0)

  const bump = () => {
    setVersion((v) => v + 1)
    onItemsSourceChange?.([...ItemsSource])
    onSelectedItemChange?.(findSelected(ItemsSource))
  }

  return (
    <div className={className} style={style}>
      <TreeBranch
        items={ItemsSource}
        SelectionMode={SelectionMode}
        CanDragItems={CanDragItems}
        AllowDrop={AllowDrop}
        depth={depth}
        rootItems={rootItems ?? ItemsSource}
        renderItem={renderItem}
        onItemInvoked={onItemInvoked}
        bump={bump}
      />
    </div>
  )
}

export default WinTreeView
