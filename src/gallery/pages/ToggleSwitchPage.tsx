import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinToggleSwitch from '../../components/WinToggleSwitch'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function ToggleSwitchPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('toggleswitch')
  const [isOn, setIsOn] = useState(true)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.toggleswitch')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.use-toggleswitch-controls-to-present-users-with')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-simple-toggleswitch')}
            react={`<WinToggleSwitch Header="Toggle work" IsOn={isOn} onIsOnChange={setIsOn} />`}
            example={
              <WinToggleSwitch
                Header="Toggle work"
                IsOn={isOn}
                onIsOnChange={setIsOn}
              />
            }
            options={
              <WinTextBlock Text={isOn ? t('text.on') : t('text.off')} />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
