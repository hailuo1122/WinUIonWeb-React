import { useEffect, useRef, useState } from 'react'
import WinMenuFlyout, { type MenuFlyoutItem } from './WinMenuFlyout'
import WinTextBlock from './WinTextBlock'
import './WinMenuBar.css'

export type MenuBarItem = {
  Title: string
  IsEnabled?: boolean
  Items?: MenuFlyoutItem[]
}

type Props = {
  Items?: MenuBarItem[]
  Theme?: string
  className?: string
  onItemClick?: (item: MenuFlyoutItem) => void
}

export function WinMenuBar({ Items = [], Theme = '', className = '', onItemClick }: Props) {
  const rootRef = useRef<HTMLElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [anchor, setAnchor] = useState<DOMRect | null>(null)

  const openMenu = (index: number) => {
    const item = Items[index]
    if (!item || item.IsEnabled === false || !item.Items?.length) return
    const button = rootRef.current?.querySelectorAll('.win-menu-bar-button')[index] as HTMLElement | undefined
    setAnchor(button?.getBoundingClientRect() ?? null)
    setOpenIndex(index)
  }

  useEffect(() => {
    if (openIndex === null) return
    const onDoc = (e: PointerEvent) => {
      const target = e.target as Node
      if (rootRef.current?.contains(target)) return
      if ((target as Element).closest?.('.win-menu-flyout-wrap')) return
      setOpenIndex(null)
    }
    document.addEventListener('pointerdown', onDoc, true)
    return () => document.removeEventListener('pointerdown', onDoc, true)
  }, [openIndex])

  return (
    <>
      <nav ref={rootRef} className={`win-menu-bar ${className}`.trim()} role="menubar">
        {Items.map((item, index) => (
          <div
            key={`${item.Title}-${index}`}
            className={`win-menu-bar-item ${openIndex === index ? 'is-open' : ''}`}
            role="none"
          >
            <button
              type="button"
              className="win-menu-bar-button"
              role="menuitem"
              aria-haspopup
              aria-expanded={openIndex === index}
              disabled={item.IsEnabled === false}
              onClick={() => {
                if (openIndex === index) setOpenIndex(null)
                else openMenu(index)
              }}
              onPointerEnter={() => {
                if (openIndex !== null) openMenu(index)
              }}
            >
              <WinTextBlock Text={item.Title} />
            </button>
          </div>
        ))}
      </nav>
      <WinMenuFlyout
        Open={openIndex !== null}
        AnchorRect={anchor}
        Items={openIndex !== null ? Items[openIndex]?.Items ?? [] : []}
        Theme={Theme}
        Gap={0}
        MinWidth={200}
        onClose={() => setOpenIndex(null)}
        onSelect={({ item }) => {
          onItemClick?.(item)
          setOpenIndex(null)
        }}
      />
    </>
  )
}

export default WinMenuBar
