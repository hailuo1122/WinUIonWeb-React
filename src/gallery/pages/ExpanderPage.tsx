import WinControlExample from '../../components/WinControlExample'
import WinExpander from '../../components/WinExpander'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function ExpanderPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('expander')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.expander')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.the-expander-control-lets-you-show-or-hide-less')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.expander.text-header-content')}
            react={`<WinExpander Header="Header">Content</WinExpander>`}
            example={
              <WinExpander
                Header={t('sample.expander.header-text')}
                HeaderIcon={'\uE946'}
              >
                <WinTextBlock Text={t('sample.expander.content-text')} TextWrapping="Wrap" />
              </WinExpander>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
