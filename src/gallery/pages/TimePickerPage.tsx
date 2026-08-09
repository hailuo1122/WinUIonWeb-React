import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinTimePicker from '../../components/WinTimePicker'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function TimePickerPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('timepicker')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.timepicker')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.use-a-timepicker-to-let-users-set-a-time-in-your')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-simple-timepicker')}
            react={`<WinTimePicker />`}
            example={<WinTimePicker />}
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.timepicker.header-minute-increment')}
            react={`<WinTimePicker MinuteIncrement={15} />`}
            example={<WinTimePicker Header={t('sample.timepicker.arrival-time')} MinuteIncrement={15} />}
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.timepicker.24-hour-clock')}
            react={`<WinTimePicker ClockIdentifier="24HourClock" />`}
            example={
              <WinTimePicker
                ClockIdentifier="24HourClock"
                Header={t('sample.timepicker.24-hour-clock-header')}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
