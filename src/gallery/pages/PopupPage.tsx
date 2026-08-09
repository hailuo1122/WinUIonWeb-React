import { useState } from 'react'
import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinNumberBox from '../../components/WinNumberBox'
import WinPopup from '../../components/WinPopup'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinToggleSwitch from '../../components/WinToggleSwitch'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function PopupPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('popup')
  const [open, setOpen] = useState(false)
  const [lightDismiss, setLightDismiss] = useState(true)
  const [horizontalOffset, setHorizontalOffset] = useState(200)
  const [verticalOffset, setVerticalOffset] = useState(30)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.popup')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.displays-content-on-top-of-existing-content-with')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.popup-with-offset-positioning')}
            react={`<WinPopup IsOpen={open} HorizontalOffset={200} VerticalOffset={30} />`}
            example={
              <WinPopup
                IsOpen={open}
                HorizontalOffset={horizontalOffset}
                VerticalOffset={verticalOffset}
                IsLightDismissEnabled={lightDismiss}
                onIsOpenChange={setOpen}
                trigger={
                  <span data-popup-trigger="">
                    <WinButton Content={t('text.show-popup-using-offset')} onClick={() => setOpen(true)} />
                  </span>
                }
              >
                <div
                  style={{
                    padding: 16,
                    minWidth: 220,
                    border: '1px solid var(--card-stroke)',
                    borderRadius: 8,
                    background: 'var(--card-bg)',
                    display: 'grid',
                    gap: 12
                  }}
                >
                  <WinTextBlock FontSize={16} Text={t('sample.popup.simple')} />
                  <WinButton Content={t('sample.popup.close')} onClick={() => setOpen(false)} />
                </div>
              </WinPopup>
            }
            options={
              <div className="vertical-stack" style={{ gap: 12 }}>
                <WinToggleSwitch
                  Header={t('sample.popup.light-dismiss')}
                  IsOn={lightDismiss}
                  IsEnabled={!open}
                  onIsOnChange={setLightDismiss}
                />
                <WinNumberBox
                  Header={t('sample.popup.horizontal-offset')}
                  Value={horizontalOffset}
                  Minimum={-100}
                  Maximum={500}
                  onValueChange={setHorizontalOffset}
                />
                <WinNumberBox
                  Header={t('sample.popup.vertical-offset')}
                  Value={verticalOffset}
                  Minimum={-100}
                  Maximum={100}
                  onValueChange={setVerticalOffset}
                />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
