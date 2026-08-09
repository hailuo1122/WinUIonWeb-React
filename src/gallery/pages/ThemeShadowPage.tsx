import { useMemo, useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSlider from '../../components/WinSlider'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function ThemeShadowPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('themeshadow')
  const [zTranslation, setZTranslation] = useState(32)

  const computedShadow = useMemo(() => {
    const depth = zTranslation
    const blur = Math.max(8, depth * 0.5)
    const offsetY = Math.max(4, depth * 0.3)
    const opacity = Math.min(0.26, 0.13 + (depth / 64) * 0.13)
    return `0 ${offsetY}px ${blur}px 0px rgba(0, 0, 0, ${opacity})`
  }, [zTranslation])

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.themeshadow')} />
          <WinTextBlock className="page-description" Text={t('text.themeshadow-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            exampleHeight={320}
            headerText={t('sample.themeshadow.border')}
            react={`<div className="shadow-container">\n  <div className="shadow-caster" style={{\n    transform: \`translateZ(${zTranslation}px)\`,\n    boxShadow: computedShadow\n  }} />\n</div>`}
            example={
              <div className="shadow-container">
                <div
                  className="shadow-caster"
                  style={{
                    transform: `translateZ(${zTranslation}px)`,
                    boxShadow: computedShadow
                  }}
                />
              </div>
            }
            options={
              <WinSlider
                Header="Z-translation"
                Value={zTranslation}
                Minimum={0}
                Maximum={64}
                StepFrequency={1}
                Width="100%"
                onValueChange={setZTranslation}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
