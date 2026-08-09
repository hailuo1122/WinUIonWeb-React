import WinControlExample from '../../components/WinControlExample'
import WinPersonPicture from '../../components/WinPersonPicture'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function PersonPicturePage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('personpicture')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.personpicture')} />
          <WinTextBlock className="page-description" Text={t('text.displays-a-persons-picture')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.personpicture')}
            react={`<WinPersonPicture DisplayName="Jane Doe" BadgeNumber={3} />`}
            example={
              <div className="horizontal-stack">
                <WinPersonPicture DisplayName="Jane Doe" Width={72} Height={72} />
                <WinPersonPicture DisplayName="Alex Rivera" BadgeNumber={3} Width={72} Height={72} />
                <WinPersonPicture IsGroup DisplayName="Design Team" Width={72} Height={72} />
                <WinPersonPicture
                  DisplayName="Profile"
                  ProfilePicture="https://learn.microsoft.com/windows/uwp/contacts-and-calendar/images/shoulder-tap-static-payload.png"
                  Width={72}
                  Height={72}
                />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
