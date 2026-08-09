import type { CSSProperties } from 'react'
import { cssLength, xamlThickness, type StyleMap } from '../utils/css'
import './WinProgressBar.css'

type Props = {
  Value?: number
  Minimum?: number
  Maximum?: number
  IsIndeterminate?: boolean
  ShowError?: boolean
  ShowPaused?: boolean
  Width?: string | number
  Height?: string | number
  Margin?: string | number
  className?: string
  IsEnabled?: boolean
}

export function WinProgressBar({
  Value = 0,
  Minimum = 0,
  Maximum = 100,
  IsIndeterminate = false,
  ShowError = false,
  ShowPaused = false,
  Width = '',
  Height = '',
  Margin = '',
  className = '',
  IsEnabled = true
}: Props) {
  const min = Number.isFinite(Minimum) ? Minimum : 0
  const max = Number.isFinite(Maximum) ? Maximum : 100
  const range = max - min
  const clamped = range <= 0 ? min : Math.min(max, Math.max(min, Value))
  const percent = range <= 0 ? 0 : ((clamped - min) / range) * 100
  const minHeight = 4

  let visualState = 'Determinate'
  if (IsIndeterminate) {
    visualState = ShowError ? 'IndeterminateError' : ShowPaused ? 'IndeterminatePaused' : 'Indeterminate'
  } else if (ShowError) visualState = 'Error'
  else if (ShowPaused) visualState = 'Paused'

  const rootStyle: StyleMap = {
    width: Width === '' ? '100%' : cssLength(Width),
    height: Height === '' ? cssLength(minHeight) : cssLength(Height),
    minHeight: cssLength(minHeight)
  }
  if (Margin !== '') rootStyle.margin = xamlThickness(Margin)

  return (
    <div
      className={[
        'win-progress-bar',
        IsIndeterminate ? 'is-indeterminate' : '',
        visualState === 'Paused' || visualState === 'IndeterminatePaused' ? 'is-paused' : '',
        visualState === 'Error' || visualState === 'IndeterminateError' ? 'is-error' : '',
        !IsEnabled ? 'is-disabled' : '',
        `state-${visualState}`,
        className
      ]
        .filter(Boolean)
        .join(' ')}
      style={rootStyle as CSSProperties}
      role="progressbar"
      aria-valuenow={IsIndeterminate ? undefined : clamped}
      aria-valuemin={IsIndeterminate ? undefined : min}
      aria-valuemax={IsIndeterminate ? undefined : max}
      aria-busy={IsIndeterminate || undefined}
    >
      <div className="LayoutRoot">
        <div className="ProgressBarRoot">
          <div className="ProgressBarClip">
            <div className="ProgressBarTrack" />
            <div className="DeterminateProgressBarIndicator" style={{ width: `${percent}%` }} />
            <div className="IndeterminateProgressBarIndicator" />
            <div className="IndeterminateProgressBarIndicator2" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default WinProgressBar
