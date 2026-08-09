import { useState } from 'react'
import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinRichEditBox from '../../components/WinRichEditBox'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const colors = [
  { value: 'Red', label: 'Red' },
  { value: 'Orange', label: 'Orange' },
  { value: 'Yellow', label: 'Yellow' },
  { value: 'Green', label: 'Green' },
  { value: 'Blue', label: 'Blue' },
  { value: 'Indigo', label: 'Indigo' },
  { value: 'Violet', label: 'Violet' },
  { value: 'Gray', label: 'Gray' }
]

export default function RichEditBoxPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('richeditbox')
  const [simpleText, setSimpleText] = useState('')
  const [findText, setFindText] = useState('')
  const [mathText, setMathText] = useState('')
  const [mathmlText, setMathmlText] = useState('')
  const [mathmlOutput, setMathmlOutput] = useState(`<!-- ${t('sample.richeditbox.no-mathml')} -->`)
  const [shareMessage, setShareMessage] = useState('')

  const updateMathmlOutput = () => {
    const text = mathmlText.trim()
    setMathmlOutput(text ? `<!-- ${t('sample.richeditbox.web-preview')} -->\n${text}` : `<!-- ${t('sample.richeditbox.no-mathml')} -->`)
  }

  const setSampleFormula = () => {
    setMathmlText('x ∈ P(A) ↔ x ⊆ A')
    setMathmlOutput(`<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">\n  <mi>x</mi>\n  <mo>∈</mo>\n  <mi>P</mi>\n  <mfenced><mi>A</mi></mfenced>\n  <mo>↔</mo>\n  <mi>x</mi>\n  <mo>⊆</mo>\n  <mi>A</mi>\n</math>`)
  }

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.richeditbox')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.the-richeditbox-control-lets-a-user-enter-format')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-simple-text-editor')}
            react={`<WinRichEditBox Text={simpleText} PlaceholderText="${t('text.enter-rich-text')}" />`}
            example={
              <WinRichEditBox
                Text={simpleText}
                PlaceholderText={t('text.enter-rich-text')}
                Height={120}
                onTextChange={setSimpleText}
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.richeditbox.custom-command-flyout')}
            react={`<WinRichEditBox\n  PrimaryCommands={[\n    { Label: '${t('sample.richeditbox.share-command')}', Icon: 'Share', Click: onShare }\n  ]}\n  Height={200} />`}
            example={
              <WinRichEditBox
                Height={200}
                PrimaryCommands={[
                  {
                    Label: t('sample.richeditbox.share-command'),
                    Icon: '\uE72D',
                    'ToolTipService.ToolTip': t('sample.richeditbox.share-command'),
                    Click: () => setShareMessage(t('sample.richeditbox.share-clicked'))
                  }
                ]}
              />
            }
          />
          {shareMessage ? <WinTextBlock Text={shareMessage} /> : null}
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.richeditbox.custom-formatting-editor')}
            react={`<div class="official-custom-editor">\n  <div class="official-toolbar">...</div>\n  <WinRichEditBox Height={200} />\n</div>`}
            example={
              <div className="rich-edit-editor">
                <div className="rich-edit-find-row">
                  <WinTextBlock Text={t('sample.richeditbox.find-label')} />
                  <WinRichEditBox
                    Text={findText}
                    PlaceholderText={t('sample.richeditbox.search-placeholder')}
                    ShowFormattingCommands={false}
                    Height={40}
                    onTextChange={setFindText}
                  />
                </div>
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.richeditbox.math-mode')}
            react={`<WinRichEditBox\n  Text={mathText}\n  PlaceholderText="${t('sample.richeditbox.math-placeholder')}"\n  ShowFormattingCommands={false}\n  Height={80} />`}
            example={
              <div className="rich-edit-stack">
                <WinTextBlock className="rich-note" Text={t('sample.richeditbox.math-note')} TextWrapping="WrapWholeWords" />
                <WinRichEditBox
                  Text={mathText}
                  PlaceholderText={t('sample.richeditbox.math-placeholder')}
                  ShowFormattingCommands={false}
                  Height={80}
                  onTextChange={setMathText}
                />
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.richeditbox.mathml')}
            react={`<WinRichEditBox Text={mathmlText} ShowFormattingCommands={false} Height={80} onTextChange={updateMathmlOutput} />`}
            example={
              <div className="rich-edit-stack">
                <WinTextBlock className="rich-note" Text={t('sample.richeditbox.mathml-set-note')} TextWrapping="WrapWholeWords" />
                <WinRichEditBox
                  Text={mathmlText}
                  ShowFormattingCommands={false}
                  Height={80}
                  onTextChange={(text) => {
                    setMathmlText(text)
                    updateMathmlOutput()
                  }}
                />
                <WinTextBlock className="rich-mathml-title" Text={t('sample.richeditbox.mathml-code')} />
                <WinScrollViewer className="rich-mathml-output" VerticalScrollBarVisibility="Auto">
                  <pre className="rich-mathml-pre">{mathmlOutput}</pre>
                </WinScrollViewer>
              </div>
            }
            options={
              <WinButton onClick={setSampleFormula}>
                <WinTextBlock Text={t('sample.richeditbox.set-sample-formula')} />
              </WinButton>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
