import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinTextBox from '../../components/WinTextBox'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function TextBoxPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('textbox')
  const [text, setText] = useState('')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.textbox')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.use-a-textbox-to-let-a-user-enter-simple-text-in')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-simple-textbox')}
            react={`<WinTextBox Header="Name" PlaceholderText="Enter your name" Text={text} onTextChange={setText} />`}
            example={
              <WinTextBox
                Header={t('sample.textbox.enter-your-name')}
                PlaceholderText={t('sample.textbox.name-placeholder')}
                Text={text}
                onTextChange={setText}
                Width={280}
              />
            }
            options={<WinTextBlock Text={text ? `${t('text.textbox')}: ${text}` : ''} />}
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
