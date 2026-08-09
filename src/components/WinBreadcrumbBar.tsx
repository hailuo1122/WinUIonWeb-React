import WinTextBlock from './WinTextBlock'
import './WinBreadcrumbBar.css'

export type BreadcrumbItem = string | { Name?: string; Text?: string; label?: string }

type Props = {
  ItemsSource?: BreadcrumbItem[]
  Items?: BreadcrumbItem[]
  IsEnabled?: boolean
  className?: string
  onItemClicked?: (payload: { item: BreadcrumbItem; index: number }) => void
}

function itemText(item: BreadcrumbItem) {
  if (typeof item === 'string') return item
  return item.Name ?? item.Text ?? item.label ?? ''
}

export function WinBreadcrumbBar({
  ItemsSource,
  Items,
  IsEnabled = true,
  className = '',
  onItemClicked
}: Props) {
  const list = ItemsSource ?? Items ?? []

  return (
    <nav
      className={`win-breadcrumb-bar ${className}`.trim()}
      role="navigation"
      aria-disabled={IsEnabled ? undefined : true}
    >
      <div className="win-breadcrumb-items-repeater">
        {list.map((item, index) => {
          const isLast = index === list.length - 1
          return (
            <div
              key={`${index}-${itemText(item)}`}
              className={`win-breadcrumb-layout-root ${isLast ? 'is-current' : ''}`}
            >
              {isLast ? (
                <div className="win-breadcrumb-current-item">
                  <WinTextBlock className="win-breadcrumb-item-content" Text={itemText(item)} TextWrapping="NoWrap" />
                </div>
              ) : (
                <button
                  type="button"
                  className="win-breadcrumb-item-button"
                  disabled={!IsEnabled}
                  onClick={() => onItemClicked?.({ item, index })}
                >
                  <WinTextBlock className="win-breadcrumb-item-content" Text={itemText(item)} TextWrapping="NoWrap" />
                </button>
              )}
              {!isLast ? (
                <span className="win-breadcrumb-chevron icon" aria-hidden>
                  &#xE76C;
                </span>
              ) : null}
            </div>
          )
        })}
      </div>
    </nav>
  )
}

export default WinBreadcrumbBar
