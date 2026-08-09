import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinProgressRing from '../../components/WinProgressRing'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinToggleSwitch from '../../components/WinToggleSwitch'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function ProgressRingPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('progressring')
  const [active, setActive] = useState(true)
  const [indeterminate, setIndeterminate] = useState(true)
  const [value, setValue] = useState(40)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.progressring')} />
          <WinTextBlock className="page-description" Text={t('text.progressring-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.progressring')}
            react={`<WinProgressRing IsIndeterminate IsActive />`}
            example={
              <WinProgressRing
                IsActive={active}
                IsIndeterminate={indeterminate}
                Value={value}
                Width={64}
                Height={64}
              />
            }
            options={
              <div className="vertical-stack" style={{ gap: 12 }}>
                <WinToggleSwitch Header="IsActive" IsOn={active} onIsOnChange={setActive} />
                <WinToggleSwitch Header="IsIndeterminate" IsOn={indeterminate} onIsOnChange={setIndeterminate} />
                <label className="simple-range">
                  <WinTextBlock Text="Value" />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={value}
                    disabled={indeterminate}
                    onChange={(e) => setValue(Number(e.target.value))}
                  />
                </label>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
