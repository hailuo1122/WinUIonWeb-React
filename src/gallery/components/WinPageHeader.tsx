import { useEffect, useState } from 'react'
import WinButton from '../../components/WinButton'
import WinTextBlock from '../../components/WinTextBlock'
import WinToggleButton from '../../components/WinToggleButton'
import { getStoredFavorites } from '../../utils/pageState'
import './WinPageHeader.css'

type Props = {
  Item?: { Title?: string } | null
  pageKey?: string
  CopyLinkAction?: () => void
  ToggleThemeAction?: () => void
  FavoriteAction?: () => void
}

export function WinPageHeader({
  Item,
  pageKey = '',
  CopyLinkAction,
  ToggleThemeAction,
  FavoriteAction
}: Props) {
  const [favorite, setFavorite] = useState(() => getStoredFavorites().includes(pageKey))

  useEffect(() => {
    const sync = () => setFavorite(getStoredFavorites().includes(pageKey))
    window.addEventListener('winui-favorites-changed', sync)
    return () => window.removeEventListener('winui-favorites-changed', sync)
  }, [pageKey])

  return (
    <div className="win-page-header">
      <div className="win-page-header-text">
        <WinTextBlock className="win-page-header-title" Text={Item?.Title || ''} FontSize={28} FontWeight={600} />
      </div>
      <div className="win-page-header-actions">
        <WinButton className="header-action" Style="SubtleButtonStyle" onClick={ToggleThemeAction}>
          <span className="icon">&#xE793;</span>
        </WinButton>
        <WinToggleButton
          className="header-action"
          IsChecked={favorite}
          onIsCheckedChange={() => {
            FavoriteAction?.()
            const current = getStoredFavorites()
            const next = current.includes(pageKey)
              ? current.filter((k) => k !== pageKey)
              : [...current, pageKey]
            localStorage.setItem('winui-favorites', JSON.stringify(next))
            window.dispatchEvent(new CustomEvent('winui-favorites-changed', { detail: next }))
            setFavorite(next.includes(pageKey))
          }}
        >
          <span className="icon">{favorite ? '\uE735' : '\uE734'}</span>
        </WinToggleButton>
        <WinButton className="header-action" Style="SubtleButtonStyle" onClick={CopyLinkAction}>
          <span className="icon">&#xE71B;</span>
        </WinButton>
      </div>
    </div>
  )
}

export default WinPageHeader
