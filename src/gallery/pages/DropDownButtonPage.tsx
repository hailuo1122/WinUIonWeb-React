import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinDropDownButton from '../../components/WinDropDownButton'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function DropDownButtonPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('dropdownbutton')
  const [output, setOutput] = useState('')

  const items = [
    { Text: t('sample.email') || 'Email message', Icon: '\uE715' },
    { Text: t('sample.calendar') || 'Calendar event', Icon: '\uE787' },
    { Kind: 'MenuFlyoutSeparator' as const },
    { Text: t('sample.share') || 'Share', Icon: '\uE72D' }
  ]

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.dropdownbutton')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.a-simple-dropdownbutton-with-text-content')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-simple-dropdownbutton-with-text-content')}
            react={`<WinDropDownButton Content="Email" Flyout={[...]} />`}
            example={
              <WinDropDownButton
                Content="Email"
                Flyout={items}
                onSelect={({ item }) => setOutput(String(item.Text ?? ''))}
              />
            }
            options={<WinTextBlock Text={output} />}
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
