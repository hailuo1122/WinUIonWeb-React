import WinControlExample from '../../components/WinControlExample'
import WinRelativePanel from '../../components/WinRelativePanel'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function RelativePanelPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('relativepanel')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.relativepanel')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.relativepanel-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.relativepanel.control')}
            react={`<WinRelativePanel Width={300} Height={108}>...</WinRelativePanel>`}
            example={
              <WinRelativePanel Width={300} Height={108}>
                <div style={{ position: 'absolute', width: 50, height: 50, background: 'Red', left: 0, top: 0 }} />
                <div style={{ position: 'absolute', width: 50, height: 50, background: 'Blue', left: 58, top: 0 }} />
                <div style={{ position: 'absolute', width: 50, height: 50, background: 'Green', right: 0, top: 0 }} />
                <div style={{ position: 'absolute', width: 50, height: 50, background: 'Yellow', right: 0, top: 58 }} />
              </WinRelativePanel>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
