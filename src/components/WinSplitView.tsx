import type { CSSProperties, ReactNode } from 'react'
import { cssLength } from '../utils/css'
import WinScrollViewer from './WinScrollViewer'
import './WinSplitView.css'

type Props = {
  IsPaneOpen?: boolean
  DisplayMode?: 'Inline' | 'CompactInline' | 'Overlay' | 'CompactOverlay' | string
  PanePlacement?: 'Left' | 'Right' | string
  OpenPaneLength?: number
  CompactPaneLength?: number
  PaneBackground?: string
  Width?: string | number
  Height?: string | number
  MaxWidth?: string | number
  className?: string
  style?: CSSProperties
  Pane?: ReactNode
  children?: ReactNode
  onIsPaneOpenChange?: (open: boolean) => void
}

export function WinSplitView({
  IsPaneOpen = true,
  DisplayMode = 'Inline',
  PanePlacement = 'Left',
  OpenPaneLength = 256,
  CompactPaneLength = 48,
  PaneBackground = '',
  Width = '',
  Height = '',
  MaxWidth = '',
  className = '',
  style,
  Pane,
  children,
  onIsPaneOpenChange
}: Props) {
  const modeClass =
    (
      {
        Inline: 'mode-inline',
        CompactInline: 'mode-compact-inline',
        Overlay: 'mode-overlay',
        CompactOverlay: 'mode-compact-overlay'
      } as Record<string, string>
    )[DisplayMode] || 'mode-inline'

  const paneWidth = IsPaneOpen
    ? OpenPaneLength
    : DisplayMode === 'CompactInline' || DisplayMode === 'CompactOverlay'
      ? CompactPaneLength
      : 0

  const rootStyle: CSSProperties = { ...style }
  if (Width !== '') rootStyle.width = cssLength(Width)
  if (Height !== '') rootStyle.height = cssLength(Height)
  if (MaxWidth !== '') rootStyle.maxWidth = cssLength(MaxWidth)

  const paneStyle: CSSProperties = { width: `${paneWidth}px` }
  if (PaneBackground) paneStyle.background = PaneBackground

  return (
    <div
      className={`win-split-view ${modeClass} ${PanePlacement === 'Right' ? 'placement-right' : 'placement-left'} ${IsPaneOpen ? 'is-open' : ''} ${className}`.trim()}
      style={rootStyle}
      onClick={() => {
        if (!IsPaneOpen) return
        if (DisplayMode === 'Overlay' || DisplayMode === 'CompactOverlay') {
          onIsPaneOpenChange?.(false)
        }
      }}
    >
      <div className="split-view-pane" style={paneStyle} onClick={(e) => e.stopPropagation()}>
        <div className="split-view-pane-inner" style={{ width: `${OpenPaneLength}px` }}>
          {Pane}
        </div>
      </div>
      <WinScrollViewer
        className="split-view-content"
        VerticalScrollMode="Auto"
        VerticalScrollBarVisibility="Auto"
        HorizontalScrollMode="Disabled"
        HorizontalScrollBarVisibility="Disabled"
      >
        {children}
      </WinScrollViewer>
    </div>
  )
}

export default WinSplitView
