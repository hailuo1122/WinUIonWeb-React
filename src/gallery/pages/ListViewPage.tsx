import { useEffect, useMemo, useState } from 'react'
import WinComboBox from '../../components/WinComboBox'
import WinControlExample from '../../components/WinControlExample'
import WinListView from '../../components/WinListView'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinToggleSwitch from '../../components/WinToggleSwitch'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

type Contact = {
  FirstName: string
  LastName: string
  Company: string
  Name: string
}

const contacts: Contact[] = [
  { FirstName: 'Adam', LastName: 'Smith', Company: 'Microsoft', Name: 'Adam Smith' },
  { FirstName: 'Bill', LastName: 'Gates', Company: 'TerraPower', Name: 'Bill Gates' },
  { FirstName: 'Clara', LastName: 'Oswald', Company: 'UNIT', Name: 'Clara Oswald' },
  { FirstName: 'David', LastName: 'Chen', Company: 'Apple', Name: 'David Chen' },
  { FirstName: 'Eve', LastName: 'Torres', Company: 'Google', Name: 'Eve Torres' },
  { FirstName: 'Frank', LastName: 'Wright', Company: 'Adobe', Name: 'Frank Wright' },
  { FirstName: 'Grace', LastName: 'Hopper', Company: 'Navy', Name: 'Grace Hopper' },
  { FirstName: 'Henry', LastName: 'Ford', Company: 'Ford', Name: 'Henry Ford' }
]

const selectionModeOptions = ['None', 'Single', 'Multiple', 'Extended'] as const

function ContactRow({ item }: { item: Contact }) {
  return (
    <div className="contact-template">
      <div className="contact-avatar" />
      <div>
        <WinTextBlock Text={item.Name} />
        <WinTextBlock className="caption-text" Text={item.Company} />
      </div>
    </div>
  )
}

export default function ListViewPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('listview')
  const [selectionModeIndex, setSelectionModeIndex] = useState(1)
  const [selectionSelected, setSelectionSelected] = useState<Contact[]>([])
  const [dragList, setDragList] = useState(() => contacts.slice(0, 5))
  const [dragSelected, setDragSelected] = useState<Contact[]>([])
  const [stickyOn, setStickyOn] = useState(false)
  const selectionMode = selectionModeOptions[selectionModeIndex] ?? 'Single'

  useEffect(() => {
    setSelectionSelected([])
  }, [selectionMode])

  const groups = useMemo(
    () =>
      [
        { key: 'A', items: contacts.filter((item) => item.LastName.startsWith('S')) },
        { key: 'B', items: contacts.filter((item) => item.LastName.startsWith('G')) },
        {
          key: 'C',
          items: contacts.filter(
            (item) => item.LastName.startsWith('O') || item.LastName.startsWith('C')
          )
        },
        {
          key: 'D',
          items: contacts.filter(
            (item) => item.LastName.startsWith('T') || item.LastName.startsWith('W')
          )
        },
        {
          key: 'F',
          items: contacts.filter(
            (item) => item.LastName.startsWith('F') || item.LastName.startsWith('H')
          )
        }
      ].filter((group) => group.items.length > 0),
    []
  )

  const flatGroupedItems = useMemo(
    () =>
      groups.flatMap((group) => [
        { kind: 'header' as const, key: group.key, Name: group.key, Company: '', FirstName: '', LastName: '' },
        ...group.items.map((item) => ({ kind: 'item' as const, ...item }))
      ]),
    [groups]
  )

  const moveSelected = (direction: -1 | 1) => {
    if (dragSelected.length === 0) return
    const selected = dragSelected[0]
    setDragList((current) => {
      const index = current.findIndex((item) => item.Name === selected.Name)
      if (index < 0) return current
      const nextIndex = index + direction
      if (nextIndex < 0 || nextIndex >= current.length) return current
      const next = [...current]
      const [item] = next.splice(index, 1)
      next.splice(nextIndex, 0, item)
      return next
    })
  }

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.listview')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.a-listview-displays-data-in-a-vertical-list-with')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            className="basic-input-example-theme"
            theme={pageTheme}
            headerText={t('sample.listview.basic-simple-datatemplate')}
            react={`<WinListView ItemsSource={contacts} SelectionMode="Single">\n  {(item) => <WinTextBlock Text={item.Name} />}\n</WinListView>`}
            example={
              <div className="sample-stack">
                <WinTextBlock Text={t('sample.listview.basic-note')} TextWrapping="WrapWholeWords" />
                <div className="listview-demo-scroll narrow">
                  <WinListView ItemsSource={contacts} SelectionMode="Single">
                    {(item) => <WinTextBlock Text={item.Name} />}
                  </WinListView>
                </div>
              </div>
            }
          />

          <WinControlExample
            className="basic-input-example-theme"
            theme={pageTheme}
            headerText={t('sample.listview.selection-support')}
            react={`<WinListView ItemsSource={contacts} SelectionMode={selectionMode} SelectedItems={selected} />`}
            example={
              <div className="sample-stack">
                <WinTextBlock Text={t('sample.listview.selection-note')} TextWrapping="WrapWholeWords" />
                <div className="listview-demo-scroll">
                  <WinListView
                    ItemsSource={contacts}
                    SelectionMode={selectionMode === 'None' ? 'None' : selectionMode === 'Multiple' || selectionMode === 'Extended' ? 'Multiple' : 'Single'}
                    SelectedItems={selectionSelected}
                    onSelectedItemsChange={setSelectionSelected}
                  >
                    {(item) => <ContactRow item={item} />}
                  </WinListView>
                </div>
              </div>
            }
            options={
              <WinComboBox
                Header="SelectionMode"
                ItemsSource={[...selectionModeOptions]}
                SelectedIndex={selectionModeIndex}
                onSelectedIndexChange={setSelectionModeIndex}
              />
            }
          />

          <WinControlExample
            className="basic-input-example-theme"
            theme={pageTheme}
            headerText={t('sample.listview.drag-drop-reordering')}
            react={`<WinListView ItemsSource={items} CanReorderItems />`}
            example={
              <div className="sample-stack">
                <WinTextBlock Text={t('sample.listview.drag-drop-note')} TextWrapping="WrapWholeWords" />
                <div className="listview-demo-scroll">
                  <WinListView
                    ItemsSource={dragList}
                    SelectionMode="Single"
                    SelectedItems={dragSelected}
                    onSelectedItemsChange={setDragSelected}
                  >
                    {(item) => <WinTextBlock Text={item.Name} />}
                  </WinListView>
                </div>
                <div className="horizontal-stack">
                  <button type="button" className="listview-reorder-button" onClick={() => moveSelected(-1)}>
                    Move up
                  </button>
                  <button type="button" className="listview-reorder-button" onClick={() => moveSelected(1)}>
                    Move down
                  </button>
                </div>
              </div>
            }
          />

          <WinControlExample
            className="basic-input-example-theme"
            theme={pageTheme}
            headerText={t('sample.listview.grouped-headers')}
            react={`<WinListView ItemsSource={groups} IsGrouped AreStickyGroupHeadersEnabled={stickyOn} />`}
            example={
              <div className="sample-stack">
                <WinTextBlock Text={t('sample.listview.grouped-note')} TextWrapping="WrapWholeWords" />
                <div className={`listview-demo-scroll ${stickyOn ? 'sticky-headers' : ''}`}>
                  <WinListView ItemsSource={flatGroupedItems} SelectionMode="Single">
                    {(item) =>
                      item.kind === 'header' ? (
                        <WinTextBlock className="group-header" Text={item.key} />
                      ) : (
                        <ContactRow item={item} />
                      )
                    }
                  </WinListView>
                </div>
              </div>
            }
            options={
              <WinToggleSwitch
                Header={t('sample.sticky-headers')}
                IsOn={stickyOn}
                onIsOnChange={setStickyOn}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
