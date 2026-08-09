import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinProgressBar from '../../components/WinProgressBar'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinToggleSwitch from '../../components/WinToggleSwitch'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function ProgressBarPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('progressbar')
  const [value, setValue] = useState(45)
  const [indeterminate, setIndeterminate] = useState(false)
  const [paused, setPaused] = useState(false)
  const [error, setError] = useState(false)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.progressbar')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.progressbar-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.progressbar')}
            react={`<WinProgressBar Value={45} IsIndeterminate={false} />`}
            example={
              <div className="vertical-stack" style={{ width: '100%', maxWidth: 480, gap: 12 }}>
                <WinProgressBar
                  Value={value}
                  IsIndeterminate={indeterminate}
                  ShowPaused={paused}
                  ShowError={error}
                  Width="100%"
                  Height={4}
                />
                <WinTextBlock Text={`${Math.round(value)}%`} />
              </div>
            }
            options={
              <div className="vertical-stack" style={{ gap: 12 }}>
                <label className="simple-range">
                  <WinTextBlock Text={t('text.value') || 'Value'} />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={value}
                    disabled={indeterminate}
                    onChange={(e) => setValue(Number(e.target.value))}
                  />
                </label>
                <WinToggleSwitch Header={t('text.isindeterminate') || 'IsIndeterminate'} IsOn={indeterminate} onIsOnChange={setIndeterminate} />
                <WinToggleSwitch Header={t('text.showpaused') || 'ShowPaused'} IsOn={paused} onIsOnChange={setPaused} />
                <WinToggleSwitch Header={t('text.showerror') || 'ShowError'} IsOn={error} onIsOnChange={setError} />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
