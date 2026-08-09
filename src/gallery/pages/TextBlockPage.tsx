import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinToggleSwitch from '../../components/WinToggleSwitch'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function TextBlockPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('textblock')
  const [selectionEnabled, setSelectionEnabled] = useState(false)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.textblock')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.the-textblock-control-provides-flexible-text-dis')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-simple-textblock')}
            react={`<WinTextBlock Text="I am a TextBlock." />`}
            example={<WinTextBlock Text={t('text.i-am-a-textblock')} />}
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.textblock.style-applied')}
            react={`<WinTextBlock className="CustomTextBlockStyle" />`}
            example={<WinTextBlock className="CustomTextBlockStyle" Text={t('sample.textblock.styled-text')} />}
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.textblock.properties')}
            react={`<WinTextBlock FontFamily="Arial" FontSize={24} FontStyle="Italic" />`}
            example={
              <WinTextBlock
                CharacterSpacing={200}
                FontFamily="Arial"
                FontSize={24}
                FontStyle="Italic"
                Foreground="CornflowerBlue"
                Text={t('sample.common.excited-text')}
                TextWrapping="WrapWholeWords"
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.textblock.inline-elements')}
            react={`<WinTextBlock>...</WinTextBlock>`}
            example={
              <WinTextBlock>
                <span style={{ fontFamily: 'Times New Roman', color: 'DarkGray' }}>
                  {t('sample.textblock.inline-first')}
                </span>
                <br />
                <span>
                  {t('sample.textblock.inline-prefix')} <strong>{t('sample.textblock.inline-bold')}</strong>,{' '}
                  <em>{t('sample.textblock.inline-italic')}</em>, {t('sample.textblock.inline-or')}{' '}
                  <u>{t('sample.textblock.inline-underlined')}</u>.
                </span>
              </WinTextBlock>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.textblock.selectable')}
            react={`<WinTextBlock IsTextSelectionEnabled SelectionHighlightColor="DarkOrange" />`}
            example={
              <WinTextBlock
                IsTextSelectionEnabled={selectionEnabled}
                SelectionHighlightColor="DarkOrange"
                Text={t('sample.textblock.selectable-text')}
              />
            }
            options={
              <WinToggleSwitch
                IsOn={selectionEnabled}
                OnContent={t('sample.textblock.selection-toggle')}
                OffContent={t('sample.textblock.selection-toggle')}
                onIsOnChange={setSelectionEnabled}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
