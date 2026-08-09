import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinListBox from '../../components/WinListBox'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const colors = ['Blue', 'Green', 'Red', 'Yellow']

export default function ListBoxPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('listbox')
  const [idx, setIdx] = useState(0)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.listbox')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.a-control-that-presents-an-inline-list-of-items')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-simple-listbox')}
            react={`<WinListBox ItemsSource={['Blue','Green','Red','Yellow']} />`}
            example={<WinListBox ItemsSource={colors} SelectedIndex={idx} Width={200} onSelectedIndexChange={setIdx} />}
            options={<WinTextBlock Text={`Selected color: ${colors[idx] || 'None'}`} />}
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
