import { useEffect, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cssLength, xamlThickness, type StyleMap } from '../utils/css'
import WinTextBlock from './WinTextBlock'
import './WinExpander.css'

type Props = {
  Header?: string | number
  Description?: string | number
  HeaderIcon?: string
  IsExpanded?: boolean
  ExpandDirection?: 'Down' | 'Up'
  Padding?: string | number
  Height?: string | number
  Width?: string | number
  className?: string
  children?: ReactNode
  headerControls?: ReactNode
  onIsExpandedChange?: (value: boolean) => void
}

export function WinExpander({
  Header = '',
  Description = '',
  HeaderIcon = '',
  IsExpanded = false,
  ExpandDirection = 'Down',
  Padding = '16',
  Height = '',
  Width = '',
  className = '',
  children,
  headerControls,
  onIsExpandedChange
}: Props) {
  const [expanded, setExpanded] = useState(IsExpanded)

  useEffect(() => {
    setExpanded(IsExpanded)
  }, [IsExpanded])

  const setOpen = (value: boolean) => {
    setExpanded(value)
    onIsExpandedChange?.(value)
  }

  const onHeaderClick = (target: EventTarget | null) => {
    const el = target as HTMLElement | null
    if (el?.closest('button, a[href], input, select, textarea, .win-expander-header-controls')) return
    setOpen(!expanded)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setOpen(!expanded)
    }
  }

  const rootStyle: StyleMap = {}
  if (Height !== '') {
    const height = cssLength(Height)
    if (height) {
      rootStyle.minHeight = height
      const n = typeof Height === 'number' ? Height : Number(Height)
      if (Number.isFinite(n)) rootStyle['--win-expander-header-height'] = `${Math.max(n - 2, 0)}px`
    }
  }
  if (Width !== '') rootStyle.width = cssLength(Width)

  return (
    <div
      className={[
        'win-expander',
        expanded ? 'is-expanded' : '',
        ExpandDirection === 'Up' ? 'expand-up' : '',
        Header || Description || HeaderIcon ? 'has-header-content' : '',
        headerControls ? 'has-header-controls' : '',
        className
      ]
        .filter(Boolean)
        .join(' ')}
      style={rootStyle}
    >
      <div
        className="win-expander-header"
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
        onClick={(e) => onHeaderClick(e.target)}
        onKeyDown={onKeyDown}
      >
        <div className="win-expander-header-main">
          {HeaderIcon ? (
            <span className="win-expander-header-icon icon" aria-hidden>
              {HeaderIcon}
            </span>
          ) : null}
          <div className="win-expander-header-content">
            {Header ? (
              <WinTextBlock className="win-expander-header-text" Text={Header} FontSize={14} LineHeight={20} TextWrapping="Wrap" />
            ) : null}
            {Description ? (
              <WinTextBlock
                className="win-expander-description"
                Text={Description}
                FontSize={12}
                LineHeight={16}
                Foreground="var(--TextFillColorSecondaryBrush, var(--text-secondary))"
                TextWrapping="Wrap"
              />
            ) : null}
          </div>
        </div>
        {headerControls ? <div className="win-expander-header-controls">{headerControls}</div> : null}
        <span className="win-expander-chevron" aria-hidden>
          <span className="icon win-expander-arrow">&#xE70D;</span>
        </span>
      </div>
      <div className="win-expander-grid">
        <div className="win-expander-inner">
          <div className="win-expander-content" style={{ padding: xamlThickness(Padding) }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default WinExpander
