import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinDatePicker from '../../components/WinDatePicker'
import WinPasswordBox from '../../components/WinPasswordBox'
import WinRadioButtons from '../../components/WinRadioButtons'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinTextBox from '../../components/WinTextBox'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const supportedControls = [
  'ListView',
  'TextBox',
  'PasswordBox',
  'AutoSuggestBox',
  'ComboBox',
  'DatePicker',
  'TimePicker',
  'TreeView',
  'NavigationView',
  'MenuBar'
]

export default function CompactSizingPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('compactsizing')
  const [sizingIndex, setSizingIndex] = useState(0)
  const isCompact = sizingIndex === 1
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [password, setPassword] = useState('')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.compactsizing')} />
          <WinTextBlock className="page-description" Text={t('text.compactsizing-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <div className="compactsizing-supported">
            <WinTextBlock className="compactsizing-title" Text={t('sample.compactsizing.supported')} />
            <ul className="compactsizing-list">
              {supportedControls.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.compactsizing.controls')}
            react={`<div className={isCompact ? 'compact-mode' : ''}>\n  <WinTextBox Header="First Name:" />\n  <WinPasswordBox Header="Password:" />\n  <WinDatePicker Header="Pick a date" />\n</div>`}
            example={
              <div className={`sizing-demo ${isCompact ? 'compact-mode' : ''}`}>
                <WinTextBlock className="sizing-demo-header" Text={isCompact ? 'Compact Size' : 'Standard Size'} />
                <div className="sizing-demo-form">
                  <WinTextBox Text={firstName} Header="First Name:" PlaceholderText="Enter first name" onTextChange={setFirstName} />
                  <WinTextBox Text={lastName} Header="Last Name:" PlaceholderText="Enter last name" onTextChange={setLastName} />
                  <WinPasswordBox Password={password} Header="Password:" PlaceholderText="Enter password" onPasswordChange={setPassword} />
                  <WinDatePicker Header="Pick a date" />
                </div>
              </div>
            }
            options={
              <WinRadioButtons
                Header={t('sample.compactsizing.fluent-sizing')}
                ItemsSource={['Standard', 'Compact']}
                SelectedIndex={sizingIndex}
                onSelectedIndexChange={setSizingIndex}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
