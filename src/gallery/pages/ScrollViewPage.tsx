import { useRef, useState } from 'react'
import WinButton from '../../components/WinButton'
import WinComboBox from '../../components/WinComboBox'
import WinControlExample from '../../components/WinControlExample'
import WinGrid from '../../components/WinGrid'
import WinImage from '../../components/WinImage'
import WinNumberBox from '../../components/WinNumberBox'
import WinScrollView, { type WinScrollViewHandle } from '../../components/WinScrollView'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinStackPanel from '../../components/WinStackPanel'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const sampleMedia =
  'https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets/SampleMedia'
const cliffImage = `${sampleMedia}/cliff.jpg`
const velocityNames = ['grapes', 'rainier', 'sunset', 'treetops', 'valley', 'cliff']
const velocityImages = velocityNames.map((name) => ({ name, source: `${sampleMedia}/${name}.jpg` }))
const animationNames = ['leaves', 'carousel', 'bicycles', 'pond', 'marina', 'beach', 'rampart', 'mountain']
const animationImages = animationNames.map((name, index) => ({
  name,
  source: `${sampleMedia}/LandscapeImage${index + 1}.jpg`
}))

const zoomModes = ['Enabled', 'Disabled']
const scrollModes = ['Enabled', 'Disabled', 'Auto']
const barVisibilities = ['Auto', 'Visible', 'Hidden']
const animationModes = ['Default', 'Accordion', 'Teleportation']

export default function ScrollViewPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('scrollview')
  const scrollView2Ref = useRef<WinScrollViewHandle>(null)
  const scrollView3Ref = useRef<WinScrollViewHandle>(null)
  const [zoomModeIndex, setZoomModeIndex] = useState(0)
  const [zoomFactor, setZoomFactor] = useState(4)
  const [hModeIndex, setHModeIndex] = useState(2)
  const [vModeIndex, setVModeIndex] = useState(2)
  const [hBarIndex, setHBarIndex] = useState(0)
  const [vBarIndex, setVBarIndex] = useState(0)
  const [verticalVelocity, setVerticalVelocity] = useState(30)
  const [animationIndex, setAnimationIndex] = useState(0)
  const [animationDuration, setAnimationDuration] = useState(1500)

  const zoomMode = zoomModes[zoomModeIndex] ?? 'Enabled'
  const hMode = scrollModes[hModeIndex] ?? 'Auto'
  const vMode = scrollModes[vModeIndex] ?? 'Auto'
  const hBar = barVisibilities[hBarIndex] ?? 'Auto'
  const vBar = barVisibilities[vBarIndex] ?? 'Auto'
  const animation = animationModes[animationIndex] ?? 'Default'

  const onVerticalVelocityChanged = (newValue: number) => {
    const view = scrollView2Ref.current
    if (!view) return
    const offset = view.VerticalOffset
    const max = view.ScrollableHeight
    let velocity = newValue
    if (newValue <= 30 && newValue >= -30) {
      velocity = offset === 0 ? 30 : offset === max ? -30 : velocity
    } else if (newValue < 30 && offset === 0) {
      velocity = 30
    } else if (newValue > 30 && offset === max) {
      velocity = -30
    }
    setVerticalVelocity(velocity)
  }

  const scrollWithAnimation = () => {
    const view = scrollView3Ref.current
    if (!view) return
    const start = view.VerticalOffset
    const max = view.ScrollableHeight
    const target = start > max / 2 ? max / 5 : (4 * max) / 5
    const started = performance.now()

    const animate = (timestamp: number) => {
      const progress = Math.min(1, (timestamp - started) / animationDuration)
      const eased = 1 - Math.pow(1 - progress, 3)
      view.ScrollTo(0, start + (target - start) * eased)
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.scrollview')} />
          <WinTextBlock className="page-description" Text={t('text.scrollview-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.scrollview.content')}
            react={`<WinScrollView\n  Width={400} Height={266}\n  ZoomMode="${zoomMode}"\n  ZoomFactor={${zoomFactor}}\n  HorizontalScrollMode="${hMode}"\n  VerticalScrollMode="${vMode}"\n  HorizontalScrollBarVisibility="${hBar}"\n  VerticalScrollBarVisibility="${vBar}">\n  <WinImage Source="${cliffImage}" Stretch="Uniform" />\n</WinScrollView>`}
            example={
              <WinStackPanel Spacing={16}>
                <WinTextBlock Text={t('sample.scrollview.content-note')} TextWrapping="Wrap" />
                <WinScrollView
                  Width={400}
                  Height={266}
                  ZoomMode={zoomMode}
                  ZoomFactor={zoomFactor}
                  HorizontalScrollMode={hMode as 'Auto'}
                  HorizontalScrollBarVisibility={hBar as 'Auto'}
                  VerticalScrollMode={vMode as 'Auto'}
                  VerticalScrollBarVisibility={vBar as 'Auto'}
                >
                  <WinImage Source={cliffImage} Stretch="Uniform" alt={t('text.cliff')} />
                </WinScrollView>
              </WinStackPanel>
            }
            options={
              <WinGrid
                Width="100%"
                MinWidth={200}
                ColumnDefinitions="Auto,*"
                RowDefinitions="Auto,Auto,Auto,Auto,Auto,Auto,Auto,Auto"
                ColumnSpacing={12}
                RowSpacing={8}
              >
                <WinTextBlock Text={t('text.zoom-mode')} style={{ gridColumn: 1, gridRow: 1, alignSelf: 'center' }} />
                <div style={{ gridColumn: 2, gridRow: 1 }}>
                  <WinComboBox Width="100%" ItemsSource={zoomModes} SelectedIndex={zoomModeIndex} onSelectedIndexChange={setZoomModeIndex} />
                </div>
                <div style={{ gridColumn: '1 / span 2', gridRow: 2 }}>
                  <WinNumberBox
                    Value={zoomFactor}
                    Width="100%"
                    Header={t('text.zoom-factor')}
                    Minimum={0.1}
                    Maximum={10}
                    onValueChange={(v) => Number.isFinite(v) && setZoomFactor(v)}
                  />
                </div>
                <WinTextBlock Text={t('text.scroll-mode')} style={{ gridColumn: '1 / span 2', gridRow: 3, textAlign: 'center', marginTop: 4 }} />
                <WinTextBlock Text={t('text.horizontal')} style={{ gridColumn: 1, gridRow: 4, alignSelf: 'center' }} />
                <div style={{ gridColumn: 2, gridRow: 4 }}>
                  <WinComboBox Width="100%" ItemsSource={scrollModes} SelectedIndex={hModeIndex} onSelectedIndexChange={setHModeIndex} />
                </div>
                <WinTextBlock Text={t('text.vertical')} style={{ gridColumn: 1, gridRow: 5, alignSelf: 'center' }} />
                <div style={{ gridColumn: 2, gridRow: 5 }}>
                  <WinComboBox Width="100%" ItemsSource={scrollModes} SelectedIndex={vModeIndex} onSelectedIndexChange={setVModeIndex} />
                </div>
                <WinTextBlock Text={t('text.scrollbar-visibility')} style={{ gridColumn: '1 / span 2', gridRow: 6, textAlign: 'center', marginTop: 8 }} />
                <WinTextBlock Text={t('text.horizontal')} style={{ gridColumn: 1, gridRow: 7, alignSelf: 'center' }} />
                <div style={{ gridColumn: 2, gridRow: 7 }}>
                  <WinComboBox Width="100%" ItemsSource={barVisibilities} SelectedIndex={hBarIndex} onSelectedIndexChange={setHBarIndex} />
                </div>
                <WinTextBlock Text={t('text.vertical')} style={{ gridColumn: 1, gridRow: 8, alignSelf: 'center' }} />
                <div style={{ gridColumn: 2, gridRow: 8 }}>
                  <WinComboBox Width="100%" ItemsSource={barVisibilities} SelectedIndex={vBarIndex} onSelectedIndexChange={setVBarIndex} />
                </div>
              </WinGrid>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.scrollview.constant-velocity')}
            react={`<WinScrollView ref={scrollView} Height={300} Width={400}>\n  <WinStackPanel>\n    {velocityImages.map((img) => <WinImage Source={img.source} />)}\n  </WinStackPanel>\n</WinScrollView>`}
            example={
              <WinStackPanel Spacing={16}>
                <WinTextBlock Text={t('sample.scrollview.velocity-note')} TextWrapping="Wrap" />
                <WinScrollView ref={scrollView2Ref} Width={400} Height={300}>
                  <WinStackPanel>
                    {velocityImages.map((image) => (
                      <WinImage key={image.name} Source={image.source} alt={image.name} />
                    ))}
                  </WinStackPanel>
                </WinScrollView>
              </WinStackPanel>
            }
            options={
              <WinNumberBox
                Value={verticalVelocity}
                Width="100%"
                Header={t('text.vertical-velocity')}
                Minimum={-200}
                Maximum={200}
                onValueChange={(v) => Number.isFinite(v) && onVerticalVelocityChanged(v)}
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.scrollview.programmatic-animation')}
            react={`<WinScrollView ref={scrollView} Height={300} Width={400}>\n  ...\n</WinScrollView>\n<WinButton onClick={scrollWithAnimation}>Scroll with animation</WinButton>`}
            example={
              <WinStackPanel Spacing={16}>
                <WinTextBlock Text={t('sample.scrollview.animation-note')} TextWrapping="Wrap" />
                <WinScrollView ref={scrollView3Ref} Width={400} Height={300}>
                  <WinStackPanel>
                    {animationImages.map((image) => (
                      <WinImage key={image.name} Source={image.source} alt={image.name} />
                    ))}
                  </WinStackPanel>
                </WinScrollView>
              </WinStackPanel>
            }
            options={
              <WinStackPanel Spacing={12}>
                <WinComboBox
                  Width="100%"
                  Header={t('text.scroll-with-animation')}
                  ItemsSource={animationModes}
                  SelectedIndex={animationIndex}
                  onSelectedIndexChange={setAnimationIndex}
                />
                <WinNumberBox
                  Value={animationDuration}
                  Width="100%"
                  Header={t('text.animation-duration-msec')}
                  Minimum={1000}
                  Maximum={5000}
                  onValueChange={(v) => Number.isFinite(v) && setAnimationDuration(v)}
                />
                <WinButton onClick={scrollWithAnimation}>
                  <WinTextBlock Text={t('text.scroll-with-animation')} />
                </WinButton>
              </WinStackPanel>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
