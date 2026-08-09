import { useState } from 'react'
import WinBorder from '../../components/WinBorder'
import WinControlExample from '../../components/WinControlExample'
import WinRadioButtons from '../../components/WinRadioButtons'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSlider from '../../components/WinSlider'
import WinStackPanel from '../../components/WinStackPanel'
import WinTextBlock from '../../components/WinTextBlock'
import WinViewbox from '../../components/WinViewbox'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const sliceImage =
  'https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets/SampleMedia/Slices.png'
const stretchItems = ['None', 'Fill', 'Uniform', 'UniformToFill']
const stretchDirectionItems = ['UpOnly', 'DownOnly', 'Both']

export default function ViewboxPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('viewbox')
  const [size, setSize] = useState(200)
  const [stretchIndex, setStretchIndex] = useState(2)
  const [stretchDirectionIndex, setStretchDirectionIndex] = useState(2)
  const stretch = stretchItems[stretchIndex] ?? 'Uniform'
  const stretchDirection = stretchDirectionItems[stretchDirectionIndex] ?? 'Both'

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.viewbox')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.viewbox-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.viewbox.content')}
            react={`<WinViewbox Width={${size}} Height={${size}} Stretch="${stretch}" StretchDirection="${stretchDirection}" />`}
            example={
              <WinViewbox
                Width={size}
                Height={size}
                Stretch={stretch}
                StretchDirection={stretchDirection}
                VerticalAlignment="Top"
              >
                <WinBorder BorderBrush="Gray" BorderThickness={15}>
                  <WinStackPanel Background="DarkGray">
                    <WinStackPanel Orientation="Horizontal">
                      <div style={{ width: 40, height: 10, background: 'Blue' }} />
                      <div style={{ width: 40, height: 10, background: 'Green' }} />
                      <div style={{ width: 40, height: 10, background: 'Red' }} />
                      <div style={{ width: 40, height: 10, background: 'Yellow' }} />
                    </WinStackPanel>
                    <img src={sliceImage} alt="" style={{ display: 'block', maxWidth: '100%' }} />
                    <WinTextBlock Text={t('sample.viewbox.text')} style={{ textAlign: 'center', alignSelf: 'center' }} />
                  </WinStackPanel>
                </WinBorder>
              </WinViewbox>
            }
            options={
              <div className="vertical-stack" style={{ gap: 12 }}>
                <WinSlider Header="Width/Height" Value={size} Minimum={20} Maximum={300} onValueChange={setSize} />
                <WinRadioButtons
                  Header="Stretch"
                  ItemsSource={stretchItems.map((Text) => ({ Text }))}
                  SelectedIndex={stretchIndex}
                  onSelectedIndexChange={setStretchIndex}
                />
                <WinRadioButtons
                  Header="StretchDirection"
                  ItemsSource={stretchDirectionItems.map((Text) => ({ Text }))}
                  SelectedIndex={stretchDirectionIndex}
                  onSelectedIndexChange={setStretchDirectionIndex}
                />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
