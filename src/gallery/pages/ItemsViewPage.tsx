import { useState } from 'react'
import WinCheckBox from '../../components/WinCheckBox'
import WinComboBox from '../../components/WinComboBox'
import WinControlExample from '../../components/WinControlExample'
import WinItemsView, { type ItemsViewLayout } from '../../components/WinItemsView'
import WinRadioButtons from '../../components/WinRadioButtons'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

type Item = { Title: string; ImageLocation: string; Likes: number; Description: string }

const mediaBase =
  'https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets/SampleMedia'
const items: Item[] = [
  { Title: 'Cliff', ImageLocation: `${mediaBase}/cliff.jpg`, Likes: 12, Description: 'A cliff by the sea.' },
  { Title: 'Grapes', ImageLocation: `${mediaBase}/grapes.jpg`, Likes: 18, Description: 'A bunch of grapes.' },
  { Title: 'Rainier', ImageLocation: `${mediaBase}/rainier.jpg`, Likes: 27, Description: 'Mount Rainier.' },
  { Title: 'Sunset', ImageLocation: `${mediaBase}/sunset.jpg`, Likes: 31, Description: 'A sunset over water.' },
  { Title: 'Valley', ImageLocation: `${mediaBase}/valley.jpg`, Likes: 44, Description: 'A green valley.' },
  { Title: 'Cliff 2', ImageLocation: `${mediaBase}/cliff.jpg`, Likes: 52, Description: 'Another cliff.' },
  { Title: 'Grapes 2', ImageLocation: `${mediaBase}/grapes.jpg`, Likes: 67, Description: 'More grapes.' },
  { Title: 'Rainier 2', ImageLocation: `${mediaBase}/rainier.jpg`, Likes: 73, Description: 'Another mountain view.' }
]

const layoutOptions = ['LinedFlowLayout', 'UniformGridLayout', 'StackLayout']
const selectionModeOptions = ['None', 'Single', 'Multiple', 'Extended']

export default function ItemsViewPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('itemsview')
  const [invokeOutput, setInvokeOutput] = useState('')
  const [layoutIndex, setLayoutIndex] = useState(1)
  const [selectionModeIndex, setSelectionModeIndex] = useState(2)
  const [isInvokedEnabled, setIsInvokedEnabled] = useState(false)
  const [selected, setSelected] = useState<Item[]>([])
  const [selectionOutput, setSelectionOutput] = useState('')

  const layout = layoutOptions[layoutIndex] ?? 'UniformGridLayout'
  const selectionMode = selectionModeOptions[selectionModeIndex] ?? 'Multiple'

  const itemsViewLayout: ItemsViewLayout =
    layout === 'StackLayout'
      ? { Type: 'StackLayout', Spacing: 5 }
      : layout === 'LinedFlowLayout'
        ? { Type: 'LinedFlowLayout', MinItemWidth: 70, LineHeight: 160, LineSpacing: 5, MinItemSpacing: 5 }
        : { Type: 'UniformGridLayout', MinItemWidth: 150, MinItemHeight: 150, MinColumnSpacing: 5, MinRowSpacing: 5, MaximumRowsOrColumns: 3 }

  const renderGridItem = (item: Item) => (
    <div className="itemsview-layout-item" aria-label={item.Title}>
      <img src={item.ImageLocation} alt={item.Title} />
      <div className="itemsview-overlay">
        <WinTextBlock className="itemsview-overlay-title" Text={item.Title} />
        <div className="itemsview-overlay-row">
          <WinTextBlock className="itemsview-overlay-caption" Text={String(item.Likes)} />
          <WinTextBlock className="itemsview-overlay-caption" Text={t('sample.likes-suffix')} />
        </div>
      </div>
    </div>
  )

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.itemsview')} />
          <WinTextBlock className="page-description" Text={t('text.itemsview-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.itemsview.basic')}
            react={`<WinItemsView\n  ItemsSource={items}\n  IsItemInvokedEnabled\n  onItemInvoked={onInvoked}>\n  {renderItem}\n</WinItemsView>`}
            example={
              <div className="itemsview-sample-stack">
                <WinTextBlock Text={t('sample.itemsview.basic-note')} TextWrapping="WrapWholeWords" />
                <WinItemsView
                  className="itemsview-basic"
                  ItemsSource={items}
                  IsItemInvokedEnabled
                  onItemInvoked={({ InvokedItem }) =>
                    setInvokeOutput(t('sample.itemsview.invoked-output', { item: InvokedItem.Title }))
                  }
                  renderItem={(item) => (
                    <div className="itemsview-image-template" aria-label={item.Title}>
                      <img src={item.ImageLocation} alt={item.Title} />
                    </div>
                  )}
                />
                <WinTextBlock className="itemsview-output" Text={invokeOutput} />
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.itemsview.swappable-layouts')}
            react={`<WinItemsView ItemsSource={items} Layout={{ Type: '${layout}' }}>\n  {renderItem}\n</WinItemsView>`}
            example={
              <div className="itemsview-sample-stack">
                <WinTextBlock Text={t('sample.itemsview.layout-note')} TextWrapping="WrapWholeWords" />
                <WinItemsView
                  className="itemsview-swappable"
                  ItemsSource={items}
                  Layout={itemsViewLayout}
                  renderItem={(item) =>
                    layout === 'StackLayout' ? (
                      <div className="itemsview-stack-row">
                        <img src={item.ImageLocation} alt={item.Title} />
                        <div className="itemsview-stack-text">
                          <WinTextBlock className="itemsview-stack-title" Text={item.Title} />
                          <WinTextBlock className="itemsview-stack-desc" Text={item.Description} TextWrapping="WrapWholeWords" />
                        </div>
                      </div>
                    ) : (
                      renderGridItem(item)
                    )
                  }
                />
              </div>
            }
            options={
              <WinRadioButtons
                Header={t('sample.layout')}
                ItemsSource={layoutOptions}
                SelectedIndex={layoutIndex}
                onSelectedIndexChange={(index) => {
                  setLayoutIndex(index)
                  setSelected([])
                  setSelectionOutput('')
                }}
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.itemsview.item-invocation-selection')}
            react={`<WinItemsView\n  ItemsSource={items}\n  SelectionMode={selectionMode}\n  IsItemInvokedEnabled={isItemInvokedEnabled}\n  SelectedItems={selected}\n  onSelectedItemsChange={...} />`}
            example={
              <div className="itemsview-sample-stack">
                <WinItemsView
                  className="itemsview-selection"
                  ItemsSource={items}
                  Layout={{ Type: 'UniformGridLayout', MinItemWidth: 150, MinItemHeight: 150, MaximumRowsOrColumns: 3 }}
                  SelectionMode={selectionMode}
                  IsItemInvokedEnabled={isInvokedEnabled}
                  SelectedItems={selected}
                  onSelectedItemsChange={(next) => {
                    setSelected(next)
                    setSelectionOutput(t('sample.itemsview.selection-output', { count: next.length }))
                  }}
                  onItemInvoked={({ InvokedItem }) =>
                    setInvokeOutput(t('sample.itemsview.invoked-output', { item: InvokedItem.Title }))
                  }
                  renderItem={renderGridItem}
                />
                <WinTextBlock className="itemsview-output" Text={invokeOutput} />
                <WinTextBlock className="itemsview-output" Text={selectionOutput} />
              </div>
            }
            options={
              <div className="itemsview-selection-options">
                <WinTextBlock Text={t('sample.selection-mode')} />
                <WinComboBox
                  ItemsSource={selectionModeOptions}
                  SelectedIndex={selectionModeIndex}
                  onSelectedIndexChange={(index) => {
                    setSelectionModeIndex(index)
                    setSelected([])
                    setSelectionOutput('')
                  }}
                />
                <WinTextBlock Text={t('sample.is-item-invoked-enabled')} />
                <WinCheckBox IsChecked={isInvokedEnabled} onIsCheckedChange={(v) => setIsInvokedEnabled(v === true)} />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
