import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinToggleButton from '../../components/WinToggleButton'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function ToggleButtonPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('togglebutton')
  const [checked, setChecked] = useState<boolean | null>(false)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.togglebutton')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.a-togglebutton-looks-like-a-button-but-works-lik')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.togglebutton.simple')}
            react={`<WinToggleButton IsChecked={checked} onIsCheckedChange={setChecked} />`}
            example={
              <WinToggleButton
                Content={checked ? t('text.on') : t('text.off')}
                IsChecked={checked}
                onIsCheckedChange={setChecked}
              />
            }
            options={<WinTextBlock Text={checked ? t('text.on') : t('text.off')} />}
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
