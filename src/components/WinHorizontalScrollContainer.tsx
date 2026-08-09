import { useCallback, useEffect, useRef, useState, type ReactNode, type WheelEvent } from 'react'
import './WinHorizontalScrollContainer.css'

type Props = {
  className?: string
  children?: ReactNode
}

export default function WinHorizontalScrollContainer({ className = '', children }: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [canScrollBack, setCanScrollBack] = useState(false)
  const [canScrollForward, setCanScrollForward] = useState(false)

  const updateButtons = useCallback(() => {
    const el = scrollerRef.current
    if (!el) {
      setCanScrollBack(false)
      setCanScrollForward(false)
      return
    }
    const max = Math.max(0, el.scrollWidth - el.clientWidth)
    setCanScrollBack(el.scrollLeft > 2)
    setCanScrollForward(max > 2 && el.scrollLeft < max - 2)
  }, [])

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    updateButtons()
    const observer = new ResizeObserver(updateButtons)
    observer.observe(el)
    if (el.firstElementChild) observer.observe(el.firstElementChild)
    el.addEventListener('scroll', updateButtons, { passive: true })
    return () => {
      observer.disconnect()
      el.removeEventListener('scroll', updateButtons)
    }
  }, [updateButtons, children])

  const scrollBy = (delta: number) => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: delta, behavior: 'smooth' })
  }

  const onWheel = (event: WheelEvent<HTMLDivElement>) => {
    const el = scrollerRef.current
    if (!el) return
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return
    if (el.scrollWidth <= el.clientWidth + 2) return
    event.preventDefault()
    el.scrollLeft += event.deltaY
    updateButtons()
  }

  return (
    <div className={`win-horizontal-scroll-container ${className}`.trim()}>
      <div ref={scrollerRef} className="win-horizontal-scroll-scroller" onWheel={onWheel}>
        <div className="win-horizontal-scroll-content">{children}</div>
      </div>
      {canScrollBack ? (
        <button
          type="button"
          className="win-horizontal-scroll-button scroll-back"
          aria-label="Scroll left"
          onClick={() => scrollBy(-280)}
        >
          <span className="icon win-horizontal-scroll-arrow">&#xE76B;</span>
        </button>
      ) : null}
      {canScrollForward ? (
        <button
          type="button"
          className="win-horizontal-scroll-button scroll-forward"
          aria-label="Scroll right"
          onClick={() => scrollBy(280)}
        >
          <span className="icon win-horizontal-scroll-arrow">&#xE76C;</span>
        </button>
      ) : null}
    </div>
  )
}
