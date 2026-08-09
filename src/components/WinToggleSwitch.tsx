import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { useI18n } from '../i18n'
import { cssLength } from '../utils/css'
import WinTextBlock from './WinTextBlock'
import './WinToggleSwitch.css'

type Props = {
  IsOn?: boolean
  Header?: string
  OnContent?: string
  OffContent?: string
  IsEnabled?: boolean
  Width?: string | number
  className?: string
  children?: ReactNode
  onIsOnChange?: (value: boolean) => void
  onToggled?: (payload: { IsOn: boolean }) => void
}

const minKnobTranslation = 0
const maxKnobTranslation = 20
const movementThreshold = 3

export function WinToggleSwitch({
  IsOn,
  Header = '',
  OnContent = '',
  OffContent = '',
  IsEnabled = true,
  Width = '',
  className = '',
  children,
  onIsOnChange,
  onToggled
}: Props) {
  const { t } = useI18n()
  const [internalIsOn, setInternalIsOn] = useState(IsOn ?? false)
  const [isDragging, setIsDragging] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [currentTx, setCurrentTx] = useState(0)
  const startX = useRef(0)
  const initialChecked = useRef(false)
  const moved = useRef(false)
  const didToggle = useRef(false)

  const isOnValue = IsOn ?? internalIsOn
  const enabled = IsEnabled !== false

  useEffect(() => {
    if (!isDragging) setCurrentTx(isOnValue ? maxKnobTranslation : minKnobTranslation)
  }, [isOnValue, isDragging])

  const setIsOn = (value: boolean) => {
    setInternalIsOn(value)
    onIsOnChange?.(value)
    onToggled?.({ IsOn: value })
  }

  const onWrapClick = () => {
    if (!enabled) return
    if (didToggle.current) {
      didToggle.current = false
      return
    }
    setIsOn(!isOnValue)
  }

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!enabled) return
    setIsPressed(true)
    setIsDragging(true)
    moved.current = false
    didToggle.current = false
    startX.current = e.clientX
    initialChecked.current = isOnValue
    setCurrentTx(isOnValue ? maxKnobTranslation : minKnobTranslation)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const delta = e.clientX - startX.current
    if (Math.abs(delta) > movementThreshold) moved.current = true
    const nextTranslation = initialChecked.current ? maxKnobTranslation + delta : minKnobTranslation + delta
    setCurrentTx(Math.max(minKnobTranslation, Math.min(maxKnobTranslation, nextTranslation)))
  }

  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    setIsDragging(false)
    setIsPressed(false)
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    didToggle.current = true
    if (moved.current) {
      const half = (maxKnobTranslation - minKnobTranslation) / 2
      const shouldToggle = initialChecked.current
        ? currentTx <= half
        : currentTx >= half
      setIsOn(shouldToggle ? !initialChecked.current : initialChecked.current)
    } else {
      setIsOn(!initialChecked.current)
    }
  }

  const rootStyle: CSSProperties = Width !== '' ? { width: cssLength(Width) } : {}
  const knobStyle: CSSProperties =
    isDragging || isPressed ? ({ ['--tx' as string]: `${currentTx}px` } as CSSProperties) : {}

  const resolvedOn = OnContent || t('text.on')
  const resolvedOff = OffContent || t('text.off')

  return (
    <div className={`win-switch-root ${className}`.trim()} style={rootStyle}>
      {Header ? <WinTextBlock className="win-switch-header" Text={Header} /> : null}
      <div
        className={`win-switch-wrap ${enabled ? '' : 'is-disabled'}`.trim()}
        onClick={onWrapClick}
      >
        <div
          className={[
            'win-switch',
            isOnValue ? 'is-on' : '',
            isDragging ? 'dragging' : '',
            isPressed ? 'is-pressed' : '',
            enabled ? '' : 'is-disabled'
          ]
            .filter(Boolean)
            .join(' ')}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <div className="track" />
          <div className="knob" style={knobStyle}>
            <div className="thumb" />
          </div>
        </div>
        {children ? (
          <WinTextBlock className="win-switch-label">{children}</WinTextBlock>
        ) : (
          <WinTextBlock className="win-switch-label" Text={isOnValue ? resolvedOn : resolvedOff} />
        )}
      </div>
    </div>
  )
}

export default WinToggleSwitch
