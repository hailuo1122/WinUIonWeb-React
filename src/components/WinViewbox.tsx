import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cssLength } from '../utils/css'
import './WinViewbox.css'

type Props = {
  Width?: string | number
  Height?: string | number
  Stretch?: 'None' | 'Fill' | 'Uniform' | 'UniformToFill' | string
  StretchDirection?: 'UpOnly' | 'DownOnly' | 'Both' | string
  HorizontalAlignment?: string
  VerticalAlignment?: string
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

export function WinViewbox({
  Width = '',
  Height = '',
  Stretch = 'Uniform',
  StretchDirection = 'Both',
  HorizontalAlignment = '',
  VerticalAlignment = '',
  className = '',
  style,
  children
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [natural, setNatural] = useState({ width: 1, height: 1 })
  const [, setTick] = useState(0)

  const measure = () => {
    const content = contentRef.current
    if (!content) return
    const previousTransform = content.style.transform
    content.style.transform = 'none'
    setNatural({
      width: Math.max(1, content.scrollWidth || content.offsetWidth),
      height: Math.max(1, content.scrollHeight || content.offsetHeight)
    })
    content.style.transform = previousTransform
    setTick((n) => n + 1)
  }

  useEffect(() => {
    measure()
    const images = contentRef.current?.querySelectorAll('img') ?? []
    const onLoad = () => measure()
    images.forEach((img) => img.addEventListener('load', onLoad, { once: true }))
    const observer = new ResizeObserver(measure)
    if (contentRef.current) observer.observe(contentRef.current)
    if (rootRef.current) observer.observe(rootRef.current)
    return () => {
      observer.disconnect()
      images.forEach((img) => img.removeEventListener('load', onLoad))
    }
  }, [Stretch, StretchDirection, Width, Height, children])

  const constrain = (scale: number) => {
    if (StretchDirection === 'UpOnly') return Math.max(1, scale)
    if (StretchDirection === 'DownOnly') return Math.min(1, scale)
    return scale
  }

  const root = rootRef.current
  const width = root?.clientWidth || Number(Width) || natural.width
  const height = root?.clientHeight || Number(Height) || natural.height
  const scaleX = width / natural.width
  const scaleY = height / natural.height
  let transform = 'none'
  if (Stretch === 'Fill') transform = `scale(${constrain(scaleX)}, ${constrain(scaleY)})`
  else if (Stretch === 'Uniform') transform = `scale(${constrain(Math.min(scaleX, scaleY))})`
  else if (Stretch === 'UniformToFill') transform = `scale(${constrain(Math.max(scaleX, scaleY))})`

  const rootStyle: CSSProperties = { ...style }
  if (Width !== '') rootStyle.width = cssLength(Width)
  if (Height !== '') rootStyle.height = cssLength(Height)
  if (HorizontalAlignment) rootStyle.justifySelf = HorizontalAlignment.toLowerCase()
  if (VerticalAlignment) rootStyle.alignSelf = VerticalAlignment.toLowerCase()

  return (
    <div ref={rootRef} className={`win-viewbox ${className}`.trim()} style={rootStyle}>
      <div
        ref={contentRef}
        className="win-viewbox-content"
        style={{
          width: `${natural.width}px`,
          height: `${natural.height}px`,
          transform,
          transformOrigin: '0 0'
        }}
      >
        {children}
      </div>
    </div>
  )
}

export default WinViewbox
