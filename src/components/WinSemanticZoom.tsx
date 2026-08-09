import {
  forwardRef,
  useImperativeHandle,
  useState,
  type CSSProperties,
  type ReactNode
} from 'react'
import './WinSemanticZoom.css'

export type WinSemanticZoomHandle = {
  ToggleActiveView: (args?: unknown) => void
  ZoomOut: () => void
  ZoomIn: () => void
}

type Props = {
  Height?: string | number
  className?: string
  style?: CSSProperties
  zoomedInView?: ReactNode
  zoomedOutView?: ReactNode
}

/**
 * Simplified SemanticZoom: toggles between a zoomed-in (detailed) view and a
 * zoomed-out (overview) view of the same collection.
 */
export const WinSemanticZoom = forwardRef<WinSemanticZoomHandle, Props>(
  function WinSemanticZoom(
    { Height = 500, className = '', style, zoomedInView, zoomedOutView },
    ref
  ) {
    const [zoomedOut, setZoomedOut] = useState(false)

    useImperativeHandle(ref, () => ({
      ToggleActiveView: () => setZoomedOut((v) => !v),
      ZoomOut: () => setZoomedOut(true),
      ZoomIn: () => setZoomedOut(false)
    }))

    const rootStyle: CSSProperties = {
      ...style,
      height: typeof Height === 'number' ? `${Height}px` : Height
    }

    return (
      <div className={`win-semantic-zoom ${className}`.trim()} style={rootStyle}>
        {zoomedOut ? (
          <div className="win-semantic-zoom-out-view">
            {zoomedOutView}
            <button
              type="button"
              className="win-semantic-zoom-control"
              aria-label="Zoom in"
              onClick={() => setZoomedOut(false)}
            >
              <span className="icon">&#xE71E;</span>
            </button>
          </div>
        ) : (
          <div className="win-semantic-zoom-in-view">
            {zoomedInView}
            <button
              type="button"
              className="win-semantic-zoom-control is-out"
              aria-label="Zoom out"
              onClick={() => setZoomedOut(true)}
            >
              <span className="icon">&#xE71F;</span>
            </button>
          </div>
        )}
      </div>
    )
  }
)

export default WinSemanticZoom
