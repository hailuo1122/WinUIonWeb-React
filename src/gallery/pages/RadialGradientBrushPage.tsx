import { useState } from 'react'
import WinComboBox from '../../components/WinComboBox'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSlider from '../../components/WinSlider'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const mappingModeOptions = [
  { label: 'RelativeToBoundingBox', value: 'RelativeToBoundingBox' },
  { label: 'Absolute', value: 'Absolute' }
]
const spreadMethodOptions = [
  { label: 'Pad', value: 'Pad' },
  { label: 'Reflect', value: 'Reflect' },
  { label: 'Repeat', value: 'Repeat' }
]

export default function RadialGradientBrushPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('radialgradientbrush')
  const [mappingModeIndex, setMappingModeIndex] = useState(0)
  const [spreadIndex, setSpreadIndex] = useState(0)
  const [centerX, setCenterX] = useState(0.5)
  const [centerY, setCenterY] = useState(0.5)
  const [radiusX, setRadiusX] = useState(0.5)
  const [radiusY, setRadiusY] = useState(0.5)
  const [originX, setOriginX] = useState(0.5)
  const [originY, setOriginY] = useState(0.5)

  const isRelative = mappingModeOptions[mappingModeIndex]?.value === 'RelativeToBoundingBox'
  const max = isRelative ? 1 : 200
  const step = isRelative ? 0.02 : 4
  const unit = isRelative ? '%' : 'px'

  const gradient = `radial-gradient(ellipse ${radiusX * 100}${unit} ${radiusY * 100}${unit} at ${centerX * 100}${unit} ${centerY * 100}${unit}, yellow 0%, blue 100%)`

  const switchMode = (index: number) => {
    setMappingModeIndex(index)
    const value = index === 0 ? 0.5 : 100
    setCenterX(value)
    setCenterY(value)
    setRadiusX(value)
    setRadiusY(value)
    setOriginX(value)
    setOriginY(value)
  }

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.radialgradientbrush')} />
          <WinTextBlock className="page-description" Text={t('text.radialgradientbrush-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.radialgradientbrush.sample')}
            react={`<Rectangle Width={200} Height={200}>\n  <Rectangle.Fill>\n    <media:RadialGradientBrush\n      MappingMode="${isRelative ? 'RelativeToBoundingBox' : 'Absolute'}"\n      Center="${centerX.toFixed(2)},${centerY.toFixed(2)}"\n      RadiusX="${radiusX.toFixed(2)}"\n      RadiusY="${radiusY.toFixed(2)}"\n      GradientOrigin="${originX.toFixed(2)},${originY.toFixed(2)}"\n      SpreadMethod="${spreadMethodOptions[spreadIndex]?.value}">\n      <GradientStop Color="Yellow" Offset="0.0" />\n      <GradientStop Color="Blue" Offset="1" />\n    </media:RadialGradientBrush>\n  </Rectangle.Fill>\n</Rectangle>`}
            example={
              <div className="gradient-container">
                <div className="gradient-rectangle" style={{ background: gradient }} />
              </div>
            }
            options={
              <div className="gradient-options">
                <WinComboBox
                  Header="MappingMode"
                  ItemsSource={mappingModeOptions}
                  SelectedIndex={mappingModeIndex}
                  onSelectedIndexChange={switchMode}
                />
                <WinSlider Header="Center.X" Value={centerX} Minimum={0} Maximum={max} StepFrequency={step} onValueChange={setCenterX} />
                <WinSlider Header="Center.Y" Value={centerY} Minimum={0} Maximum={max} StepFrequency={step} onValueChange={setCenterY} />
                <WinSlider Header="RadiusX" Value={radiusX} Minimum={0} Maximum={max} StepFrequency={step} onValueChange={setRadiusX} />
                <WinSlider Header="RadiusY" Value={radiusY} Minimum={0} Maximum={max} StepFrequency={step} onValueChange={setRadiusY} />
                <WinSlider Header="GradientOrigin.X" Value={originX} Minimum={0} Maximum={max} StepFrequency={step} onValueChange={setOriginX} />
                <WinSlider Header="GradientOrigin.Y" Value={originY} Minimum={0} Maximum={max} StepFrequency={step} onValueChange={setOriginY} />
                <WinComboBox
                  Header="SpreadMethod"
                  ItemsSource={spreadMethodOptions}
                  SelectedIndex={spreadIndex}
                  onSelectedIndexChange={setSpreadIndex}
                />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
