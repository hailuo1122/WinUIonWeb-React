import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinImage from '../../components/WinImage'
import WinRadioButtons from '../../components/WinRadioButtons'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const media = 'https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets/SampleMedia'
const stretchValues = ['None', 'Fill', 'Uniform', 'UniformToFill'] as const

export default function ImagePage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('image')
  const [stretchIndex, setStretchIndex] = useState(2)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.image')} />
          <WinTextBlock className="page-description" Text={t('text.image-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.image.basic-local-file')}
            react={`<WinImage Source="treetops.jpg" Height={100} />`}
            example={<WinImage Source={`${media}/treetops.jpg`} Height={100} alt="Treetops" />}
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.image.stretching')}
            react={`<WinImage Stretch="${stretchValues[stretchIndex]}" Width={100} Height={100} />`}
            example={
              <WinImage
                Source={`${media}/valley.jpg`}
                Width={100}
                Height={100}
                Stretch={stretchValues[stretchIndex]}
                alt="Valley"
              />
            }
            options={
              <WinRadioButtons
                Header={t('sample.image.stretch-mode')}
                ItemsSource={stretchValues.map((Text) => ({ Text }))}
                SelectedIndex={stretchIndex}
                onSelectedIndexChange={setStretchIndex}
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.image.nine-grid')}
            react={`<WinImage NineGrid="30,20,30,20" Height={164} />`}
            example={
              <div className="vertical-stack" style={{ gap: 8 }}>
                <WinTextBlock Text={t('sample.image.normal-image')} />
                <WinImage Source={`${media}/ninegrid.gif`} Height={82} alt="Nine grid" />
                <WinTextBlock Text={t('sample.image.stretched-nine-grid')} />
                <WinImage Source={`${media}/ninegrid.gif`} Height={164} Width={240} NineGrid="30,20,30,20" alt="Nine grid stretched" />
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.image.svg')}
            react={`<WinImage Source="MirrorPCConsent.svg" Height={100} />`}
            example={<WinImage Source={`${media}/MirrorPCConsent.svg`} Height={100} alt="SVG" />}
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
