import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinRadioButtons from '../../components/WinRadioButtons'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function RadioButtonPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('radiobutton')
  const [optionIndex, setOptionIndex] = useState(0)
  const [bgIndex, setBgIndex] = useState(0)
  const [borderIndex, setBorderIndex] = useState(1)
  const colors = ['Red', 'Green', 'Blue']
  const colorValues = ['#e81123', '#107c10', '#0078d4']

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.radiobuttons')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.radiobutton-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.radiobutton.group')}
            react={`<WinRadioButtons ItemsSource={['Option 1','Option 2']} />`}
            example={
              <WinRadioButtons
                Header={t('sample.options-colon') || 'Options:'}
                SelectedIndex={optionIndex}
                ItemsSource={[t('text.option-1'), t('text.option-2'), t('text.option-3')]}
                onSelectedIndexChange={setOptionIndex}
              />
            }
            options={<WinTextBlock Text={[t('text.option-1'), t('text.option-2'), t('text.option-3')][optionIndex]} />}
          />

          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.radiobutton.strings')}
            react={`<WinRadioButtons MaxColumns={3} ItemsSource={colors} />`}
            example={
              <div className="vertical-stack" style={{ gap: 16, width: '100%' }}>
                <WinRadioButtons
                  Header={t('sample.background') || 'Background'}
                  MaxColumns={3}
                  SelectedIndex={bgIndex}
                  ItemsSource={colors}
                  onSelectedIndexChange={setBgIndex}
                />
                <WinRadioButtons
                  Header={t('sample.border') || 'Border'}
                  MaxColumns={3}
                  SelectedIndex={borderIndex}
                  ItemsSource={colors}
                  onSelectedIndexChange={setBorderIndex}
                />
                <div
                  className="radio-output-swatch"
                  style={{
                    backgroundColor: colorValues[bgIndex],
                    borderColor: colorValues[borderIndex]
                  }}
                />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
