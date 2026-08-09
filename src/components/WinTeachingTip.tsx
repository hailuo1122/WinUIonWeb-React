import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { useI18n } from '../i18n'
import WinButton from './WinButton'
import WinTextBlock from './WinTextBlock'
import './WinTeachingTip.css'

type Props = {
  IsOpen?: boolean
  Target?: RefObject<HTMLElement | null> | HTMLElement | null
  Title?: string
  Subtitle?: string
  Content?: string
  PreferredPlacement?: 'Auto' | 'Top' | 'Bottom' | 'Left' | 'Right'
  IsLightDismissEnabled?: boolean
  ActionButtonContent?: string
  CloseButtonContent?: string
  ShouldShowCloseButton?: boolean
  IconSource?: string
  children?: ReactNode
  onIsOpenChange?: (open: boolean) => void
  onActionButtonClick?: () => void
  onCloseButtonClick?: () => void
}

function resolveTarget(target: Props['Target']): HTMLElement | null {
  if (!target) return null
  if (target instanceof HTMLElement) return target
  return target.current
}

export function WinTeachingTip({
  IsOpen = false,
  Target = null,
  Title = '',
  Subtitle = '',
  Content = '',
  PreferredPlacement = 'Auto',
  IsLightDismissEnabled = true,
  ActionButtonContent = '',
  CloseButtonContent = '',
  ShouldShowCloseButton = true,
  IconSource = '',
  children,
  onIsOpenChange,
  onActionButtonClick,
  onCloseButtonClick
}: Props) {
  const { t } = useI18n()
  const tipRef = useRef<HTMLElement>(null)
  const [pos, setPos] = useState({ top: 0, left: 0, placement: 'Bottom', tailLeft: 168 })

  const close = () => {
    onIsOpenChange?.(false)
    onCloseButtonClick?.()
  }

  useLayoutEffect(() => {
    if (!IsOpen) return
    const el = resolveTarget(Target)
    const tip = tipRef.current
    if (!tip) return
    const tipRect = tip.getBoundingClientRect()
    const margin = 8
    if (!el) {
      setPos({
        top: Math.max(margin, (window.innerHeight - tipRect.height) / 2),
        left: Math.max(margin, (window.innerWidth - tipRect.width) / 2),
        placement: 'Bottom',
        tailLeft: tipRect.width / 2
      })
      return
    }
    const rect = el.getBoundingClientRect()
    let placement = PreferredPlacement === 'Auto' ? 'Bottom' : PreferredPlacement
    if (PreferredPlacement === 'Auto' && rect.bottom + tipRect.height + margin > window.innerHeight) {
      placement = 'Top'
    }
    let top = placement === 'Top' ? rect.top - tipRect.height - margin : rect.bottom + margin
    let left = rect.left + rect.width / 2 - tipRect.width / 2
    left = Math.min(Math.max(margin, left), window.innerWidth - tipRect.width - margin)
    top = Math.min(Math.max(margin, top), window.innerHeight - tipRect.height - margin)
    const tailLeft = Math.min(Math.max(24, rect.left + rect.width / 2 - left), tipRect.width - 24)
    setPos({ top, left, placement, tailLeft })
  }, [IsOpen, Target, PreferredPlacement, Title, Subtitle, Content, ActionButtonContent, CloseButtonContent])

  useEffect(() => {
    if (!IsOpen || !IsLightDismissEnabled) return
    const onDoc = (e: MouseEvent) => {
      const tip = tipRef.current
      const target = resolveTarget(Target)
      if (tip?.contains(e.target as Node) || target?.contains(e.target as Node)) return
      close()
    }
    window.addEventListener('mousedown', onDoc)
    return () => window.removeEventListener('mousedown', onDoc)
  })

  if (!IsOpen || typeof document === 'undefined') return null

  const targeted = Boolean(resolveTarget(Target))
  const showAltClose = ShouldShowCloseButton && !CloseButtonContent

  return createPortal(
    <section
      ref={tipRef}
      className={`win-teaching-tip ${targeted ? 'is-targeted' : 'is-untargeted'} placement-${pos.placement.toLowerCase()}`}
      style={{
        top: pos.top,
        left: pos.left,
        ['--teaching-tip-tail-left' as string]: `${pos.tailLeft}px`
      }}
      role="dialog"
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div className="win-teaching-tip-main">
        {IconSource ? <div className="win-teaching-tip-icon">{IconSource}</div> : null}
        <div className="win-teaching-tip-text">
          {Title ? <WinTextBlock className="win-teaching-tip-title" Text={Title} TextWrapping="WrapWholeWords" /> : null}
          {Subtitle ? (
            <WinTextBlock className="win-teaching-tip-subtitle" Text={Subtitle} TextWrapping="WrapWholeWords" />
          ) : null}
          {children || Content ? (
            <div className="win-teaching-tip-content">{children ?? Content}</div>
          ) : null}
        </div>
        {showAltClose ? (
          <button className="win-teaching-tip-close" type="button" aria-label={t('text.close')} onClick={close}>
            <span className="icon" aria-hidden>
              &#xE711;
            </span>
          </button>
        ) : null}
      </div>
      {ActionButtonContent || CloseButtonContent ? (
        <div
          className={`win-teaching-tip-actions ${ActionButtonContent && CloseButtonContent ? 'both-buttons-visible' : ''}`}
        >
          {ActionButtonContent ? (
            <WinButton
              className="win-teaching-tip-action-button"
              onClick={() => {
                onActionButtonClick?.()
                close()
              }}
            >
              <WinTextBlock Text={ActionButtonContent} />
            </WinButton>
          ) : null}
          {CloseButtonContent ? (
            <WinButton className="win-teaching-tip-close-button" onClick={close}>
              <WinTextBlock Text={CloseButtonContent} />
            </WinButton>
          ) : null}
        </div>
      ) : null}
      {targeted ? <span className="win-teaching-tip-tail" aria-hidden /> : null}
    </section>,
    document.body
  )
}

export default WinTeachingTip
