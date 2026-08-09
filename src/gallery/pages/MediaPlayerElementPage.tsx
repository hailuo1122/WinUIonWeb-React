import { useRef, useState } from 'react'
import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinMediaPlayerElement from '../../components/WinMediaPlayerElement'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const mediaRoot =
  'https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets/SampleMedia'
const transportVideo = `${mediaRoot}/ladybug.wmv`
const autoplayVideo = `${mediaRoot}/fishes.wmv`

export default function MediaPlayerElementPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('mediaplayerelement')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [player1Source, setPlayer1Source] = useState(transportVideo)
  const [player1Error, setPlayer1Error] = useState(false)
  const [player2Error, setPlayer2Error] = useState(false)

  const onFileSelected = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setPlayer1Source(url)
    setPlayer1Error(false)
  }

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.mediaplayerelement')} />
          <WinTextBlock className="page-description" Text={t('text.mediaplayerelement-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.media.transport-controls')}
            react={`<WinMediaPlayerElement\n  Source="${transportVideo}"\n  MaxWidth={400}\n  AutoPlay={false}\n  AreTransportControlsEnabled />`}
            example={
              <>
                {player1Error ? (
                  <WinTextBlock Text={t('text.video-playback-not-supported')} TextWrapping="WrapWholeWords" />
                ) : (
                  <WinMediaPlayerElement
                    Source={player1Source}
                    MaxWidth={400}
                    AutoPlay={false}
                    AreTransportControlsEnabled
                    onVideoError={() => setPlayer1Error(true)}
                  />
                )}
              </>
            }
            options={
              <>
                <WinButton onClick={() => fileInputRef.current?.click()}>
                  <WinTextBlock Text={t('sample.media.open-file')} />
                </WinButton>
                <input ref={fileInputRef} className="media-file-input" type="file" accept="video/*" onChange={onFileSelected} />
              </>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.media.autoplay-video')}
            react={`<WinMediaPlayerElement\n  Source="${autoplayVideo}"\n  MaxWidth={400}\n  AutoPlay />`}
            example={
              player2Error ? (
                <WinTextBlock Text={t('text.video-playback-not-supported')} TextWrapping="WrapWholeWords" />
              ) : (
                <WinMediaPlayerElement
                  Source={autoplayVideo}
                  MaxWidth={400}
                  AutoPlay
                  AreTransportControlsEnabled={false}
                  onVideoError={() => setPlayer2Error(true)}
                />
              )
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
