import WinControlExample from '../../components/WinControlExample'
import WinPivot, { WinPivotItem } from '../../components/WinPivot'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function PivotPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('pivot')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.pivot')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.pivot-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.pivot.basic')}
            react={`<WinPivot Title="EMAIL"><WinPivotItem Header="All" /></WinPivot>`}
            example={
              <WinPivot Title={t('sample.pivot.email')} MinHeight={280}>
                <WinPivotItem Header={t('sample.pivot.all')}>
                  <WinTextBlock Text={t('sample.pivot.all-content')} />
                </WinPivotItem>
                <WinPivotItem Header={t('sample.pivot.unread')}>
                  <WinTextBlock Text={t('sample.pivot.unread-content')} />
                </WinPivotItem>
                <WinPivotItem Header={t('sample.pivot.flagged')}>
                  <WinTextBlock Text={t('sample.pivot.flagged-content')} />
                </WinPivotItem>
                <WinPivotItem Header={t('sample.pivot.urgent')}>
                  <WinTextBlock Text={t('sample.pivot.urgent-content')} />
                </WinPivotItem>
              </WinPivot>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
