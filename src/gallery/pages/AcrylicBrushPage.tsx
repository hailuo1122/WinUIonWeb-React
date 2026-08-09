import { useEffect, useState } from 'react'
import WinComboBox from '../../components/WinComboBox'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSlider from '../../components/WinSlider'
import WinTextBlock from '../../components/WinTextBlock'
import WinHyperlinkButton from '../../components/WinHyperlinkButton'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const colorOptions = [
  { label: 'Black', value: 'rgba(0, 0, 0, 1)' },
  { label: 'Red', value: 'rgba(255, 0, 0, 1)' },
  { label: 'Blue', value: 'rgba(0, 0, 255, 1)' }
]
const fallbackColorOptions = [
  { label: 'Green', value: 'rgb(0, 128, 0)' },
  { label: 'Yellow', value: 'rgb(255, 255, 0)' }
]

export default function AcrylicBrushPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('acrylic')
  const [demoWidth, setDemoWidth] = useState(652)
  const [demoHeight, setDemoHeight] = useState(252)
  const [tintOpacity, setTintOpacity] = useState(0.8)
  const [tintColorIndex, setTintColorIndex] = useState(0)
  const [fallbackColorIndex, setFallbackColorIndex] = useState(0)
  const [luminosityTintOpacity, setLuminosityTintOpacity] = useState(0.8)
  const [luminosityOpacity, setLuminosityOpacity] = useState(0.8)

  useEffect(() => {
    const updateDemoSize = () => {
      const width = window.innerWidth
      if (width >= 800) {
        setDemoWidth(652)
        setDemoHeight(252)
      } else if (width >= 500) {
        setDemoWidth(500)
        setDemoHeight(252)
      } else {
        setDemoWidth(320)
        setDemoHeight(200)
      }
    }
    updateDemoSize()
    window.addEventListener('resize', updateDemoSize)
    return () => window.removeEventListener('resize', updateDemoSize)
  }, [])

  const tintColor = colorOptions[tintColorIndex]?.value ?? 'rgba(0, 0, 0, 1)'
  const fallbackColor = fallbackColorOptions[fallbackColorIndex]?.value ?? 'rgb(0, 128, 0)'

  const acrylicShapes = (
    <div className="acrylic-background-shapes">
      <div className="acrylic-shape acrylic-rect-aqua" />
      <div className="acrylic-shape acrylic-ellipse-magenta" />
      <div className="acrylic-shape acrylic-rect-yellow" />
    </div>
  )

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.acrylic')} />
          <WinTextBlock className="page-description" Text={t('text.acrylic-description')} TextWrapping="WrapWholeWords" />
          <WinHyperlinkButton NavigateUri="https://learn.microsoft.com/windows/apps/design/style/acrylic" TargetName="_blank">
            <WinTextBlock Text={t('text.acrylic-documentation')} />
          </WinHyperlinkButton>
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.acrylic.default')}
            react={`<div className="acrylic-demo">\n  <div className="background-shapes">...</div>\n  <div className="acrylic-layer default-acrylic" />\n</div>`}
            example={
              <div className="acrylic-demo" style={{ width: demoWidth, height: demoHeight }}>
                {acrylicShapes}
                <div className="acrylic-layer acrylic-default" />
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.acrylic.custom')}
            react={`<div className="acrylic-layer" style={{\n  '--tint-color': tintColor,\n  '--tint-opacity': tintOpacity,\n  '--fallback-color': fallbackColor\n}} />`}
            example={
              <div className="acrylic-demo" style={{ width: demoWidth, height: demoHeight }}>
                {acrylicShapes}
                <div
                  className="acrylic-layer acrylic-custom"
                  style={{
                    ['--tint-color' as string]: tintColor,
                    ['--tint-opacity' as string]: String(tintOpacity),
                    ['--fallback-color' as string]: fallbackColor
                  }}
                />
              </div>
            }
            options={
              <div className="acrylic-options">
                <div className="acrylic-option-row">
                  <span className="acrylic-option-label">{t('sample.acrylic.tint-opacity')}</span>
                  <WinSlider Value={tintOpacity} Width="100%" Minimum={0} Maximum={1} onValueChange={setTintOpacity} />
                  <span className="acrylic-option-value">{tintOpacity.toFixed(3)}</span>
                </div>
                <div className="acrylic-option-row">
                  <span className="acrylic-option-label">{t('sample.acrylic.tint-color')}</span>
                  <WinComboBox
                    Width="100%"
                    ItemsSource={colorOptions}
                    SelectedIndex={tintColorIndex}
                    onSelectedIndexChange={setTintColorIndex}
                  />
                </div>
                <div className="acrylic-option-row">
                  <span className="acrylic-option-label">{t('sample.acrylic.fallback-color')}</span>
                  <WinComboBox
                    Width="100%"
                    ItemsSource={fallbackColorOptions}
                    SelectedIndex={fallbackColorIndex}
                    onSelectedIndexChange={setFallbackColorIndex}
                  />
                </div>
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.acrylic.luminosity')}
            react={`<div\n  className="acrylic-layer luminosity-acrylic"\n  style={{ '--tint-opacity': tintOpacity, '--luminosity-opacity': opacity }}\n/>`}
            example={
              <div className="acrylic-demo" style={{ width: demoWidth, height: demoHeight }}>
                {acrylicShapes}
                <div
                  className="acrylic-layer acrylic-luminosity"
                  style={{
                    ['--tint-opacity' as string]: String(luminosityTintOpacity),
                    ['--luminosity-opacity' as string]: String(luminosityOpacity)
                  }}
                />
              </div>
            }
            options={
              <div className="acrylic-options">
                <div className="acrylic-option-row">
                  <span className="acrylic-option-label">{t('sample.acrylic.tint-opacity')}</span>
                  <WinSlider Value={luminosityTintOpacity} Width="100%" Minimum={0} Maximum={1} onValueChange={setLuminosityTintOpacity} />
                  <span className="acrylic-option-value">{luminosityTintOpacity.toFixed(3)}</span>
                </div>
                <div className="acrylic-option-row">
                  <span className="acrylic-option-label">{t('sample.acrylic.luminosity-opacity')}</span>
                  <WinSlider Value={luminosityOpacity} Width="100%" Minimum={0} Maximum={1} onValueChange={setLuminosityOpacity} />
                  <span className="acrylic-option-value">{luminosityOpacity.toFixed(3)}</span>
                </div>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
