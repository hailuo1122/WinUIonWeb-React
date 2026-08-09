import { Children, isValidElement, useState, type CSSProperties, type ReactElement, type ReactNode } from 'react'
import WinTextBlock from './WinTextBlock'
import './WinPivot.css'

export type PivotItemProps = {
  Header?: string
  children?: ReactNode
}

export function WinPivotItem(_props: PivotItemProps) {
  return null
}

type Props = {
  Title?: string
  SelectedIndex?: number
  MinHeight?: string | number
  className?: string
  children?: ReactNode
  onSelectedIndexChange?: (index: number) => void
}

export function WinPivot({
  Title = '',
  SelectedIndex,
  MinHeight = '',
  className = '',
  children,
  onSelectedIndexChange
}: Props) {
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<PivotItemProps>[]
  const [internalIndex, setInternalIndex] = useState(0)
  const index = SelectedIndex ?? internalIndex
  const selected = items[index]

  const setIndex = (next: number) => {
    setInternalIndex(next)
    onSelectedIndexChange?.(next)
  }

  const style: CSSProperties = {}
  if (MinHeight !== '') style.minHeight = typeof MinHeight === 'number' ? `${MinHeight}px` : MinHeight

  return (
    <div className={`win-pivot ${className}`.trim()} style={style}>
      {Title ? <WinTextBlock className="win-pivot-title" Text={Title} FontSize={14} FontWeight={700} /> : null}
      <div className="win-pivot-header-panel" role="tablist">
        {items.map((item, i) => (
          <button
            key={`${item.props.Header ?? i}`}
            type="button"
            className={`win-pivot-header-item ${i === index ? 'is-selected' : ''}`}
            role="tab"
            aria-selected={i === index}
            onClick={() => setIndex(i)}
          >
            <span className="win-pivot-header-content">{item.props.Header ?? `Item ${i + 1}`}</span>
            <span className="win-pivot-selected-pipe" aria-hidden />
          </button>
        ))}
      </div>
      <div className="win-pivot-item-presenter" role="tabpanel">
        {selected?.props.children}
      </div>
    </div>
  )
}

export default WinPivot
