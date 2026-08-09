import WinScrollViewer from './WinScrollViewer'
import WinTextBlock from './WinTextBlock'
import './WinListBox.css'

type Props = {
  ItemsSource?: Array<string | number>
  SelectedIndex?: number
  SelectionMode?: 'Single' | 'Multiple' | 'None'
  Width?: string | number
  className?: string
  onSelectedIndexChange?: (index: number) => void
  onSelectedItemChange?: (item: string | number | undefined) => void
}

export function WinListBox({
  ItemsSource = [],
  SelectedIndex = -1,
  SelectionMode = 'Single',
  Width = '',
  className = '',
  onSelectedIndexChange,
  onSelectedItemChange
}: Props) {
  return (
    <WinScrollViewer
      className={`win-list-box ${className}`.trim()}
      style={Width !== '' ? { width: typeof Width === 'number' ? `${Width}px` : Width } : undefined}
      VerticalScrollBarVisibility="Auto"
    >
      <div className="win-list-box-items">
        {ItemsSource.map((item, index) => {
          const selected = SelectionMode !== 'None' && SelectedIndex === index
          return (
            <div
              key={`${index}-${String(item)}`}
              className={`win-list-box-item ${selected ? 'selected' : ''}`}
              onClick={() => {
                if (SelectionMode === 'None') return
                onSelectedIndexChange?.(index)
                onSelectedItemChange?.(item)
              }}
            >
              <WinTextBlock Text={String(item)} />
            </div>
          )
        })}
      </div>
    </WinScrollViewer>
  )
}

export default WinListBox
