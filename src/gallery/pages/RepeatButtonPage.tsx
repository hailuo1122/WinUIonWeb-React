import { useState } from 'react'
import WinCheckBox from '../../components/WinCheckBox'
import WinControlExample from '../../components/WinControlExample'
import WinRepeatButton from '../../components/WinRepeatButton'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function RepeatButtonPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('repeatbutton')
  const [disabled, setDisabled] = useState(false)
  const [clicks, setClicks] = useState(0)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.repeatbutton')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.a-button-that-raises-its-click-event-repeatedly-ecf7f2')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.repeat.simple')}
            react={`<WinRepeatButton Content="Click and hold" onClick={...} />`}
            example={
              <div className="horizontal-stack">
                <WinRepeatButton
                  Content="Click and hold"
                  IsEnabled={!disabled}
                  onClick={() => setClicks((v) => v + 1)}
                />
                <WinTextBlock Margin="8,0,0,0" Text={t('sample.number-of-clicks', { count: clicks })} />
              </div>
            }
            options={
              <WinCheckBox IsChecked={disabled} onIsCheckedChange={(v) => setDisabled(v === true)}>
                <WinTextBlock Text={t('sample.disable-repeatbutton')} />
              </WinCheckBox>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
