import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinPasswordBox from '../../components/WinPasswordBox'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function PasswordBoxPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('passwordbox')
  const [password, setPassword] = useState('')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.passwordbox')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.a-simple-passwordbox')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-simple-passwordbox')}
            react={`<WinPasswordBox Password={pwd} onPasswordChange={setPwd} />`}
            example={
              <WinPasswordBox
                Header="Password"
                PlaceholderText="Enter password"
                Password={password}
                Width={280}
                onPasswordChange={setPassword}
              />
            }
            options={<WinTextBlock Text={password ? `Length: ${password.length}` : ''} />}
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
