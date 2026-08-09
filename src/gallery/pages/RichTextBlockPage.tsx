import { useState } from 'react'
import WinComboBox from '../../components/WinComboBox'
import WinControlExample from '../../components/WinControlExample'
import WinRichTextBlock from '../../components/WinRichTextBlock'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const highlightOptions = [
  { label: 'Yellow', value: 'yellow' },
  { label: 'Red', value: 'red' },
  { label: 'Blue', value: 'blue' }
]

export default function RichTextBlockPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('richtextblock')
  const [highlightColor, setHighlightColor] = useState(0)
  const highlight = highlightOptions[highlightColor]?.value ?? 'yellow'

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.richtextblock')} />
          <WinTextBlock
            className="page-description"
            Text={t('sample.richtextblock.description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.richtextblock.simple')}
            react={`<WinRichTextBlock>\n  <p>${t('sample.richtextblock.simple-text')}</p>\n</WinRichTextBlock>`}
            example={
              <WinRichTextBlock>
                <p>{t('sample.richtextblock.simple-text')}</p>
              </WinRichTextBlock>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.richtextblock.selection-highlight')}
            react={`<WinRichTextBlock class="green-selection" IsTextSelectionEnabled>\n  <p>...</p>\n</WinRichTextBlock>`}
            example={
              <WinRichTextBlock className="rich-selection" IsTextSelectionEnabled>
                <p>
                  {t('sample.richtextblock.rich-container-supports')}{' '}
                  <span style={{ fontStyle: 'italic', fontWeight: 'bold' }}>
                    {t('sample.richtextblock.formatted-text')}
                  </span>
                  ,{' '}
                  <a
                    href="https://learn.microsoft.com/windows/windows-app-sdk/api/winrt/microsoft.ui.xaml.Documents.Hyperlink"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hyperlink"
                  >
                    {t('sample.richtextblock.hyperlinks')}
                  </a>
                  , {t('sample.richtextblock.inline-images-and-rich-content')}
                </p>
                <p>{t('sample.richtextblock.overflow-support')}</p>
              </WinRichTextBlock>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.richtextblock.overflow')}
            react={`<div class="overflow-container">\n  <div class="overflow-column">\n    <WinRichTextBlock class="overflow-text">...</WinRichTextBlock>\n  </div>\n</div>`}
            example={
              <div className="rich-overflow-container">
                <div className="rich-overflow-column">
                  <WinRichTextBlock className="rich-overflow-text">
                    <p>{t('sample.richtextblock.overflow-paragraph')}</p>
                    <p>{t('sample.richtextblock.overflow-long')}</p>
                  </WinRichTextBlock>
                </div>
                <div className="rich-overflow-column">
                  <WinRichTextBlock className="rich-overflow-text" />
                </div>
                <div className="rich-overflow-column">
                  <WinRichTextBlock className="rich-overflow-text" />
                </div>
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.richtextblock.custom-highlighting')}
            react={`<WinRichTextBlock>\n  <p>${t('sample.richtextblock.highlight-prefix')} <span class="highlight-${highlight}">${t('sample.richtextblock.highlight-word')}</span> ${t('sample.richtextblock.highlight-suffix')}</p>\n</WinRichTextBlock>`}
            example={
              <WinRichTextBlock>
                <p>
                  {t('sample.richtextblock.highlight-prefix')}{' '}
                  <span className={`rich-highlight highlight-${highlight}`}>
                    {t('sample.richtextblock.highlight-word')}
                  </span>{' '}
                  {t('sample.richtextblock.highlight-suffix')}
                </p>
              </WinRichTextBlock>
            }
            options={
              <WinComboBox
                Width="100%"
                ItemsSource={highlightOptions}
                SelectedIndex={highlightColor}
                Header={t('sample.richtextblock.highlighting-color')}
                onSelectedIndexChange={setHighlightColor}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
