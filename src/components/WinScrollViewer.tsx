import type { CSSProperties, ReactNode } from 'react'
import { cssLength } from '../utils/css'
import './WinScrollViewer.css'

type Props = {
  className?: string
  style?: CSSProperties
  children?: ReactNode
  Width?: string | number
  Height?: string | number
  ZoomMode?: 'Disabled' | 'Enabled' | string
  ZoomFactor?: number
  VerticalScrollBarVisibility?: 'Disabled' | 'Auto' | 'Hidden' | 'Visible'
  VerticalScrollMode?: 'Disabled' | 'Enabled' | 'Auto'
  HorizontalScrollBarVisibility?: 'Disabled' | 'Auto' | 'Hidden' | 'Visible'
  HorizontalScrollMode?: 'Disabled' | 'Enabled' | 'Auto'
}

/** Simplified ScrollViewer: native overflow with optional zoom. */
export function WinScrollViewer({
  className = '',
  style,
  children,
  Width = '',
  Height = '',
  ZoomMode = 'Disabled',
  ZoomFactor = 1,
  VerticalScrollBarVisibility = 'Auto',
  VerticalScrollMode = 'Auto',
  HorizontalScrollBarVisibility = 'Disabled',
  HorizontalScrollMode = 'Disabled'
}: Props) {
  const overflowY =
    VerticalScrollMode === 'Disabled' ||
    VerticalScrollBarVisibility === 'Disabled' ||
    VerticalScrollBarVisibility === 'Hidden'
      ? 'hidden'
      : 'auto'
  const overflowX =
    HorizontalScrollMode === 'Disabled' ||
    HorizontalScrollBarVisibility === 'Disabled' ||
    HorizontalScrollBarVisibility === 'Hidden'
      ? 'hidden'
      : 'auto'

  const rootStyle: CSSProperties = { overflowX, overflowY, ...style }
  if (Width !== '') rootStyle.width = cssLength(Width)
  if (Height !== '') rootStyle.height = cssLength(Height)

  const zoomEnabled = ZoomMode === 'Enabled'
  const scale = zoomEnabled ? Math.max(0.1, ZoomFactor) : 1

  return (
    <div className={`win-scroll-viewer ${className}`.trim()} style={rootStyle}>
      <div className="win-scroll-viewer-viewport">
        <div
          className="scroll-content"
          style={
            scale !== 1
              ? { transform: `scale(${scale})`, transformOrigin: '0 0', width: 'fit-content' }
              : undefined
          }
        >
          {children}
        </div>
      </div>
    </div>
  )
}

export default WinScrollViewer
