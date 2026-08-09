import WinControlExample from '../../components/WinControlExample'
import WinHyperlinkButton from '../../components/WinHyperlinkButton'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function HyperlinkButtonPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('hyperlinkbutton')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.hyperlinkbutton')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.a-hyperlinkbutton-with-navigateuri')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-hyperlinkbutton-with-navigateuri')}
            react={`<WinHyperlinkButton Content="Go" NavigateUri="https://..." TargetName="_blank" />`}
            example={
              <WinHyperlinkButton
                Content="Microsoft.com"
                NavigateUri="https://www.microsoft.com"
                TargetName="_blank"
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.hyperlink.go-to-togglebutton')}
            react={`<WinHyperlinkButton Content="Click me" onClick={...} />`}
            example={<WinHyperlinkButton Content="Click me" onClick={() => undefined} />}
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
