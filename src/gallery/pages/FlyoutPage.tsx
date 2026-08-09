import { useState } from 'react'
import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinFlyout from '../../components/WinFlyout'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function FlyoutPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('flyout')
  const [open, setOpen] = useState(false)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.flyout')} />
          <WinTextBlock className="page-description" Text={t('text.a-lightweight-popup-container')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.flyout')}
            react={`<WinFlyout IsOpen={open} trigger={<WinButton />} />`}
            example={
              <WinFlyout
                IsOpen={open}
                Theme={pageTheme}
                onIsOpenChange={setOpen}
                trigger={<WinButton Content="Empty cart" onClick={() => setOpen((v) => !v)} />}
              >
                <div style={{ padding: 12, minWidth: 220 }}>
                  <WinTextBlock Text="Are you sure you want to empty your shopping cart?" TextWrapping="Wrap" />
                  <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                    <WinButton Content="Yes" Style="AccentButtonStyle" onClick={() => setOpen(false)} />
                    <WinButton Content="No" onClick={() => setOpen(false)} />
                  </div>
                </div>
              </WinFlyout>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
