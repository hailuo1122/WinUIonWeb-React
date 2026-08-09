import { useState } from 'react'
import WinComboBox from '../../components/WinComboBox'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const fruits = ['Pear', 'Apricot', 'Orange', 'Grape', 'Banana', 'Cherry']

export default function ComboBoxPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('combobox')
  const [index, setIndex] = useState(2)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.combobox')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.use-a-combobox-also-known-as-a-drop-down-list-to')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-combobox-with-inline-items')}
            react={`<WinComboBox ItemsSource={fruits} SelectedIndex={index} />`}
            example={
              <WinComboBox
                Header="Fruits"
                PlaceholderText="Pick a fruit"
                ItemsSource={fruits}
                SelectedIndex={index}
                Width={240}
                onSelectedIndexChange={setIndex}
              />
            }
            options={<WinTextBlock Text={index >= 0 ? fruits[index] : ''} />}
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
