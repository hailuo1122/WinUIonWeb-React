import { useMemo, useState, type CSSProperties } from 'react'
import WinCheckBox from '../../components/WinCheckBox'
import WinComboBox from '../../components/WinComboBox'
import WinControlExample from '../../components/WinControlExample'
import WinGridView from '../../components/WinGridView'
import WinNumberBox from '../../components/WinNumberBox'
import WinRadioButton from '../../components/WinRadioButton'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

type GridItem = {
  Title: string
  Description: string
  ImageLocation: string
  Likes: number
  Views: number
}

const media = (name: string) =>
  `https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets/SampleMedia/${name}`

const seedItems: GridItem[] = [
  { Title: 'Cliff', Description: 'A scenic cliff by the sea.', ImageLocation: media('cliff.jpg'), Likes: 12, Views: 461 },
  { Title: 'Grapes', Description: 'Fresh grapes in sunlight.', ImageLocation: media('grapes.jpg'), Likes: 9, Views: 312 },
  { Title: 'Rainier', Description: 'A mountain landscape.', ImageLocation: media('rainier.jpg'), Likes: 18, Views: 784 },
  { Title: 'Sunset', Description: 'A warm sunset sky.', ImageLocation: media('sunset.jpg'), Likes: 23, Views: 921 },
  { Title: 'Valley', Description: 'A green valley view.', ImageLocation: media('valley.jpg'), Likes: 14, Views: 538 }
]

const selectionModes = ['None', 'Single', 'Multiple', 'Extended']

export default function GridViewPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('gridview')
  const [items] = useState(seedItems)
  const [basicSelected, setBasicSelected] = useState<GridItem[]>([])
  const [basicOutput, setBasicOutput] = useState('')
  const [columnSpace, setColumnSpace] = useState(5)
  const [rowSpace, setRowSpace] = useState(5)
  const [wrapItemCount, setWrapItemCount] = useState(3)
  const [contentItems, setContentItems] = useState(seedItems)
  const [contentSelected, setContentSelected] = useState<GridItem[]>([])
  const [itemTemplate, setItemTemplate] = useState('Image')
  const [isItemClickEnabled, setIsItemClickEnabled] = useState(false)
  const [canDragItems, setCanDragItems] = useState(false)
  const [canReorderItems, setCanReorderItems] = useState(false)
  const [allowDrop, setAllowDrop] = useState(false)
  const [selectionModeIndex, setSelectionModeIndex] = useState(1)
  const [clickOutput, setClickOutput] = useState('')
  const [selectionOutput, setSelectionOutput] = useState('')

  const selectionMode = selectionModes[selectionModeIndex] ?? 'Single'

  const renderTemplate = useMemo(() => {
    return (item: GridItem) => {
      if (itemTemplate === 'IconText') {
        return (
          <div style={{ width: 280, minHeight: 160, padding: '4px 8px', display: 'grid', gridTemplateColumns: '18px 1fr', gap: '4px 8px' }}>
            <img src={item.ImageLocation} alt="" aria-hidden width={18} style={{ marginTop: 4 }} />
            <WinTextBlock Text={item.Title} />
            <WinTextBlock Text={item.Description} TextWrapping="WrapWholeWords" style={{ gridColumn: '1 / -1', fontSize: 12, color: 'var(--text-secondary)' }} />
          </div>
        )
      }
      if (itemTemplate === 'ImageText') {
        return (
          <div style={{ width: 280, display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 8 }}>
            <img src={item.ImageLocation} alt={item.Title} style={{ height: 100, width: 150, objectFit: 'cover' }} />
            <div>
              <WinTextBlock Text={item.Title} style={{ fontWeight: 600, marginBottom: 8 }} />
              <WinTextBlock Text={`${item.Views} Views`} style={{ fontSize: 12, color: 'var(--text-secondary)' }} />
              <WinTextBlock Text={`${item.Likes} Likes`} style={{ fontSize: 12, color: 'var(--text-secondary)' }} />
            </div>
          </div>
        )
      }
      if (itemTemplate === 'Text') {
        return (
          <div style={{ width: 240, paddingLeft: 8 }}>
            <WinTextBlock Text={item.Title} />
          </div>
        )
      }
      return (
        <img
          src={item.ImageLocation}
          alt={item.Title}
          style={{ width: 190, height: 130, objectFit: 'cover', display: 'block' }}
        />
      )
    }
  }, [itemTemplate])

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.gridview')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.the-gridview-lets-people-browse-and-select-from')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.gridview.basic-simple-datatemplate')}
            react={`<WinGridView ItemsSource={items} IsItemClickEnabled SelectionMode="Single" />`}
            example={
              <div className="vertical-stack" style={{ gap: 15, width: '100%' }}>
                <WinTextBlock Text={t('sample.gridview.basic-note')} TextWrapping="WrapWholeWords" />
                <WinGridView
                  style={{ maxWidth: 650 }}
                  ItemsSource={items}
                  IsItemClickEnabled
                  SelectionMode="Single"
                  SelectedItems={basicSelected}
                  onSelectedItemsChange={setBasicSelected}
                  onItemClick={({ ClickedItem }) => setBasicOutput(`You clicked ${ClickedItem.Title}.`)}
                  renderItem={(item) => (
                    <img
                      src={item.ImageLocation}
                      alt={item.Title}
                      style={{ width: 190, height: 130, objectFit: 'cover', display: 'block' }}
                    />
                  )}
                />
                <WinTextBlock Text={basicOutput} style={{ color: 'var(--text-secondary)' }} />
              </div>
            }
          />

          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.gridview.layout-customization')}
            react={`<WinGridView style={{ '--grid-max-rows': ${wrapItemCount} }} />`}
            example={
              <div className="vertical-stack" style={{ gap: 15, width: '100%' }}>
                <WinTextBlock Text={t('sample.gridview.layout-note')} TextWrapping="WrapWholeWords" />
                <WinGridView
                  className="overlay-grid-view"
                  style={
                    {
                      maxWidth: 650,
                      ['--grid-column-margin']: `${columnSpace}px`,
                      ['--grid-row-margin']: `${rowSpace}px`,
                      ['--grid-max-rows']: String(wrapItemCount)
                    } as CSSProperties
                  }
                  ItemsSource={items}
                  renderItem={(item) => (
                    <div style={{ position: 'relative', width: 100, height: 100, overflow: 'hidden' }}>
                      <img src={item.ImageLocation} alt={item.Title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          right: 0,
                          bottom: 0,
                          height: 40,
                          padding: '2px 5px',
                          background: 'rgba(255,255,255,.75)',
                          color: '#000'
                        }}
                      >
                        <WinTextBlock Text={item.Title} Foreground="#000" />
                        <WinTextBlock Text={`${item.Likes} Likes`} style={{ fontSize: 12 }} Foreground="#000" />
                      </div>
                    </div>
                  )}
                />
              </div>
            }
            options={
              <div className="vertical-stack" style={{ gap: 12, width: 220 }}>
                <WinNumberBox
                  Header={t('sample.space-between-columns')}
                  Minimum={0}
                  Maximum={100}
                  SpinButtonPlacementMode="Inline"
                  Value={columnSpace}
                  onValueChange={setColumnSpace}
                />
                <WinNumberBox
                  Header={t('sample.space-between-rows')}
                  Minimum={0}
                  Maximum={100}
                  SpinButtonPlacementMode="Inline"
                  Value={rowSpace}
                  onValueChange={setRowSpace}
                />
                <WinNumberBox
                  Header={t('sample.maximum-items-before-wrapping')}
                  Minimum={1}
                  Maximum={8}
                  SpinButtonPlacementMode="Inline"
                  Value={wrapItemCount}
                  onValueChange={setWrapItemCount}
                />
              </div>
            }
          />

          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.gridview.content-inside')}
            react={`<WinGridView SelectionMode="${selectionMode}" CanDragItems={${canDragItems}} />`}
            example={
              <div className="vertical-stack" style={{ gap: 15, width: '100%' }}>
                <WinGridView
                  style={{ maxWidth: 650 }}
                  ItemsSource={contentItems}
                  SelectionMode={selectionMode}
                  IsItemClickEnabled={isItemClickEnabled}
                  CanDragItems={canDragItems}
                  CanReorderItems={canReorderItems}
                  AllowDrop={allowDrop}
                  SelectedItems={contentSelected}
                  onSelectedItemsChange={(next) => {
                    setContentSelected(next)
                    setSelectionOutput(`Selected: ${next.map((item) => item.Title).join(', ') || 'None'}`)
                  }}
                  onItemClick={({ ClickedItem }) => setClickOutput(`Clicked: ${ClickedItem.Title}`)}
                  onItemsSourceChange={setContentItems}
                  renderItem={renderTemplate}
                />
                <WinTextBlock Text={clickOutput} style={{ color: 'var(--text-secondary)' }} />
                <WinTextBlock Text={selectionOutput} style={{ color: 'var(--text-secondary)' }} />
              </div>
            }
            options={
              <div className="vertical-stack" style={{ gap: 12, width: 220 }}>
                <WinTextBlock Text="ItemTemplate" />
                {['Image', 'IconText', 'ImageText', 'Text'].map((value) => (
                  <WinRadioButton
                    key={value}
                    GroupName="grid-template"
                    Content={value === 'Image' ? t('sample.image') : value === 'Text' ? t('text.text') : value}
                    IsChecked={itemTemplate === value}
                    onIsCheckedChange={(checked) => {
                      if (checked) setItemTemplate(value)
                    }}
                  />
                ))}
                <WinTextBlock Text={t('sample.gridview.properties')} />
                <WinCheckBox IsChecked={isItemClickEnabled} onIsCheckedChange={(v) => setIsItemClickEnabled(v === true)}>
                  IsItemClickEnabled
                </WinCheckBox>
                <WinCheckBox IsChecked={canDragItems} onIsCheckedChange={(v) => setCanDragItems(v === true)}>
                  CanDragItems
                </WinCheckBox>
                <WinCheckBox IsChecked={canReorderItems} onIsCheckedChange={(v) => setCanReorderItems(v === true)}>
                  CanReorderItems
                </WinCheckBox>
                <WinCheckBox IsChecked={allowDrop} onIsCheckedChange={(v) => setAllowDrop(v === true)}>
                  AllowDrop
                </WinCheckBox>
                <WinComboBox
                  Header="SelectionMode"
                  ItemsSource={selectionModes}
                  SelectedIndex={selectionModeIndex}
                  onSelectedIndexChange={setSelectionModeIndex}
                />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
