import type { CSSProperties } from 'react'
import './WinAnimatedVisualPlayer.css'

type Props = {
  AutoPlay?: boolean
  PlaybackRate?: number
  playing?: boolean
  reversed?: boolean
  duration?: number
  Width?: string | number
  Height?: string | number
  className?: string
  style?: CSSProperties
}

/**
 * Simplified AnimatedVisualPlayer: plays a CSS-driven animated icon. It can be
 * driven imperatively via `playing` / `reversed` / `duration` props.
 */
export function WinAnimatedVisualPlayer({
  AutoPlay = false,
  PlaybackRate = 1,
  playing = AutoPlay,
  reversed = false,
  duration = 800,
  Width = '',
  Height = '',
  className = '',
  style
}: Props) {
  const rootStyle: CSSProperties = { ...style }
  if (Width !== '') rootStyle.width = typeof Width === 'number' ? `${Width}px` : Width
  if (Height !== '') rootStyle.height = typeof Height === 'number' ? `${Height}px` : Height

  const animationStyle: CSSProperties = {
    animationDuration: `${Math.max(1, duration)}ms`,
    animationPlayState: playing ? 'running' : 'paused',
    animationDirection: reversed ? 'reverse' : 'normal',
    animationTimingFunction: 'ease-in-out'
  }

  void PlaybackRate

  return (
    <div
      className={`win-animated-visual-player ${playing ? 'is-playing' : ''} ${className}`.trim()}
      style={rootStyle}
    >
      <span className="win-avp-glyph" style={animationStyle}>
        &#xE721;
      </span>
    </div>
  )
}

export default WinAnimatedVisualPlayer
