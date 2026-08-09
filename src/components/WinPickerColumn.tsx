import { useEffect, useRef } from 'react'

type Props = {
  items: string[]
  value: number
  onChange: (index: number) => void
  ariaLabel?: string
  className?: string
}

export function WinPickerColumn({ items, value, onChange, ariaLabel = '', className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.scrollTop = Math.max(0, value * 40)
  }, [value, items.length])

  return (
    <div className={`picker-col-root ${className}`.trim()} aria-label={ariaLabel}>
      <div
        ref={ref}
        className="picker-col-scroll"
        onScroll={(e) => {
          const index = Math.round(e.currentTarget.scrollTop / 40)
          if (index !== value && index >= 0 && index < items.length) onChange(index)
        }}
      >
        <div className="picker-list">
          <div style={{ height: 120 }} />
          {items.map((label, index) => (
            <div
              key={`${label}-${index}`}
              className={`picker-item ${index === value ? 'is-selected' : ''}`}
              onClick={() => onChange(index)}
            >
              {label}
            </div>
          ))}
          <div style={{ height: 120 }} />
        </div>
      </div>
    </div>
  )
}

export default WinPickerColumn
