import { useState } from 'react'
import { useI18n } from '../i18n'
import './WinPipsPager.css'

type ButtonVisibility = 'Visible' | 'VisibleOnPointerOver' | 'Collapsed'

type Props = {
  NumberOfPages?: number
  SelectedPageIndex?: number
  Orientation?: 'Horizontal' | 'Vertical'
  PreviousButtonVisibility?: ButtonVisibility
  NextButtonVisibility?: ButtonVisibility
  IsEnabled?: boolean
  className?: string
  onSelectedPageIndexChange?: (index: number) => void
}

export function WinPipsPager({
  NumberOfPages = 5,
  SelectedPageIndex,
  Orientation = 'Horizontal',
  PreviousButtonVisibility = 'Collapsed',
  NextButtonVisibility = 'Collapsed',
  IsEnabled = true,
  className = '',
  onSelectedPageIndexChange
}: Props) {
  const { t } = useI18n()
  const [internal, setInternal] = useState(0)
  const [pointerOver, setPointerOver] = useState(false)
  const index = SelectedPageIndex ?? internal
  const count = Math.max(0, NumberOfPages)
  const vertical = Orientation === 'Vertical'

  const setIndex = (next: number) => {
    const bounded = Math.max(0, Math.min(count - 1, next))
    setInternal(bounded)
    onSelectedPageIndexChange?.(bounded)
  }

  const showPrev =
    PreviousButtonVisibility === 'Visible' ||
    (PreviousButtonVisibility === 'VisibleOnPointerOver' && pointerOver)
  const showNext =
    NextButtonVisibility === 'Visible' ||
    (NextButtonVisibility === 'VisibleOnPointerOver' && pointerOver)

  return (
    <div
      className={`win-pips-pager orientation-${Orientation.toLowerCase()} ${!IsEnabled ? 'is-disabled' : ''} ${className}`.trim()}
      role="group"
      onPointerEnter={() => setPointerOver(true)}
      onPointerLeave={() => setPointerOver(false)}
    >
      {PreviousButtonVisibility !== 'Collapsed' ? (
        <button
          type="button"
          className={`navigation-button previous-page-button ${showPrev ? '' : 'hidden'}`}
          disabled={!IsEnabled || index <= 0}
          aria-label={t('text.previous-page')}
          onClick={() => setIndex(index - 1)}
        >
          <span aria-hidden>&#xEDDB;</span>
        </button>
      ) : null}
      <div className="pips-viewport">
        <div className={`pips-repeater ${vertical ? 'vertical' : ''}`}>
          {Array.from({ length: count }, (_, pageIndex) => (
            <button
              key={pageIndex}
              type="button"
              className={`pip-button ${pageIndex === index ? 'selected' : ''}`}
              disabled={!IsEnabled}
              aria-label={t('text.page-number', { page: pageIndex + 1 })}
              onClick={() => setIndex(pageIndex)}
            >
              <span className="pip-glyph" aria-hidden>
                &#xEA3B;
              </span>
            </button>
          ))}
        </div>
      </div>
      {NextButtonVisibility !== 'Collapsed' ? (
        <button
          type="button"
          className={`navigation-button next-page-button ${showNext ? '' : 'hidden'}`}
          disabled={!IsEnabled || index >= count - 1}
          aria-label={t('text.next-page')}
          onClick={() => setIndex(index + 1)}
        >
          <span aria-hidden>&#xEDDC;</span>
        </button>
      ) : null}
    </div>
  )
}

export default WinPipsPager
