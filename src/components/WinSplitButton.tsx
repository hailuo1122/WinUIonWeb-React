import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cssLength, xamlThickness, type StyleMap } from '../utils/css'
import WinButton from './WinButton'
import WinMenuFlyout, { type MenuFlyoutItem } from './WinMenuFlyout'
import './WinButton.css'
import './WinSplitButton.css'

type Props = {
  Content?: string | number
  Options?: Array<string | MenuFlyoutItem>
  Flyout?: MenuFlyoutItem[] | { Items?: MenuFlyoutItem[] }
  IsEnabled?: boolean
  Theme?: string
  MinWidth?: string | number
  Padding?: string
  Margin?: string
  className?: string
  children?: ReactNode
  flyout?: ReactNode | ((close: () => void) => ReactNode)
  onClick?: () => void
  onSelect?: (item: MenuFlyoutItem) => void
}

export function WinSplitButton({
  Content = '',
  Options = [],
  Flyout,
  IsEnabled = true,
  Theme = '',
  MinWidth = '',
  Padding = '',
  Margin = '',
  className = '',
  children,
  flyout,
  onClick,
  onSelect
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [anchor, setAnchor] = useState<DOMRect | null>(null)

  const items: MenuFlyoutItem[] = (() => {
    if (Array.isArray(Flyout)) return Flyout
    if (Flyout?.Items?.length) return Flyout.Items
    return Options.map((item) => (typeof item === 'string' ? { Text: item, Value: item } : item))
  })()

  const style: StyleMap = {}
  if (MinWidth !== '') {
    style.minWidth = cssLength(MinWidth)
    style['--SplitButtonMainMinWidth'] = cssLength(MinWidth)
  }
  if (Padding) style['--SplitButtonPadding'] = xamlThickness(Padding)
  if (Margin) style.margin = xamlThickness(Margin)

  const closeFlyout = () => setOpen(false)

  const toggleFlyout = () => {
    if (IsEnabled === false) return
    if (open) {
      setOpen(false)
      return
    }
    setAnchor(wrapRef.current?.getBoundingClientRect() ?? null)
    setOpen(true)
  }

  const customFlyout = typeof flyout === 'function' ? flyout(closeFlyout) : flyout

  return (
    <div
      ref={wrapRef}
      className={`win-split-button ${open ? 'is-open' : ''} ${className}`.trim()}
      style={style as CSSProperties}
    >
      <WinButton
        className="win-split-main-button"
        IsEnabled={IsEnabled}
        onClick={() => {
          if (IsEnabled === false) return
          onClick?.()
        }}
      >
        {children ?? Content}
      </WinButton>
      <div className="win-btn-separator" />
      <WinButton
        className="win-btn-chevron"
        IsEnabled={IsEnabled}
        Width={35}
        MinWidth={35}
        Padding="0,0,12,0"
        onClick={toggleFlyout}
        aria-label="More options"
      >
        <span className="icon" aria-hidden>
          &#xE70D;
        </span>
      </WinButton>
      {customFlyout ? (
        <WinMenuFlyout Open={open} AnchorRect={anchor} Theme={Theme} onClose={closeFlyout}>
          <div className="win-split-custom-flyout">{customFlyout}</div>
        </WinMenuFlyout>
      ) : (
        <WinMenuFlyout
          Open={open}
          AnchorRect={anchor}
          Items={items}
          Theme={Theme}
          onClose={closeFlyout}
          onSelect={({ item }) => {
            onSelect?.(item)
            closeFlyout()
          }}
        />
      )}
    </div>
  )
}

export default WinSplitButton
