import { useState } from 'react'
import WinCanvas from '../../components/WinCanvas'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSlider from '../../components/WinSlider'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function CanvasPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('canvas')
  const [leftValue, setLeftValue] = useState(0)
  const [topValue, setTopValue] = useState(0)
  const [zIndexValue, setZIndexValue] = useState(0)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.canvas')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.canvas-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.canvas.control')}
            react={`<WinCanvas Width={140} Height={140} Background="Gray" />`}
            example={
              <WinCanvas Width={140} Height={140} Background="Gray" VerticalAlignment="Top">
                <div
                  style={{
                    position: 'absolute',
                    width: 40,
                    height: 40,
                    background: 'Red',
                    left: leftValue,
                    top: topValue,
                    zIndex: zIndexValue
                  }}
                />
                <div style={{ position: 'absolute', width: 40, height: 40, background: 'Blue', left: 20, top: 20, zIndex: 1 }} />
                <div style={{ position: 'absolute', width: 40, height: 40, background: 'Green', left: 40, top: 40, zIndex: 2 }} />
                <div style={{ position: 'absolute', width: 40, height: 40, background: 'Yellow', left: 60, top: 60, zIndex: 3 }} />
              </WinCanvas>
            }
            options={
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <WinSlider
                  Value={topValue}
                  Height={110}
                  Header="Canvas.Top"
                  Orientation="Vertical"
                  Maximum={100}
                  Minimum={0}
                  StepFrequency={1}
                  onValueChange={setTopValue}
                />
                <div className="vertical-stack" style={{ gap: 8 }}>
                  <WinSlider
                    Value={leftValue}
                    Width={100}
                    Header="Canvas.Left"
                    Maximum={100}
                    Minimum={0}
                    StepFrequency={1}
                    onValueChange={setLeftValue}
                  />
                  <WinSlider
                    Value={zIndexValue}
                    Width={100}
                    Header="Canvas.ZIndex"
                    Maximum={4}
                    Minimum={0}
                    StepFrequency={1}
                    onValueChange={setZIndexValue}
                  />
                </div>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
