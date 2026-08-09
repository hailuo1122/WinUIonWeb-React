import WinControlExample from '../../components/WinControlExample'
import WinFlipView from '../../components/WinFlipView'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const media = 'https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets/SampleMedia'
const images = [
  { src: `${media}/cliff.jpg`, alt: 'Cliff' },
  { src: `${media}/LandscapeImage1.jpg`, alt: 'Landscape 1' },
  { src: `${media}/LandscapeImage2.jpg`, alt: 'Landscape 2' },
  { src: `${media}/LandscapeImage3.jpg`, alt: 'Landscape 3' }
]
const controlImagesRoot =
  'https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets/ControlImages'
const controls = [
  { Title: 'Button', ImagePath: `${controlImagesRoot}/Button.png` },
  { Title: 'CheckBox', ImagePath: `${controlImagesRoot}/Checkbox.png` },
  { Title: 'ComboBox', ImagePath: `${controlImagesRoot}/ComboBox.png` }
]

export default function FlipViewPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('flipview')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.flipview')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.the-flipview-lets-you-flip-through-a-collection')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.flipview.simple')}
            react={`<WinFlipView ItemsSource={images} renderItem={...} />`}
            example={
              <WinFlipView
                ItemsSource={images}
                Height={270}
                style={{ maxWidth: 400 }}
                renderItem={(item) => (
                  <img src={item.src} alt={item.alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                )}
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.flipview.bound-data-template')}
            react={`<WinFlipView ItemsSource={controls} />`}
            example={
              <WinFlipView
                ItemsSource={controls}
                Height={180}
                style={{ maxWidth: 400, border: '1px solid var(--card-stroke)' }}
                renderItem={(item) => (
                  <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div
                      style={{
                        flex: 1,
                        display: 'grid',
                        placeItems: 'center',
                        background: 'var(--subtle-secondary)'
                      }}
                    >
                      <img src={item.ImagePath} alt={item.Title} style={{ width: 36, height: 36 }} />
                    </div>
                    <div
                      style={{
                        height: 60,
                        display: 'grid',
                        placeItems: 'center',
                        background: 'rgba(165,165,165,0.2)'
                      }}
                    >
                      <WinTextBlock Text={item.Title} FontSize={20} FontWeight={600} />
                    </div>
                  </div>
                )}
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.flipview.vertical')}
            react={`<WinFlipView Orientation="Vertical" />`}
            example={
              <WinFlipView
                ItemsSource={images}
                Orientation="Vertical"
                Height={270}
                style={{ maxWidth: 400 }}
                renderItem={(item) => (
                  <img src={item.src} alt={item.alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                )}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
