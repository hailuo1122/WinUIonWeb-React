import { useState } from 'react'
import WinComboBox from '../../components/WinComboBox'
import WinControlExample from '../../components/WinControlExample'
import WinFlipView from '../../components/WinFlipView'
import WinImage from '../../components/WinImage'
import WinPipsPager from '../../components/WinPipsPager'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const media = 'https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets/SampleMedia'
const pictures = [`${media}/cliff.jpg`, `${media}/LandscapeImage1.jpg`, `${media}/LandscapeImage2.jpg`, `${media}/LandscapeImage3.jpg`]

export default function PipsPagerPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('pipspager')
  const [imageIndex, setImageIndex] = useState(0)
  const [pageIndex, setPageIndex] = useState(0)
  const [orientationIndex, setOrientationIndex] = useState(0)
  const [prevVisIndex, setPrevVisIndex] = useState(0)
  const [nextVisIndex, setNextVisIndex] = useState(0)

  const orientations = ['Horizontal', 'Vertical']
  const visibilities = ['Collapsed', 'Visible', 'VisibleOnPointerOver'] as const

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.pipspager')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.pipspager-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.pipspager.integrated-flipview')}
            react={`<WinFlipView /><WinPipsPager NumberOfPages={n} />`}
            example={
              <div className="vertical-stack" style={{ gap: 12, alignItems: 'center', width: '100%' }}>
                <WinFlipView
                  ItemsSource={pictures}
                  SelectedIndex={imageIndex}
                  Height={270}
                  style={{ maxWidth: 400, width: '100%' }}
                  onSelectedIndexChange={setImageIndex}
                  renderItem={(src) => <WinImage Source={src} Stretch="Uniform" Height={270} Width={400} />}
                />
                <WinPipsPager
                  NumberOfPages={pictures.length}
                  SelectedPageIndex={imageIndex}
                  onSelectedPageIndexChange={setImageIndex}
                />
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.pipspager.options')}
            react={`<WinPipsPager Orientation="Horizontal" PreviousButtonVisibility="Visible" />`}
            example={
              <WinPipsPager
                NumberOfPages={10}
                SelectedPageIndex={pageIndex}
                Orientation={orientations[orientationIndex] as 'Horizontal' | 'Vertical'}
                PreviousButtonVisibility={visibilities[prevVisIndex]}
                NextButtonVisibility={visibilities[nextVisIndex]}
                onSelectedPageIndexChange={setPageIndex}
              />
            }
            options={
              <div className="vertical-stack" style={{ gap: 12 }}>
                <WinComboBox
                  Header={t('text.orientation')}
                  ItemsSource={orientations}
                  SelectedIndex={orientationIndex}
                  onSelectedIndexChange={setOrientationIndex}
                />
                <WinComboBox
                  Header={t('text.previous-button-visibility')}
                  ItemsSource={[...visibilities]}
                  SelectedIndex={prevVisIndex}
                  onSelectedIndexChange={setPrevVisIndex}
                />
                <WinComboBox
                  Header={t('text.next-button-visibility')}
                  ItemsSource={[...visibilities]}
                  SelectedIndex={nextVisIndex}
                  onSelectedIndexChange={setNextVisIndex}
                />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
