import { useState } from 'react'
import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const rows = [
  { radius: 8, usage: 'Top-level containers such as app windows, flyouts, cards and dialogs.', style: 'OverlayCornerRadius' },
  { radius: 4, usage: 'In-page elements such as controls and list backplates.', style: 'ControlCornerRadius' },
  { radius: 0, usage: 'Straight edges that intersect with other straight edges.', style: 'N/a' }
]

export default function GeometryPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('geometry')
  const [copied, setCopied] = useState('')

  const copyToClipboard = (text: string) => {
    void navigator.clipboard?.writeText(text)
    setCopied(text)
  }

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.geometry')} />
          <WinTextBlock className="page-description" Text={t('text.geometry-description')} TextWrapping="WrapWholeWords" />
          <WinTextBlock className="page-description" Text={t('text.geometry-corner-radius-note')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.geometry.corner-radius')}
            react={`<Grid CornerRadius="{StaticResource OverlayCornerRadius}" />\n<Grid CornerRadius="{StaticResource ControlCornerRadius}" />`}
            example={
              <div className="geometry-container">
                <div className="radius-table">
                  <div className="radius-table-header">
                    <span>{t('sample.geometry.corner-radius')}</span>
                    <span>Usage</span>
                    <span>Style</span>
                    <span />
                  </div>
                  {rows.map((row) => (
                    <div key={row.radius} className="radius-table-row">
                      <div className="radius-visual-cell">
                        <span className="radius-sample" style={{ borderRadius: row.radius }} />
                        <span>{row.radius}px</span>
                      </div>
                      <span className="radius-usage">{row.usage}</span>
                      <code className="radius-code">{row.style}</code>
                      <WinButton
                        className="radius-copy-button"
                        onClick={() => copyToClipboard(row.style)}
                      >
                        <span className="icon">&#xE8C8;</span>
                      </WinButton>
                    </div>
                  ))}
                </div>
                {copied ? (
                  <WinTextBlock className="geometry-copied" Text={`${t('sample.geometry.copied')}: ${copied}`} />
                ) : null}
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
