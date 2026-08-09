import { useMemo, useRef, useState, type CSSProperties, type ReactNode, type TouchEvent } from 'react'
import './WinPullToRefresh.css'

type RefreshEvent = {
  Complete: () => void
  GetDeferral: () => { Complete: () => void }
}

type Props = {
  IsEnabled?: boolean
  icon?: string
  className?: string
  style?: CSSProperties
  children?: ReactNode
  onRefreshRequested?: (event: RefreshEvent) => void
}

const THRESHOLD = 100

export function WinPullToRefresh({
  IsEnabled = true,
  icon = '\uE72C',
  className = '',
  style,
  children,
  onRefreshRequested
}: Props) {
  const startY = useRef(0)
  const [currentY, setCurrentY] = useState(0)
  const [isPulling, setIsPulling] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  const distance = Math.max(0, currentY - startY.current)
  const progress = Math.min(distance / THRESHOLD, 1)
  const isReady = distance >= THRESHOLD
  const pullDist = isRefreshing
    ? 50
    : !isPulling
      ? 0
      : distance <= THRESHOLD
        ? distance * 0.5
        : THRESHOLD * 0.5 + (distance - THRESHOLD) * 0.15

  const indicatorStyle = useMemo<CSSProperties>(
    () => ({
      transform: `translateY(${pullDist - 40}px)`,
      transition: isPulling ? 'none' : 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)'
    }),
    [isPulling, pullDist]
  )

  const contentStyle = useMemo<CSSProperties>(
    () => ({
      transform: `translateY(${pullDist}px)`,
      transition: isPulling ? 'none' : 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)'
    }),
    [isPulling, pullDist]
  )

  const iconStyle = useMemo<CSSProperties>(() => {
    if (isRefreshing) {
      return {
        opacity: 1,
        transform: 'scale(1)',
        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
      }
    }
    return {
      transform: `rotate(${-180 + progress * 180}deg) scale(${isReady ? 1.2 : 1})`,
      opacity: 0.3 + progress * 0.7,
      transition: isPulling
        ? 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        : 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)'
    }
  }, [isPulling, isReady, isRefreshing, progress])

  const complete = () => {
    setIsRefreshing(false)
    startY.current = 0
    setCurrentY(0)
  }

  const onTouchStart = (e: TouchEvent) => {
    if (!IsEnabled || isRefreshing) return
    const scrollTop = rootRef.current?.scrollTop ?? 0
    if (scrollTop > 0) return
    startY.current = e.touches[0]?.clientY ?? 0
    setCurrentY(startY.current)
    setIsPulling(true)
  }

  const onTouchMove = (e: TouchEvent) => {
    if (!IsEnabled || !isPulling) return
    const y = e.touches[0]?.clientY ?? 0
    setCurrentY(y)
    if (y > startY.current) e.preventDefault()
  }

  const onTouchEnd = () => {
    if (!IsEnabled || !isPulling) return
    setIsPulling(false)
    if (isReady) {
      setIsRefreshing(true)
      onRefreshRequested?.({ Complete: complete, GetDeferral: () => ({ Complete: complete }) })
    } else {
      startY.current = 0
      setCurrentY(0)
    }
  }

  return (
    <div
      ref={rootRef}
      className={`win-pull-to-refresh ${className}`.trim()}
      style={style}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div className="ptr-indicator" style={indicatorStyle}>
        <span className={`ptr-icon-wrapper icon ${isRefreshing ? 'is-refreshing' : ''}`.trim()} style={iconStyle}>
          {icon}
        </span>
      </div>
      <div className="ptr-content" style={contentStyle}>
        {children}
      </div>
    </div>
  )
}

export default WinPullToRefresh
