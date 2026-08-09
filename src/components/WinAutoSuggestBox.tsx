import { useEffect, useMemo, useRef, useState } from 'react'
import './WinAutoSuggestBox.css'

export type SuggestItem = {
  title: string
  tag?: string
  noResults?: boolean
}

type Props = {
  Text?: string
  PlaceholderText?: string
  ItemsSource?: SuggestItem[]
  className?: string
  onTextChange?: (value: string) => void
  onQuerySubmitted?: (item: SuggestItem | null, query: string) => void
}

export function WinAutoSuggestBox({
  Text = '',
  PlaceholderText = '',
  ItemsSource = [],
  className = '',
  onTextChange,
  onQuerySubmitted
}: Props) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  const items = useMemo(() => ItemsSource, [ItemsSource])

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  return (
    <div className={`win-autosuggest ${className}`.trim()} ref={rootRef}>
      <div className="win-autosuggest-box">
        <span className="win-autosuggest-icon" aria-hidden>
          &#xE721;
        </span>
        <input
          value={Text}
          placeholder={PlaceholderText}
          onChange={(e) => {
            onTextChange?.(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              const first = items.find((item) => !item.noResults) ?? null
              onQuerySubmitted?.(first, Text)
              setOpen(false)
            }
          }}
        />
      </div>
      {open && Text.trim() && items.length > 0 ? (
        <ul className="win-autosuggest-list">
          {items.map((item) => (
            <li key={`${item.tag ?? ''}-${item.title}`}>
              <button
                type="button"
                disabled={item.noResults}
                onClick={() => {
                  if (item.noResults) return
                  onQuerySubmitted?.(item, item.title)
                  setOpen(false)
                }}
              >
                {item.title}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export default WinAutoSuggestBox
