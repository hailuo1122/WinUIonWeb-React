import { useState } from 'react'
import WinButton from '../../components/WinButton'
import WinCheckBox from '../../components/WinCheckBox'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const slicesUrl =
  'https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets/SampleMedia/Slices.png'

export default function IconElementPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('iconelement')
  const [showAsMonochrome, setShowAsMonochrome] = useState(false)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.iconelement')} />
          <WinTextBlock className="page-description" Text={t('text.iconelement-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText="BitmapIcon"
            react={`<BitmapIcon ShowAsMonochrome={${showAsMonochrome}}\n  UriSource="${slicesUrl}" />`}
            example={
              <div className="icon-element-column">
                <WinTextBlock
                  className="icon-element-note"
                  Text={t('sample.iconelement.bitmap-note')}
                  TextWrapping="WrapWholeWords"
                />
                <div
                  className={`bitmap-icon ${showAsMonochrome ? 'monochrome' : ''}`}
                  style={{
                    width: 50,
                    height: 50,
                    backgroundImage: `url(${slicesUrl})`,
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center'
                  }}
                />
              </div>
            }
            options={
              <WinCheckBox IsChecked={showAsMonochrome} onIsCheckedChange={(v) => setShowAsMonochrome(v === true)}>
                Monochrome
              </WinCheckBox>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText="FontIcon"
            react={`<FontIcon Glyph="\\uE790" FontFamily="Segoe MDL2 Assets" />`}
            example={
              <div className="icon-element-column">
                <WinTextBlock className="icon-element-note" Text={t('sample.iconelement.fonticon-note')} TextWrapping="WrapWholeWords" />
                <WinButton>
                  <span className="font-icon icon">&#xE790;</span>
                </WinButton>
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText="ImageIcon (PNG)"
            react={`<ImageIcon Source="${slicesUrl}" />`}
            example={
              <div className="icon-element-column">
                <WinTextBlock className="icon-element-note" Text={t('sample.iconelement.imageicon-note')} TextWrapping="WrapWholeWords" />
                <WinButton>
                  <img src={slicesUrl} alt="Slices" className="image-icon-png" />
                </WinButton>
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText="PathIcon"
            react={`<PathIcon Data="M 16,12 20,2 L 20,16 1,16" />`}
            example={
              <div className="icon-element-column">
                <WinTextBlock className="icon-element-note" Text={t('sample.iconelement.pathicon-note')} TextWrapping="WrapWholeWords" />
                <WinButton>
                  <svg width={20} height={20} viewBox="0 0 20 20" fill="currentColor">
                    <path d="M 16,12 20,2 L 20,16 1,16" />
                  </svg>
                </WinButton>
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText="SymbolIcon"
            react={`<SymbolIcon Symbol="Accept" />`}
            example={
              <div className="icon-element-column">
                <WinTextBlock className="icon-element-note" Text={t('sample.iconelement.symbolicon-note')} TextWrapping="WrapWholeWords" />
                <WinButton>
                  <div className="symbol-icon-stack">
                    <span className="symbol-icon icon">&#xE8FB;</span>
                    <span className="symbol-icon-label">Accept</span>
                  </div>
                </WinButton>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
