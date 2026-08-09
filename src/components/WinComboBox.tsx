import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { useI18n } from '../i18n'
import { cssLength } from '../utils/css'
import WinTextBlock from './WinTextBlock'
import './WinButton.css'
import './WinComboBox.css'

type Item = string | number | Record<string, unknown>

type Props = {
  ItemsSource?: Item[]
  Header?: string
  PlaceholderText?: string
  IsEnabled?: boolean
  SelectedIndex?: number
  SelectedItem?: Item
  DisplayMemberPath?: string
  SelectedValuePath?: string
  Width?: string | number
  className?: string
  onSelectedIndexChange?: (index: number) => void
  onSelectedItemChange?: (item: Item | undefined) => void
  onSelectionChanged?: (payload: { SelectedIndex: number; SelectedItem: Item | undefined }) => void
}

function getLabel(item: Item | undefined, path: string, placeholder: string) {
  if (item === undefined || item === null) return placeholder
  if (typeof item === 'string' || typeof item === 'number') return String(item)
  if (path && item[path] != null) return String(item[path])
  return String(item.Text ?? item.Content ?? item.label ?? item)
}

export function WinComboBox({
  ItemsSource = [],
  Header = '',
  PlaceholderText = '',
  IsEnabled = true,
  SelectedIndex,
  SelectedItem,
  DisplayMemberPath = '',
  Width = '',
  className = '',
  onSelectedIndexChange,
  onSelectedItemChange,
  onSelectionChanged
}: Props) {
  const { t } = useI18n()
  const listBoxId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [internalIndex, setInternalIndex] = useState(-1)
  const [flyoutStyle, setFlyoutStyle] = useState<CSSProperties>({})

  const index = useMemo(() => {
    if (SelectedIndex !== undefined) return SelectedIndex
    if (SelectedItem !== undefined) {
      const found = ItemsSource.findIndex((item) => item === SelectedItem)
      return found
    }
    return internalIndex
  }, [SelectedIndex, SelectedItem, ItemsSource, internalIndex])

  const selected = index >= 0 ? ItemsSource[index] : undefined
  const selectedLabel = getLabel(selected, DisplayMemberPath, PlaceholderText || t('text.select'))

  useEffect(() => {
    if (!open || !btnRef.current) return
    const rect = btnRef.current.getBoundingClientRect()
    const maxHeight = Math.min(504, window.innerHeight - rect.bottom - 12)
    const opensUp = maxHeight < 120 && rect.top > window.innerHeight - rect.bottom
    setFlyoutStyle({
      left: `${rect.left}px`,
      width: `${rect.width}px`,
      top: opensUp ? undefined : `${rect.bottom + 4}px`,
      bottom: opensUp ? `${window.innerHeight - rect.top + 4}px` : undefined,
      maxHeight: `${opensUp ? Math.min(504, rect.top - 12) : maxHeight}px`
    })
  }, [open])

  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        const flyout = document.querySelector('.win-combo-flyout')
        if (flyout?.contains(e.target as Node)) return
        setOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('mousedown', onDoc)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('mousedown', onDoc)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const select = (next: number) => {
    if (!IsEnabled) return
    setInternalIndex(next)
    const item = ItemsSource[next]
    onSelectedIndexChange?.(next)
    onSelectedItemChange?.(item)
    onSelectionChanged?.({ SelectedIndex: next, SelectedItem: item })
    setOpen(false)
  }

  const rootStyle: CSSProperties = Width !== '' ? { width: cssLength(Width) } : {}

  return (
    <div
      ref={rootRef}
      className={`win-combo-box ${!IsEnabled ? 'is-disabled' : ''} ${open ? 'is-drop-down-open' : ''} ${className}`.trim()}
      style={rootStyle}
    >
      {Header ? <WinTextBlock className="win-combo-header" Text={Header} /> : null}
      <button
        ref={btnRef}
        type="button"
        className="win-btn DefaultButtonStyle win-combo-btn"
        role="combobox"
        aria-controls={listBoxId}
        aria-expanded={open}
        disabled={!IsEnabled}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={`win-combo-content ${index < 0 ? 'is-placeholder' : ''}`.trim()}>{selectedLabel}</span>
        <span className={`icon chevron win-combo-chevron ${open ? 'open' : ''}`} aria-hidden>
          &#xE70D;
        </span>
      </button>

      {open && typeof document !== 'undefined'
        ? createPortal(
            <>
              <div className="win-combo-overlay" onPointerDown={() => setOpen(false)} />
              <div
                id={listBoxId}
                className="win-combo-flyout win-theme-scope is-positioned"
                style={flyoutStyle}
                role="listbox"
                onPointerDown={(e) => e.stopPropagation()}
              >
                <div className="win-combo-scroll-viewer">
                  <div className="win-combo-items-presenter">
                    {ItemsSource.map((item, i) => (
                      <button
                        key={i}
                        type="button"
                        className={`win-combo-item ${index === i ? 'selected' : ''}`}
                        role="option"
                        aria-selected={index === i}
                        onClick={() => select(i)}
                      >
                        <span className="win-combo-item-layout">
                          {index === i ? <span className="win-combo-item-pill" /> : null}
                          <span className="win-combo-item-content">
                            {getLabel(item, DisplayMemberPath, '')}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>,
            document.body
          )
        : null}
    </div>
  )
}

export default WinComboBox
