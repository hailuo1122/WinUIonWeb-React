import {
  forwardRef,
  useImperativeHandle,
  useRef,
  type CSSProperties,
  type ReactNode
} from 'react'
import WinScrollViewer from './WinScrollViewer'

export type WinScrollViewHandle = {
  ScrollTo: (x: number, y: number) => void
  VerticalOffset: number
  HorizontalOffset: number
  ScrollableHeight: number
  ScrollableWidth: number
}

type Props = {
  className?: string
  style?: CSSProperties
  children?: ReactNode
  Width?: string | number
  Height?: string | number
  ZoomMode?: 'Disabled' | 'Enabled' | string
  ZoomFactor?: number
  IsTabStop?: boolean
  ContentOrientation?: string
  HorizontalScrollMode?: 'Disabled' | 'Enabled' | 'Auto'
  HorizontalScrollBarVisibility?: 'Disabled' | 'Auto' | 'Hidden' | 'Visible'
  VerticalScrollMode?: 'Disabled' | 'Enabled' | 'Auto'
  VerticalScrollBarVisibility?: 'Disabled' | 'Auto' | 'Hidden' | 'Visible'
}

/**
 * Simplified ScrollView: a thin wrapper over WinScrollViewer that exposes a
 * programmatic scroll API (ScrollTo / offset properties) through a ref.
 */
export const WinScrollView = forwardRef<WinScrollViewHandle, Props>(function WinScrollView(
  {
    className = '',
    style,
    children,
    Width = '',
    Height = '',
    ZoomMode = 'Disabled',
    ZoomFactor = 1,
    ContentOrientation = '',
    HorizontalScrollMode = 'Disabled',
    HorizontalScrollBarVisibility = 'Disabled',
    VerticalScrollMode = 'Auto',
    VerticalScrollBarVisibility = 'Auto'
  },
  ref
) {
  const rootRef = useRef<HTMLDivElement>(null)

  useImperativeHandle(ref, () => ({
    ScrollTo: (x: number, y: number) => {
      const viewport = rootRef.current?.querySelector('.win-scroll-viewer-viewport')
      if (viewport) viewport.scrollLeft = x
      if (viewport) viewport.scrollTop = y
    },
    get VerticalOffset() {
      return rootRef.current?.querySelector('.win-scroll-viewer-viewport')?.scrollTop ?? 0
    },
    get HorizontalOffset() {
      return rootRef.current?.querySelector('.win-scroll-viewer-viewport')?.scrollLeft ?? 0
    },
    get ScrollableHeight() {
      const viewport = rootRef.current?.querySelector('.win-scroll-viewer-viewport')
      return (viewport?.scrollHeight ?? 0) - (viewport?.clientHeight ?? 0)
    },
    get ScrollableWidth() {
      const viewport = rootRef.current?.querySelector('.win-scroll-viewer-viewport')
      return (viewport?.scrollWidth ?? 0) - (viewport?.clientWidth ?? 0)
    }
  }))

  return (
    <div ref={rootRef} className={`win-scroll-view ${className}`.trim()} style={style}>
      <WinScrollViewer
        Width={Width}
        Height={Height}
        ZoomMode={ZoomMode}
        ZoomFactor={ZoomFactor}
        HorizontalScrollMode={HorizontalScrollMode}
        HorizontalScrollBarVisibility={HorizontalScrollBarVisibility}
        VerticalScrollMode={VerticalScrollMode}
        VerticalScrollBarVisibility={VerticalScrollBarVisibility}
      >
        {children}
      </WinScrollViewer>
    </div>
  )
})

export default WinScrollView
