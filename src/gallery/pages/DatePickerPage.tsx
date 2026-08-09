import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinDatePicker from '../../components/WinDatePicker'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function DatePickerPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('datepicker')
  const [date, setDate] = useState(new Date())
  const now = new Date()

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.datepicker')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.use-a-datepicker-to-let-users-set-a-date-in-your')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-simple-datepicker-with-a-header')}
            react={`<WinDatePicker Header="Pick a date" />`}
            example={<WinDatePicker Header={t('text.pick-a-date')} Date={date} onDateChange={setDate} />}
            options={<WinTextBlock Text={date.toLocaleDateString()} />}
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.datepicker.day-formatted-year-hidden')}
            react={`<WinDatePicker YearVisible={false} />`}
            example={
              <WinDatePicker
                Date={new Date(now.getFullYear(), now.getMonth() + 2, now.getDate())}
                YearVisible={false}
                MinYear={now}
                MaxYear={new Date(now.getFullYear() + 5, now.getMonth(), now.getDate())}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
