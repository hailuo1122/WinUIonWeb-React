import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties
} from 'react'
import { createPortal } from 'react-dom'
import './WinCommandBarFlyout.css'

export type CommandBarCommand = {
  Name?: string
  Label?: string
  Icon?: string
  'ToolTipService.ToolTip'?: string
  Click?: () => void
}

export type WinCommandBarFlyoutHandle = {
  showAt: (target: HTMLElement, options?: { ShowMode?: string; Placement?: string }) => void
  hide: () => void
  toggle: () => void
}

type Props = {
  PrimaryCommands?: CommandBarCommand[]
  SecondaryCommands?: CommandBarCommand[]
  Placement?: string
  ShowPrimaryLabels?: boolean
  className?: string
}

/**
 * Simplified CommandBarFlyout: a floating command toolbar rendered through a
 * portal. Open it with showAt(target) (e.g. on click or context menu).
 */
export const WinCommandBarFlyout = forwardRef<WinCommandBarFlyoutHandle, Props>(
  function WinCommandBarFlyout(
    {
      PrimaryCommands = [],
      SecondaryCommands = [],
      Placement = 'Bottom',
      ShowPrimaryLabels = false,
      className = ''
    },
    ref
  ) {
    const [open, setOpen] = useState(false)
    const [position, setPosition] = useState<{ left: number; top: number } | null>(null)
    const panelRef = useRef<HTMLDivElement>(null)

    const hide = () => setOpen(false)

    const showAt = (
      target: HTMLElement,
      options?: { ShowMode?: string; Placement?: string }
    ) => {
      const rect = target.getBoundingClientRect()
      const placement = options?.Placement ?? Placement
      let left = rect.left
      let top = rect.bottom + 8
      if (placement === 'Right' || placement === 'RightEdgeAlignedTop') {
        left = rect.right
        top = rect.top
      } else if (placement === 'Top') {
        top = rect.top - 8
      }
      setPosition({ left, top })
      setOpen(true)
    }

    useImperativeHandle(ref, () => ({
      showAt,
      hide,
      toggle: () => setOpen((v) => !v)
    }))

    useEffect(() => {
      if (!open) return
      const onPointerDown = (event: PointerEvent) => {
        const target = event.target as Node
        if (panelRef.current?.contains(target)) return
        setOpen(false)
      }
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setOpen(false)
      }
      window.addEventListener('pointerdown', onPointerDown, true)
      window.addEventListener('keydown', onKeyDown)
      return () => {
        window.removeEventListener('pointerdown', onPointerDown, true)
        window.removeEventListener('keydown', onKeyDown)
      }
    }, [open])

    if (!open || !position) return null

    const panelStyle: CSSProperties = { left: position.left, top: position.top }

    return createPortal(
      <div
        ref={panelRef}
        className={`win-command-bar-flyout ${className}`.trim()}
        style={panelStyle}
        role="menu"
      >
        {PrimaryCommands.length > 0 ? (
          <div className="win-cbf-primary">
            {PrimaryCommands.map((command, index) => (
              <button
                key={`p-${command.Name ?? command.Label ?? index}`}
                type="button"
                className="win-cbf-button"
                title={command['ToolTipService.ToolTip'] ?? command.Label ?? ''}
                aria-label={command.Label ?? ''}
                onClick={() => {
                  command.Click?.()
                  setOpen(false)
                }}
              >
                {command.Icon ? <span className="icon win-cbf-icon">{command.Icon}</span> : null}
                {ShowPrimaryLabels && command.Label ? (
                  <span className="win-cbf-label">{command.Label}</span>
                ) : null}
              </button>
            ))}
          </div>
        ) : null}
        {SecondaryCommands.length > 0 ? (
          <div className="win-cbf-secondary">
            {SecondaryCommands.map((command, index) => (
              <button
                key={`s-${command.Name ?? command.Label ?? index}`}
                type="button"
                className="win-cbf-menu-item"
                onClick={() => {
                  command.Click?.()
                  setOpen(false)
                }}
              >
                {command.Icon ? <span className="icon win-cbf-icon">{command.Icon}</span> : null}
                <span className="win-cbf-menu-label">{command.Label ?? ''}</span>
              </button>
            ))}
          </div>
        ) : null}
      </div>,
      document.body
    )
  }
)

export default WinCommandBarFlyout
