import { useMemo, useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinMenuBar from '../../components/WinMenuBar'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function MenuBarPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('menubar')
  const [output, setOutput] = useState('You clicked:')

  const items = useMemo(
    () => [
      {
        Title: t('text.file'),
        Items: [{ Text: 'New' }, { Text: 'Open...' }, { Text: 'Save' }, { Text: 'Exit' }]
      },
      {
        Title: t('text.edit'),
        Items: [{ Text: 'Undo' }, { Text: 'Cut' }, { Text: 'Copy' }, { Text: 'Paste' }]
      },
      {
        Title: t('text.help'),
        Items: [{ Text: 'About' }]
      }
    ],
    [t]
  )

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.menubar')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.the-menubar-simplifies-the-creation-of-basic-men')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-simple-menubar')}
            react={`<WinMenuBar Items={items} onItemClick={...} />`}
            example={
              <WinMenuBar
                Items={items}
                Theme={pageTheme}
                onItemClick={(item) => setOutput(`You clicked: ${item.Text ?? ''}`)}
              />
            }
            options={<WinTextBlock Text={output} TextWrapping="WrapWholeWords" />}
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
