import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinRadioButtons from '../../components/WinRadioButtons'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSlider from '../../components/WinSlider'
import WinStackPanel from '../../components/WinStackPanel'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const rectangleColors = ['Red', 'Blue', 'Green', 'Yellow']

export default function StackPanelPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('stackpanel')
  const [orientationIndex, setOrientationIndex] = useState(1)
  const [spacing, setSpacing] = useState(8)
  const orientation = orientationIndex === 0 ? 'Horizontal' : 'Vertical'

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.stackpanel')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.stackpanel-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.stackpanel.control')}
            react={`<WinStackPanel Orientation="${orientation}" Spacing={${spacing}} />`}
            example={
              <WinStackPanel Orientation={orientation} Spacing={spacing} VerticalAlignment="Top">
                {rectangleColors.map((color) => (
                  <div key={color} style={{ width: 40, height: 40, background: color }} />
                ))}
              </WinStackPanel>
            }
            options={
              <div className="vertical-stack" style={{ gap: 12 }}>
                <WinRadioButtons
                  Header="Orientation"
                  ItemsSource={[{ Text: 'Horizontal' }, { Text: 'Vertical' }]}
                  SelectedIndex={orientationIndex}
                  onSelectedIndexChange={setOrientationIndex}
                />
                <WinSlider
                  Header="Spacing"
                  Value={spacing}
                  Minimum={0}
                  Maximum={16}
                  StepFrequency={1}
                  TickFrequency={1}
                  TickPlacement="Outside"
                  onValueChange={setSpacing}
                />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
