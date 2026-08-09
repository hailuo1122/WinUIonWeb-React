import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode
} from 'react'
import './WinParallaxView.css'

type Props = {
  VerticalShift?: number
  HorizontalShift?: number
  className?: string
  style?: CSSProperties
  child?: ReactNode
  children?: ReactNode
}

function findScrollableAncestor(element: HTMLElement | null): HTMLElement | null {
  let node = element?.parentElement ?? null
  while (node) {
    const style = window.getComputedStyle(node)
    if (
      (style.overflowY === 'auto' || style.overflowY === 'scroll' || style.overflowY === 'overlay') &&
      node.scrollHeight > node.clientHeight + 1
    ) {
      return node
    }
    node = node.parentElement
  }
  return null
}

/**
 * Simplified ParallaxView: renders a background `child` layer behind the
 * content. As the nearest scrollable ancestor scrolls, the child shifts
 * vertically (and/or horizontally) up to VerticalShift pixels.
 */
export function WinParallaxView({
  VerticalShift = 500,
  HorizontalShift = 0,
  className = '',
  style,
  child,
  children
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const scroller = findScrollableAncestor(root)
    if (!scroller) return

    const update = () => {
      const max = Math.max(1, scroller.scrollHeight - scroller.clientHeight)
      setProgress(Math.min(1, Math.max(0, scroller.scrollTop / max)))
    }
    update()
    scroller.addEventListener('scroll', update, { passive: true })
    return () => scroller.removeEventListener('scroll', update)
  }, [])

  const childStyle: CSSProperties = {
    transform: `translate(${-progress * HorizontalShift}px, ${-progress * VerticalShift}px)`
  }

  return (
    <div ref={rootRef} className={`win-parallax-view ${className}`.trim()} style={style}>
      {child ? (
        <div className="win-parallax-child" style={childStyle}>
          {child}
        </div>
      ) : null}
      <div className="win-parallax-content">{children}</div>
    </div>
  )
}

export default WinParallaxView
