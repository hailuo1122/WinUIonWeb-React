import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinPullToRefresh from '../../components/WinPullToRefresh'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function PullToRefreshPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('pulltorefresh')
  const [count, setCount] = useState(0)
  const [customCount, setCustomCount] = useState(0)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.pulltorefresh')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.a-container-that-allows-users-to-refresh-content')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.pulltorefresh.basic')}
            react={`<WinPullToRefresh onRefreshRequested={...} />`}
            example={
              <WinPullToRefresh
                className="refresh-surface"
                style={{
                  width: 300,
                  height: 300,
                  background: 'var(--card-bg-secondary)',
                  border: '1px solid var(--text-primary)'
                }}
                onRefreshRequested={(event) => {
                  window.setTimeout(() => {
                    setCount((v) => v + 1)
                    event.Complete()
                  }, 1500)
                }}
              >
                <div style={{ padding: 20, display: 'flex', justifyContent: 'space-between', gap: 24 }}>
                  <WinTextBlock Text={t('sample.pulltorefresh.pull-down')} />
                  <WinTextBlock
                    Text={`${t('sample.pulltorefresh.refresh-count')}: ${count}`}
                    style={{ color: 'var(--accent-base)', fontWeight: 600 }}
                  />
                </div>
              </WinPullToRefresh>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.pulltorefresh.custom-icon')}
            react={`<WinPullToRefresh icon="\\uE1E2" />`}
            example={
              <WinPullToRefresh
                className="refresh-surface"
                icon={'\uE1E2'}
                style={{
                  width: 300,
                  height: 300,
                  background: 'var(--card-bg-secondary)',
                  border: '1px solid var(--text-primary)'
                }}
                onRefreshRequested={(event) => {
                  window.setTimeout(() => {
                    setCustomCount((v) => v + 1)
                    event.Complete()
                  }, 1500)
                }}
              >
                <div style={{ padding: 20, display: 'flex', justifyContent: 'space-between', gap: 24 }}>
                  <WinTextBlock Text={t('sample.pulltorefresh.pull-down-custom')} />
                  <WinTextBlock
                    Text={`${t('sample.pulltorefresh.sync-count')}: ${customCount}`}
                    style={{ color: 'var(--accent-base)', fontWeight: 600 }}
                  />
                </div>
              </WinPullToRefresh>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
