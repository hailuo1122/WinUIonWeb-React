import { useEffect, useRef, type CSSProperties } from 'react'
import { cssLength } from '../utils/css'
import './WinMediaPlayerElement.css'

type Props = {
  Source?: string
  PosterSource?: string
  AutoPlay?: boolean
  AreTransportControlsEnabled?: boolean
  Stretch?: string
  Width?: string | number
  Height?: string | number
  MaxWidth?: string | number
  MinWidth?: string | number
  MinHeight?: string | number
  className?: string
  style?: CSSProperties
  onVideoError?: () => void
}

/**
 * Simplified MediaPlayerElement: renders a native <video> element. When
 * transport controls are enabled the browser's native controls are shown.
 */
export function WinMediaPlayerElement({
  Source = '',
  PosterSource = '',
  AutoPlay = false,
  AreTransportControlsEnabled = true,
  Stretch = 'Uniform',
  Width = '',
  Height = '',
  MaxWidth = '',
  MinWidth = '',
  MinHeight = '',
  className = '',
  style,
  onVideoError
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load()
    }
  }, [Source])

  const rootStyle: CSSProperties = { ...style }
  if (Width !== '') rootStyle.width = cssLength(Width)
  if (Height !== '') rootStyle.height = cssLength(Height)
  if (MaxWidth !== '') rootStyle.maxWidth = cssLength(MaxWidth)
  if (MinWidth !== '') rootStyle.minWidth = cssLength(MinWidth)
  if (MinHeight !== '') rootStyle.minHeight = cssLength(MinHeight)

  const objectFit =
    Stretch === 'None' ? 'none' : Stretch === 'Fill' ? 'fill' : Stretch === 'UniformToFill' ? 'cover' : 'contain'

  return (
    <div className={`win-media-player-element ${className}`.trim()} style={rootStyle}>
      <video
        ref={videoRef}
        className="win-media-player-video"
        src={Source || undefined}
        poster={PosterSource || undefined}
        controls={AreTransportControlsEnabled}
        autoPlay={AutoPlay}
        playsInline
        preload="metadata"
        style={{ objectFit }}
        onError={() => onVideoError?.()}
      />
    </div>
  )
}

export default WinMediaPlayerElement
