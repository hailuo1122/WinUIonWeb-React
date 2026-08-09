import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const typeRamp = [
  { example: 'Caption', variableFont: 'Small, Regular', sizeLineHeight: '12/16 epx', resourceName: 'CaptionTextBlockStyle', cls: 'type-caption' },
  { example: 'Body', variableFont: 'Text, Regular', sizeLineHeight: '14/20 epx', resourceName: 'BodyTextBlockStyle', cls: 'type-body' },
  { example: 'Body Strong', variableFont: 'Text, SemiBold', sizeLineHeight: '14/20 epx', resourceName: 'BodyStrongTextBlockStyle', cls: 'type-body-strong' },
  { example: 'Body Large', variableFont: 'Text, Regular', sizeLineHeight: '18/24 epx', resourceName: 'BodyLargeTextBlockStyle', cls: 'type-body-large' },
  { example: 'Subtitle', variableFont: 'Display, SemiBold', sizeLineHeight: '20/28 epx', resourceName: 'SubtitleTextBlockStyle', cls: 'type-subtitle' },
  { example: 'Title', variableFont: 'Display, SemiBold', sizeLineHeight: '28/36 epx', resourceName: 'TitleTextBlockStyle', cls: 'type-title' },
  { example: 'Title Large', variableFont: 'Display, SemiBold', sizeLineHeight: '40/52 epx', resourceName: 'TitleLargeTextBlockStyle', cls: 'type-title-large' },
  { example: 'Display', variableFont: 'Display, SemiBold', sizeLineHeight: '68/92 epx', resourceName: 'DisplayTextBlockStyle', cls: 'type-display' }
]

export default function TypographyPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('typography')
  const [info, setInfo] = useState('')

  const showInfo = (name: string) => {
    setInfo(name)
    window.setTimeout(() => setInfo(''), 2000)
  }

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.typography')} />
          <WinTextBlock className="page-description" Text={t('text.typography-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.typography.type-ramp')}
            xaml={`<TextBlock Text="Caption" Style="{StaticResource CaptionTextBlockStyle}" />\n<TextBlock Text="Body" Style="{StaticResource BodyTextBlockStyle}" />\n<TextBlock Text="Display" Style="{StaticResource DisplayTextBlockStyle}" />`}
            example={
              <div className="typography-demo">
                <div className="typography-hero">
                  <div className="typography-showcase">
                    <button type="button" className="typography-item type-display" onClick={() => showInfo('Display')}>Display</button>
                    <button type="button" className="typography-item type-title" onClick={() => showInfo('Title')}>Title</button>
                    <button type="button" className="typography-item type-body-strong" onClick={() => showInfo('Body Strong')}>Body Strong</button>
                    <button type="button" className="typography-item type-body" onClick={() => showInfo('Body')}>Body</button>
                    <button type="button" className="typography-item type-caption" onClick={() => showInfo('Caption')}>Caption</button>
                  </div>
                </div>
                <div className="type-ramp-table">
                  <div className="type-ramp-header">
                    <span>Example</span>
                    <span>Variable Font</span>
                    <span>Size/Line height</span>
                    <span>Style</span>
                  </div>
                  {typeRamp.map((row, index) => (
                    <div key={row.resourceName} className={`type-ramp-row ${index % 2 === 0 ? 'is-alt' : ''}`}>
                      <span className={`${row.cls} type-ramp-example`}>{row.example}</span>
                      <span className="type-ramp-font">{row.variableFont}</span>
                      <span className="type-ramp-size">{row.sizeLineHeight}</span>
                      <code className="type-ramp-resource">{row.resourceName}</code>
                    </div>
                  ))}
                </div>
              </div>
            }
          />
          {info ? (
            <div className="typography-info-tooltip">
              <WinTextBlock className="typography-tooltip-title" Text={info} />
            </div>
          ) : null}
        </div>
      </div>
    </WinScrollViewer>
  )
}
