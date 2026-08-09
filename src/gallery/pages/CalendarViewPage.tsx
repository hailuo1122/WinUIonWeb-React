import { useMemo, useState } from 'react'
import WinCalendarView from '../../components/WinCalendarView'
import WinCheckBox from '../../components/WinCheckBox'
import WinComboBox from '../../components/WinComboBox'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const selectionModes = ['None', 'Single', 'Multiple'] as const

export default function CalendarViewPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('calendarview')
  const [isGroupLabelVisible, setIsGroupLabelVisible] = useState(true)
  const [isOutOfScopeEnabled, setIsOutOfScopeEnabled] = useState(true)
  const [selectionModeIndex, setSelectionModeIndex] = useState(1)
  const [calendarIdentifierIndex, setCalendarIdentifierIndex] = useState(0)
  const [languageIndex, setLanguageIndex] = useState(0)
  const [selectedDates, setSelectedDates] = useState<Date[]>([])

  const calendarIdentifiers = useMemo(
    () => [
      { label: t('text.gregoriancalendar'), value: 'GregorianCalendar' },
      { label: t('text.hebrewcalendar'), value: 'HebrewCalendar' },
      { label: t('text.hijricalendar'), value: 'HijriCalendar' },
      { label: t('text.japanesecalendar'), value: 'JapaneseCalendar' },
      { label: t('text.juliancalendar'), value: 'JulianCalendar' },
      { label: t('text.koreancalendar'), value: 'KoreanCalendar' },
      { label: t('text.persiancalendar'), value: 'PersianCalendar' },
      { label: t('text.taiwancalendar'), value: 'TaiwanCalendar' },
      { label: t('text.thaicalendar'), value: 'ThaiCalendar' },
      { label: t('text.umalquracalendar'), value: 'UmAlQuraCalendar' }
    ],
    [t]
  )

  const languages = useMemo(
    () => [
      { label: 'English', value: 'en' },
      { label: 'Arabic', value: 'ar' },
      { label: 'Chinese (Simplified)', value: 'zh' },
      { label: 'French', value: 'fr' },
      { label: 'German', value: 'de' },
      { label: 'Japanese', value: 'ja' },
      { label: 'Korean', value: 'ko' },
      { label: 'Spanish', value: 'es' }
    ],
    []
  )

  const selectionMode = selectionModes[selectionModeIndex] ?? 'Single'
  const calendarIdentifier = calendarIdentifiers[calendarIdentifierIndex]?.value ?? 'GregorianCalendar'
  const language = languages[languageIndex]?.value ?? 'en'

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.calendarview')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.the-calendarview-gives-a-standardized-way-to-let')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            className="basic-input-example-theme"
            theme={pageTheme}
            headerText={t('text.a-basic-calendar-view')}
            react={`<WinCalendarView\n  SelectionMode="${selectionMode}"\n  IsGroupLabelVisible={${isGroupLabelVisible}}\n  IsOutOfScopeEnabled={${isOutOfScopeEnabled}}\n  CalendarIdentifier="${calendarIdentifier}"\n  Language="${language}"\n/>`}
            example={
              <WinCalendarView
                SelectedDates={selectedDates}
                onSelectedDatesChange={setSelectedDates}
                SelectionMode={selectionMode}
                IsGroupLabelVisible={isGroupLabelVisible}
                IsOutOfScopeEnabled={isOutOfScopeEnabled}
                CalendarIdentifier={calendarIdentifier}
                Language={language}
              />
            }
            options={
              <div className="options-panel">
                <WinCheckBox
                  IsChecked={isGroupLabelVisible}
                  onIsCheckedChange={(v) => setIsGroupLabelVisible(v === true)}
                >
                  <WinTextBlock Text="IsGroupLabelVisible" />
                </WinCheckBox>
                <WinCheckBox
                  IsChecked={isOutOfScopeEnabled}
                  onIsCheckedChange={(v) => setIsOutOfScopeEnabled(v === true)}
                >
                  <WinTextBlock Text="IsOutOfScopeEnabled" />
                </WinCheckBox>
                <div className="option-group" style={{ width: 220 }}>
                  <WinComboBox
                    Header="SelectionMode"
                    ItemsSource={[...selectionModes]}
                    SelectedIndex={selectionModeIndex}
                    onSelectedIndexChange={setSelectionModeIndex}
                  />
                </div>
                <div className="option-group" style={{ width: 220 }}>
                  <WinComboBox
                    Header="CalendarIdentifier"
                    ItemsSource={calendarIdentifiers}
                    DisplayMemberPath="label"
                    SelectedIndex={calendarIdentifierIndex}
                    onSelectedIndexChange={setCalendarIdentifierIndex}
                  />
                </div>
                <div className="option-group" style={{ width: 220 }}>
                  <WinComboBox
                    Header="Language"
                    ItemsSource={languages}
                    DisplayMemberPath="label"
                    SelectedIndex={languageIndex}
                    onSelectedIndexChange={setLanguageIndex}
                  />
                </div>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
