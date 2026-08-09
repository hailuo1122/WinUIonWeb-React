import { useMemo, useState } from 'react'
import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinItemsRepeater from '../../components/WinItemsRepeater'
import WinRadioButtons from '../../components/WinRadioButtons'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const maxLength = 425
const randomBetween = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min
const makeBar = (length = randomBetween(0, maxLength - 1)) => ({
  Length: length,
  MaxLength: maxLength,
  Height: length / 4,
  MaxHeight: maxLength / 4,
  Diameter: length / 6,
  MaxDiameter: maxLength / 6
})

type BarItem = ReturnType<typeof makeBar>

export default function ItemsRepeaterPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('itemsrepeater')
  const [barItems, setBarItems] = useState<BarItem[]>([makeBar(300), makeBar(25), makeBar(175)])
  const [basicLayoutIndex, setBasicLayoutIndex] = useState(0)
  const [numbers] = useState(() => Array.from({ length: 40 }, (_, i) => i + 1))
  const [virtualLayoutIndex, setVirtualLayoutIndex] = useState(0)
  const [mixedItems] = useState<(string | number)[]>([1, 'Alpha', 2, 'Beta', 3, 'Gamma', 4, 'Delta'])
  const [categories] = useState([
    { CategoryName: 'Fruits', CategoryItems: ['Apple', 'Banana', 'Cherry'] },
    { CategoryName: 'Vegetables', CategoryItems: ['Carrot', 'Lettuce', 'Onion'] }
  ])

  const basicLayouts = useMemo(
    () => [
      { Text: t('sample.stacklayout-vertical'), Value: 'VerticalStackLayout' },
      { Text: t('sample.stacklayout-horizontal'), Value: 'HorizontalStackLayout' },
      { Text: 'UniformGridLayout', Value: 'UniformGridLayout' }
    ],
    [t]
  )
  const basicLayoutKey = (basicLayouts[basicLayoutIndex]?.Value as string) ?? 'VerticalStackLayout'
  const basicLayout =
    basicLayoutKey === 'UniformGridLayout'
      ? { Type: 'UniformGridLayout', MinItemWidth: 100, MinItemHeight: 100, MinColumnSpacing: 8, MinRowSpacing: 8 }
      : basicLayoutKey === 'HorizontalStackLayout'
        ? { Type: 'HorizontalStackLayout', Spacing: 8 }
        : { Type: 'VerticalStackLayout', Spacing: 8 }
  const basicMaxWidth = basicLayoutKey === 'UniformGridLayout' ? 540 : undefined

  const virtualLayouts = useMemo(
    () => [
      { Text: t('sample.stacklayout-vertical'), Value: 'StackLayout' },
      { Text: t('sample.uniform-grid') || 'UniformGrid', Value: 'UniformGridLayout' }
    ],
    [t]
  )
  const virtualLayout =
    virtualLayouts[virtualLayoutIndex]?.Value === 'UniformGridLayout'
      ? { Type: 'UniformGridLayout', MinItemWidth: 108, MinItemHeight: 108, MinColumnSpacing: 12, MinRowSpacing: 12 }
      : { Type: 'StackLayout', Orientation: 'Vertical', Spacing: 8 }

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.itemsrepeater')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.itemsrepeater-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.itemsrepeater.basic-non-interactive')}
            react={`<WinItemsRepeater ItemsSource={items} Layout={layout} />`}
            example={
              <WinScrollViewer
                className="scroll-host"
                style={{ maxWidth: 500, maxHeight: 280, border: '1px solid var(--card-stroke)' }}
                VerticalScrollBarVisibility="Auto"
                HorizontalScrollBarVisibility="Auto"
                HorizontalScrollMode="Auto"
              >
                <WinItemsRepeater
                  ItemsSource={barItems}
                  Layout={basicLayout}
                  MaxWidth={basicMaxWidth}
                  renderItem={(raw) => {
                    const item = raw as BarItem
                    if (basicLayoutKey === 'UniformGridLayout') {
                      return (
                        <div
                          style={{
                            width: item.MaxDiameter,
                            height: item.MaxDiameter,
                            display: 'grid',
                            placeItems: 'center',
                            background: 'var(--subtle-secondary)',
                            borderRadius: '50%'
                          }}
                        >
                          <div
                            style={{
                              width: item.Diameter,
                              height: item.Diameter,
                              borderRadius: '50%',
                              background: 'var(--accent-base)'
                            }}
                          />
                        </div>
                      )
                    }
                    if (basicLayoutKey === 'HorizontalStackLayout') {
                      return (
                        <div
                          style={{
                            height: item.MaxHeight,
                            width: 24,
                            display: 'flex',
                            alignItems: 'flex-end',
                            background: 'var(--subtle-secondary)'
                          }}
                        >
                          <div style={{ width: '100%', height: item.Height, background: 'var(--accent-base)' }} />
                        </div>
                      )
                    }
                    return (
                      <div
                        style={{
                          width: item.MaxLength,
                          height: 16,
                          background: 'var(--subtle-secondary)'
                        }}
                      >
                        <div style={{ width: item.Length, height: '100%', background: 'var(--accent-base)' }} />
                      </div>
                    )
                  }}
                />
              </WinScrollViewer>
            }
            options={
              <div className="vertical-stack" style={{ gap: 12 }}>
                <WinButton Content={t('sample.add-item')} onClick={() => setBarItems((prev) => [...prev, makeBar()])} />
                <WinButton
                  Content={t('sample.remove-item')}
                  onClick={() => setBarItems((prev) => prev.slice(0, -1))}
                />
                <WinRadioButtons
                  Header={t('sample.layout')}
                  ItemsSource={basicLayouts}
                  SelectedIndex={basicLayoutIndex}
                  onSelectedIndexChange={setBasicLayoutIndex}
                />
              </div>
            }
          />

          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.itemsrepeater.virtualizing-scrollable-list-items')}
            react={`<WinItemsRepeater ItemsSource={numbers} Layout={layout} />`}
            example={
              <WinScrollViewer
                style={{ height: 280, border: '1px solid var(--card-stroke)' }}
                VerticalScrollBarVisibility="Auto"
              >
                <WinItemsRepeater
                  Margin="0,0,12,0"
                  ItemsSource={numbers}
                  Layout={virtualLayout}
                  HorizontalAlignment="Stretch"
                  renderItem={(item, index) => (
                    <div
                      style={{
                        minHeight: 48,
                        padding: 12,
                        borderRadius: 8,
                        background: index % 2 === 1 ? 'var(--accent-default)' : 'var(--subtle-secondary)',
                        color: index % 2 === 1 ? 'var(--text-on-accent, #fff)' : 'var(--text-primary)'
                      }}
                    >
                      <WinTextBlock Text={String(item)} Foreground="inherit" />
                    </div>
                  )}
                />
              </WinScrollViewer>
            }
            options={
              <WinRadioButtons
                ItemsSource={virtualLayouts}
                SelectedIndex={virtualLayoutIndex}
                onSelectedIndexChange={setVirtualLayoutIndex}
              />
            }
          />

          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.itemsrepeater.mixed-type-collection')}
            react={`<WinItemsRepeater ItemsSource={mixed} Layout={{ Type: 'UniformGridLayout' }} />`}
            example={
              <div className="vertical-stack" style={{ gap: 12 }}>
                <WinTextBlock Text={t('sample.itemsrepeater.mixed-note')} TextWrapping="WrapWholeWords" />
                <WinItemsRepeater
                  ItemsSource={mixedItems}
                  Layout={{ Type: 'UniformGridLayout', MinItemWidth: 120, MinItemHeight: 80, MinColumnSpacing: 8, MinRowSpacing: 8 }}
                  renderItem={(item) =>
                    typeof item === 'string' ? (
                      <div
                        style={{
                          minHeight: 80,
                          padding: 12,
                          borderRadius: 8,
                          background: 'var(--accent-default)',
                          color: 'var(--text-on-accent, #fff)'
                        }}
                      >
                        <WinTextBlock Text={item} Foreground="inherit" TextWrapping="WrapWholeWords" />
                      </div>
                    ) : (
                      <div
                        style={{
                          minHeight: 80,
                          display: 'grid',
                          placeItems: 'center',
                          borderRadius: 8,
                          background: 'var(--subtle-secondary)',
                          fontSize: 28,
                          fontWeight: 600
                        }}
                      >
                        <WinTextBlock Text={String(item)} FontSize={28} FontWeight={600} />
                      </div>
                    )
                  }
                />
              </div>
            }
          />

          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.itemsrepeater.nested')}
            react={`<WinItemsRepeater Layout={{ Type: 'StackLayout' }}>...</WinItemsRepeater>`}
            example={
              <WinScrollViewer
                style={{ maxWidth: 560, border: '1px solid var(--card-stroke)', padding: 8 }}
                HorizontalScrollBarVisibility="Auto"
                HorizontalScrollMode="Auto"
                VerticalScrollBarVisibility="Disabled"
                VerticalScrollMode="Disabled"
              >
                <WinItemsRepeater
                  ItemsSource={categories}
                  Layout={{ Type: 'StackLayout', Orientation: 'Vertical', Spacing: 16 }}
                  renderItem={(raw) => {
                    const item = raw as { CategoryName: string; CategoryItems: string[] }
                    return (
                      <div>
                        <WinTextBlock Text={item.CategoryName} FontWeight={600} style={{ marginBottom: 8 }} />
                        <WinItemsRepeater
                          ItemsSource={item.CategoryItems}
                          Layout={{ Type: 'StackLayout', Orientation: 'Horizontal', Spacing: 8 }}
                          renderItem={(child) => (
                            <div
                              style={{
                                padding: '6px 12px',
                                borderRadius: 999,
                                background: 'var(--accent-default)',
                                color: 'var(--text-on-accent, #fff)'
                              }}
                            >
                              <WinTextBlock Text={String(child)} Foreground="inherit" />
                            </div>
                          )}
                        />
                      </div>
                    )
                  }}
                />
              </WinScrollViewer>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
