import { useState } from 'react'
import WinComboBox from '../../components/WinComboBox'
import WinControlExample from '../../components/WinControlExample'
import WinGrid from '../../components/WinGrid'
import WinImage from '../../components/WinImage'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSlider from '../../components/WinSlider'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const cliffImage =
  'https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets/SampleMedia/cliff.jpg'
const zoomModes = ['Disabled', 'Enabled']
const scrollModes = ['Disabled', 'Enabled', 'Auto']
const barVisibilities = ['Disabled', 'Auto', 'Hidden', 'Visible']

export default function ScrollViewerPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('scrollviewer')
  const [zoomModeIndex, setZoomModeIndex] = useState(0)
  const [zoomFactor, setZoomFactor] = useState(1)
  const [hModeIndex, setHModeIndex] = useState(2)
  const [vModeIndex, setVModeIndex] = useState(2)
  const [hBarIndex, setHBarIndex] = useState(1)
  const [vBarIndex, setVBarIndex] = useState(1)

  const zoomMode = zoomModes[zoomModeIndex] ?? 'Disabled'
  const hMode = scrollModes[hModeIndex] ?? 'Auto'
  const vMode = scrollModes[vModeIndex] ?? 'Auto'
  const hBar = barVisibilities[hBarIndex] ?? 'Auto'
  const vBar = barVisibilities[vBarIndex] ?? 'Auto'

  return (
    <WinScrollViewer className="gallery-page-scroll" Width="100%" Height="100%" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.scrollviewer')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.scrollviewer-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.scrollviewer.content')}
            react={`<WinScrollViewer Width={400} Height={266} ZoomMode="${zoomMode}" />`}
            example={
              <WinScrollViewer
                Width={400}
                Height={266}
                ZoomMode={zoomMode}
                ZoomFactor={zoomFactor}
                HorizontalScrollMode={hMode as 'Auto'}
                HorizontalScrollBarVisibility={hBar as 'Auto'}
                VerticalScrollMode={vMode as 'Auto'}
                VerticalScrollBarVisibility={vBar as 'Auto'}
              >
                <WinImage Source={cliffImage} Stretch="None" alt={t('text.cliff')} />
              </WinScrollViewer>
            }
            options={
              <WinGrid
                Width="100%"
                MinWidth={200}
                ColumnDefinitions="Auto,*"
                RowDefinitions="Auto,Auto,Auto,Auto,Auto,Auto,Auto,Auto"
                ColumnSpacing={10}
                RowSpacing={8}
              >
                <WinTextBlock Text={t('text.zoom-mode')} style={{ gridColumn: 1, gridRow: 1, alignSelf: 'center' }} />
                <div style={{ gridColumn: 2, gridRow: 1 }}>
                  <WinComboBox
                    Width="100%"
                    ItemsSource={zoomModes}
                    SelectedIndex={zoomModeIndex}
                    onSelectedIndexChange={setZoomModeIndex}
                  />
                </div>
                <div style={{ gridColumn: '1 / span 2', gridRow: 2 }}>
                  <WinSlider
                    Value={zoomFactor}
                    Width="100%"
                    Header={t('text.zoom')}
                    IsEnabled={zoomMode === 'Enabled'}
                    Maximum={10}
                    Minimum={0.1}
                    StepFrequency={0.1}
                    onValueChange={setZoomFactor}
                  />
                </div>
                <WinTextBlock
                  Text={t('text.scroll-mode')}
                  style={{ gridColumn: '1 / span 2', gridRow: 3, textAlign: 'center', marginTop: 4 }}
                />
                <WinTextBlock Text={t('text.horizontal')} style={{ gridColumn: 1, gridRow: 4, alignSelf: 'center' }} />
                <div style={{ gridColumn: 2, gridRow: 4 }}>
                  <WinComboBox
                    Width="100%"
                    ItemsSource={scrollModes}
                    SelectedIndex={hModeIndex}
                    onSelectedIndexChange={setHModeIndex}
                  />
                </div>
                <WinTextBlock Text={t('text.vertical')} style={{ gridColumn: 1, gridRow: 5, alignSelf: 'center' }} />
                <div style={{ gridColumn: 2, gridRow: 5 }}>
                  <WinComboBox
                    Width="100%"
                    ItemsSource={scrollModes}
                    SelectedIndex={vModeIndex}
                    onSelectedIndexChange={setVModeIndex}
                  />
                </div>
                <WinTextBlock
                  Text={t('text.scrollbar-visibility')}
                  style={{ gridColumn: '1 / span 2', gridRow: 6, textAlign: 'center', marginTop: 8 }}
                />
                <WinTextBlock Text={t('text.horizontal')} style={{ gridColumn: 1, gridRow: 7, alignSelf: 'center' }} />
                <div style={{ gridColumn: 2, gridRow: 7 }}>
                  <WinComboBox
                    Width="100%"
                    ItemsSource={barVisibilities}
                    SelectedIndex={hBarIndex}
                    onSelectedIndexChange={setHBarIndex}
                  />
                </div>
                <WinTextBlock Text={t('text.vertical')} style={{ gridColumn: 1, gridRow: 8, alignSelf: 'center' }} />
                <div style={{ gridColumn: 2, gridRow: 8 }}>
                  <WinComboBox
                    Width="100%"
                    ItemsSource={barVisibilities}
                    SelectedIndex={vBarIndex}
                    onSelectedIndexChange={setVBarIndex}
                  />
                </div>
              </WinGrid>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
