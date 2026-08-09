import { useMemo, useState } from 'react'
import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinListView from '../../components/WinListView'
import WinMenuBar, { type MenuBarItem } from '../../components/WinMenuBar'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const initialItems = Array.from({ length: 15 }, (_, i) => `List item ${i}`)

export default function StandardUICommandPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('standarduicommand')
  const [listItems, setListItems] = useState(initialItems)
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  const executeDelete = (item?: string) => {
    if (item !== undefined) {
      setListItems((current) => current.filter((entry) => entry !== item))
      setSelectedItems((current) => current.filter((entry) => entry !== item))
      return
    }
    if (selectedItems.length === 0) return
    setListItems((current) => current.filter((entry) => !selectedItems.includes(entry)))
    setSelectedItems([])
  }

  const menuItems = useMemo<MenuBarItem[]>(
    () => [
      {
        Title: 'File',
        Items: [
          { Text: 'New' },
          { Text: 'Open...' },
          { Text: 'Save' },
          { Kind: 'MenuFlyoutSeparator' },
          { Text: 'Exit' }
        ]
      },
      {
        Title: 'Edit',
        Items: [
          {
            Text: 'Delete',
            Icon: '\uE74D',
            IsEnabled: selectedItems.length > 0
          }
        ]
      },
      {
        Title: 'Help',
        Items: [{ Text: 'About' }]
      }
    ],
    [selectedItems.length]
  )

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.standarduicommand')} />
          <WinTextBlock className="page-description" Text={t('text.standarduicommand-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.standarduicommand.exposing')}
            react={`const deleteCommand = {\n  Label: 'Delete',\n  Icon: '\\uE74D',\n  KeyboardAccelerators: ['Delete'],\n  Description: 'Deletes the selected item'\n};\n\n<WinMenuBar Items={menuItems} onItemClick={...} />\n<WinListView ItemsSource={items} SelectionMode="Single" />`}
            example={
              <div className="suic-example">
                <WinTextBlock className="suic-description" Text={t('sample.standarduicommand.exposing-note')} TextWrapping="WrapWholeWords" />
                <WinMenuBar
                  className="suic-win-menu-bar"
                  Theme={pageTheme}
                  Items={menuItems}
                  onItemClick={(item) => {
                    if (item.Text === 'Delete') executeDelete()
                  }}
                />
                <WinListView
                  className="suic-list-view"
                  ItemsSource={listItems}
                  SelectedItems={selectedItems}
                  SelectionMode="Single"
                  onSelectedItemsChange={setSelectedItems}
                  renderItem={(item) => (
                    <div
                      className="suic-list-row"
                      onMouseEnter={() => setHoveredItem(item)}
                      onMouseLeave={() => setHoveredItem(null)}
                    >
                      <span className="suic-list-text">{item}</span>
                      {hoveredItem === item ? (
                        <WinButton
                          className="suic-hover-delete"
                          onClick={(e) => {
                            e.stopPropagation()
                            executeDelete(item)
                          }}
                        >
                          <span className="icon">&#xE74D;</span>
                        </WinButton>
                      ) : null}
                    </div>
                  )}
                />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
