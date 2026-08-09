import WinCalendarDatePicker from '../../components/WinCalendarDatePicker'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function CalendarDatePickerPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('calendardatepicker')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.calendardatepicker')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.the-calendardatepicker-is-a-drop-down-control-th')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.calendardatepicker-with-a-header-and-placeholder')}
            react={`<WinCalendarDatePicker Header="Calendar" PlaceholderText="Pick a date" />`}
            example={
              <WinCalendarDatePicker Header={t('text.calendar')} PlaceholderText={t('text.pick-a-date')} />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
