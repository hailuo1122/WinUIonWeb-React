import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSlider from '../../components/WinSlider'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function SliderPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('slider')
  const [value, setValue] = useState(40)
  const [tickValue, setTickValue] = useState(25)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.slider')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.use-a-slider-to-let-users-set-a-value-by-moving')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-simple-slider')}
            react={`<WinSlider Value={value} onValueChange={setValue} />`}
            example={
              <WinSlider Header="Simple Slider" Value={value} Width={360} onValueChange={setValue} />
            }
            options={<WinTextBlock Text={String(value)} />}
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-simple-slider')}
            react={`<WinSlider TickFrequency={10} TickPlacement="Outside" />`}
            example={
              <WinSlider
                Header="Slider with ticks"
                Value={tickValue}
                TickFrequency={10}
                TickPlacement="Outside"
                StepFrequency={5}
                Width={360}
                onValueChange={setTickValue}
              />
            }
            options={<WinTextBlock Text={String(tickValue)} />}
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
