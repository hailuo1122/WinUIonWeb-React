import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinToolTip from '../../components/WinToolTip'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function ToolTipPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('tooltip')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.tooltip')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.tooltip-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.tooltip')}
            react={`<WinToolTip Content="Tooltip text"><WinButton /></WinToolTip>`}
            example={
              <WinToolTip Content="Simple tooltip">
                <WinButton Content="Hover me" />
              </WinToolTip>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
