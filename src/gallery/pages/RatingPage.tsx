import { useState } from 'react'
import WinCheckBox from '../../components/WinCheckBox'
import WinControlExample from '../../components/WinControlExample'
import WinRating from '../../components/WinRating'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSlider from '../../components/WinSlider'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function RatingPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('rating')
  const [value, setValue] = useState(-1)
  const [clearEnabled, setClearEnabled] = useState(false)
  const [readOnly, setReadOnly] = useState(false)
  const [placeholder, setPlaceholder] = useState(2.5)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.ratingcontrol')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.the-ratingcontrol-allows-users-to-view-and-set-r')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-simple-ratingcontrol')}
            react={`<WinRating Value={value} onValueChange={setValue} />`}
            example={
              <WinRating
                Value={value}
                Caption={value > 0 ? `${value}` : ''}
                IsClearEnabled={clearEnabled}
                IsReadOnly={readOnly}
                onValueChange={setValue}
              />
            }
            options={
              <div className="vertical-stack" style={{ gap: 8 }}>
                <WinTextBlock FontWeight="Bold" Text={String(value)} />
                <WinCheckBox IsChecked={clearEnabled} onIsCheckedChange={(v) => setClearEnabled(v === true)}>
                  <WinTextBlock Text="IsClearEnabled" />
                </WinCheckBox>
                <WinCheckBox IsChecked={readOnly} onIsCheckedChange={(v) => setReadOnly(v === true)}>
                  <WinTextBlock Text="IsReadOnly" />
                </WinCheckBox>
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.rating.placeholder')}
            react={`<WinRating PlaceholderValue={2.5} />`}
            example={<WinRating PlaceholderValue={placeholder} />}
            options={
              <WinSlider
                Header={t('sample.placeholder-value')}
                Value={placeholder}
                Minimum={0}
                Maximum={5}
                StepFrequency={0.5}
                Width={240}
                onValueChange={setPlaceholder}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
