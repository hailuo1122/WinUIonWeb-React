import { useMemo, useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSelectorBar from '../../components/WinSelectorBar'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function SelectorBarPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('selectorbar')
  const [pageIndex, setPageIndex] = useState(0)

  const basicItems = useMemo(
    () => [
      { Text: t('text.recent'), Icon: 'Clock' },
      { Text: t('text.shared'), Icon: 'Share' },
      { Text: t('text.favorites'), Icon: 'Favorite' }
    ],
    [t]
  )

  const pageItems = useMemo(
    () => [
      { Text: t('sample.selectorbar.page-1'), IsSelected: true },
      { Text: t('sample.selectorbar.page-2') },
      { Text: t('sample.selectorbar.page-3') },
      { Text: t('sample.selectorbar.page-4') },
      { Text: t('sample.selectorbar.page-5') }
    ],
    [t]
  )

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.selectorbar')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.selectorbar-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.selectorbar.basic')}
            react={`<WinSelectorBar Items={[{ Text, Icon }]} />`}
            example={<WinSelectorBar Items={basicItems} />}
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.selectorbar.frame-slide-transitions')}
            react={`<WinSelectorBar Items={pages} onSelectedIndexChange={setPage} />`}
            example={
              <div className="vertical-stack" style={{ gap: 16 }}>
                <WinSelectorBar Items={pageItems} SelectedIndex={pageIndex} onSelectedIndexChange={setPageIndex} />
                <div
                  style={{
                    minHeight: 120,
                    padding: 16,
                    border: '1px solid var(--card-stroke)',
                    borderRadius: 8,
                    background: 'var(--subtle-secondary)'
                  }}
                >
                  <WinTextBlock Text={pageItems[pageIndex]?.Text ?? ''} FontSize={20} FontWeight={600} />
                  <WinTextBlock Text={`Content for ${pageItems[pageIndex]?.Text ?? ''}`} TextWrapping="Wrap" />
                </div>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
