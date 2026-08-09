import { useMemo, useState } from 'react'
import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSplitButton from '../../components/WinSplitButton'
import WinTextBlock from '../../components/WinTextBlock'
import WinTextBox from '../../components/WinTextBox'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function SplitButtonPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('splitbutton')
  const [currentColor, setCurrentColor] = useState('Green')
  const [appliedColor, setAppliedColor] = useState('Green')
  const [richText, setRichText] = useState(
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
  )

  const colorOptions = useMemo(
    () => [
      { text: t('text.red'), value: 'Red' },
      { text: t('sample.orange'), value: 'Orange' },
      { text: t('text.yellow'), value: 'Yellow' },
      { text: t('text.green'), value: 'Green' },
      { text: t('text.blue'), value: 'Blue' },
      { text: t('sample.indigo'), value: 'Indigo' },
      { text: t('sample.violet'), value: 'Violet' }
    ],
    [t]
  )

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.splitbutton')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.the-splitbutton-is-a-dropdown-button-but-with-an')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.splitbutton.color-picker')}
            react={`<WinSplitButton onClick={applyColor} flyout={swatches} />`}
            example={
              <WinSplitButton
                Theme={pageTheme}
                onClick={() => setAppliedColor(currentColor)}
                flyout={(close) => (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 32px)', gap: 6, padding: 4 }}>
                    {colorOptions.map((color) => (
                      <WinButton
                        key={color.value}
                        Padding="0"
                        MinWidth={0}
                        MinHeight={0}
                        onClick={() => {
                          setCurrentColor(color.value)
                          close()
                        }}
                      >
                        <span
                          style={{
                            display: 'block',
                            width: 28,
                            height: 28,
                            borderRadius: 4,
                            background: color.value
                          }}
                        />
                      </WinButton>
                    ))}
                  </div>
                )}
              >
                <span
                  style={{
                    display: 'block',
                    width: 20,
                    height: 20,
                    borderRadius: 4,
                    background: currentColor
                  }}
                />
              </WinSplitButton>
            }
            options={
              <WinTextBox
                Text={richText}
                AcceptsReturn
                PlaceholderText={t('sample.type-something-here')}
                Foreground={appliedColor}
                onTextChange={setRichText}
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.splitbutton.text')}
            react={`<WinSplitButton Options={['Red','Green','Blue']} />`}
            example={
              <WinSplitButton
                Theme={pageTheme}
                Content={t('sample.choose-color')}
                Options={colorOptions.map((c) => ({ Text: c.text, Value: c.value }))}
                onSelect={(item) => setCurrentColor(String(item.Value ?? item.Text))}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
