import { useMemo, useState } from 'react'
import WinComboBox from '../../components/WinComboBox'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSlider from '../../components/WinSlider'
import WinSplitView from '../../components/WinSplitView'
import WinTextBlock from '../../components/WinTextBlock'
import WinToggleButton from '../../components/WinToggleButton'
import WinToggleSwitch from '../../components/WinToggleSwitch'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const displayModes = ['Inline', 'CompactInline', 'Overlay', 'CompactOverlay']
const paneBackgroundItems = [
  {
    Text: 'SystemControlBackgroundChromeMediumLowBrush',
    Value: 'var(--SystemControlBackgroundChromeMediumLowBrush, var(--layer-default))'
  },
  { Text: 'Red', Value: 'Red' },
  { Text: 'Blue', Value: 'Blue' },
  { Text: 'Green', Value: 'Green' }
]

export default function SplitViewPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('splitview')
  const [isPaneOpen, setIsPaneOpen] = useState(true)
  const [isRight, setIsRight] = useState(false)
  const [displayModeIndex, setDisplayModeIndex] = useState(0)
  const [paneBackgroundIndex, setPaneBackgroundIndex] = useState(0)
  const [openPaneLength, setOpenPaneLength] = useState(256)
  const [compactPaneLength, setCompactPaneLength] = useState(48)
  const [selectedNavLabel, setSelectedNavLabel] = useState('')

  const navLinks = useMemo(
    () => [
      { label: t('sample.splitview.people'), symbol: '\uE716' },
      { label: t('sample.splitview.globe'), symbol: '\uE774' },
      { label: t('sample.splitview.message'), symbol: '\uE8BD' },
      { label: t('sample.splitview.mail'), symbol: '\uE715' }
    ],
    [t]
  )

  const displayMode = displayModes[displayModeIndex]
  const paneBackground = paneBackgroundItems[paneBackgroundIndex]?.Value ?? ''
  const panePlacement = isRight ? 'Right' : 'Left'

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.splitview')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.a-container-with-two-views-one-view-for-the-main')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-basic-splitview')}
            react={`<WinSplitView IsPaneOpen DisplayMode="${displayMode}" />`}
            example={
              <div style={{ width: 400, height: 300, overflow: 'hidden' }}>
                <WinSplitView
                  IsPaneOpen={isPaneOpen}
                  CompactPaneLength={compactPaneLength}
                  DisplayMode={displayMode}
                  OpenPaneLength={openPaneLength}
                  PaneBackground={paneBackground}
                  PanePlacement={panePlacement}
                  MaxWidth={400}
                  onIsPaneOpenChange={setIsPaneOpen}
                  Pane={
                    <div style={{ height: '100%', display: 'grid', gridTemplateRows: 'auto 1fr', overflow: 'hidden' }}>
                      <WinTextBlock
                        Text={t('sample.splitview.pane-content')}
                        style={{ margin: '12px 0 0 60px', fontSize: 14 }}
                      />
                      <WinScrollViewer VerticalScrollMode="Auto" VerticalScrollBarVisibility="Auto">
                        <div>
                          {navLinks.map((item) => (
                            <div
                              key={item.label}
                              role="button"
                              tabIndex={0}
                              onClick={() => setSelectedNavLabel(item.label)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault()
                                  setSelectedNavLabel(item.label)
                                }
                              }}
                              style={{
                                width: '100%',
                                minHeight: 40,
                                display: 'grid',
                                gridTemplateColumns: panePlacement === 'Right' ? '1fr auto' : 'auto 1fr',
                                alignItems: 'center',
                                background:
                                  selectedNavLabel === item.label
                                    ? 'var(--subtle-tertiary)'
                                    : 'transparent',
                                cursor: 'default'
                              }}
                            >
                              {panePlacement === 'Left' ? (
                                <span className="icon" style={{ width: 20, marginLeft: 2, textAlign: 'center' }}>
                                  {item.symbol}
                                </span>
                              ) : null}
                              <WinTextBlock Text={item.label} style={{ marginLeft: panePlacement === 'Left' ? 24 : 0, marginRight: panePlacement === 'Right' ? 24 : 0 }} />
                              {panePlacement === 'Right' ? (
                                <span className="icon" style={{ width: 20, marginRight: 2, textAlign: 'center' }}>
                                  {item.symbol}
                                </span>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      </WinScrollViewer>
                    </div>
                  }
                >
                  <div>
                    <WinTextBlock
                      Text={t('sample.splitview.splitview-content')}
                      style={{ margin: '12px 0 0 12px' }}
                    />
                    <WinTextBlock
                      Text={selectedNavLabel ? `${selectedNavLabel} ${t('sample.splitview.page')}` : ''}
                      style={{ margin: '12px 0 0 12px' }}
                    />
                  </div>
                </WinSplitView>
              </div>
            }
            options={
              <div className="vertical-stack" style={{ gap: 12 }}>
                <WinToggleButton IsChecked={isPaneOpen} onIsCheckedChange={(v) => setIsPaneOpen(v === true)}>
                  <WinTextBlock Text={t('sample.splitview.is-pane-open')} />
                </WinToggleButton>
                <WinToggleSwitch
                  IsOn={isRight}
                  Header={t('sample.splitview.placement')}
                  OffContent={t('sample.splitview.left')}
                  OnContent={t('sample.splitview.right')}
                  onIsOnChange={setIsRight}
                />
                <WinComboBox
                  Header={t('sample.splitview.display-mode')}
                  Width={196}
                  ItemsSource={displayModes}
                  SelectedIndex={displayModeIndex}
                  onSelectedIndexChange={setDisplayModeIndex}
                />
                <WinComboBox
                  Header={t('sample.splitview.pane-background')}
                  Width={196}
                  ItemsSource={paneBackgroundItems}
                  DisplayMemberPath="Text"
                  SelectedIndex={paneBackgroundIndex}
                  onSelectedIndexChange={setPaneBackgroundIndex}
                />
                <WinSlider
                  Header={t('sample.splitview.open-pane-length')}
                  Width={196}
                  Value={openPaneLength}
                  Minimum={128}
                  Maximum={500}
                  StepFrequency={8}
                  onValueChange={setOpenPaneLength}
                />
                <WinSlider
                  Header={t('sample.splitview.compact-pane-length')}
                  Width={196}
                  Value={compactPaneLength}
                  Minimum={24}
                  Maximum={128}
                  StepFrequency={8}
                  onValueChange={setCompactPaneLength}
                />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
