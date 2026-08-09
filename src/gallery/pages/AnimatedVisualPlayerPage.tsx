import { useState } from 'react'
import WinAnimatedVisualPlayer from '../../components/WinAnimatedVisualPlayer'
import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinToggleButton from '../../components/WinToggleButton'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function AnimatedVisualPlayerPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('animatedvisualplayer')
  const [playing, setPlaying] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reversed, setReversed] = useState(false)
  const [duration, setDuration] = useState(800)

  const play = () => {
    setReversed(false)
    setPaused(false)
    setPlaying(true)
  }
  const pause = () => {
    setPaused(true)
    setPlaying(false)
  }
  const resume = () => {
    setPaused(false)
    setPlaying(true)
  }
  const stop = () => {
    setPaused(false)
    setPlaying(false)
  }
  const reverse = () => {
    setReversed(true)
    setPaused(false)
    setPlaying(true)
  }

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.animatedvisualplayer')} />
          <WinTextBlock className="page-description" Text={t('text.animatedvisualplayer-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.animatedvisualplayer.playback')}
            react={`<WinAnimatedVisualPlayer\n  ref={playerRef}\n  playing={playing}\n  reversed={reversed}\n  duration={800} />`}
            example={
              <div className="avp-sample">
                <WinTextBlock
                  className="avp-copy"
                  Text={t('sample.animatedvisualplayer.description')}
                  TextWrapping="WrapWholeWords"
                />
                <div className="avp-frame">
                  <WinAnimatedVisualPlayer
                    playing={playing}
                    reversed={reversed}
                    duration={duration}
                  />
                </div>
                <div className="avp-buttons">
                  <WinButton onClick={play}><span className="icon">&#xE768;</span></WinButton>
                  <WinToggleButton
                    IsChecked={paused}
                    onIsCheckedChange={(value) => {
                      if (value === true) pause()
                      else resume()
                    }}
                  >
                    <span className="icon">&#xE769;</span>
                  </WinToggleButton>
                  <WinButton onClick={stop}><span className="icon">&#xE71A;</span></WinButton>
                  <WinButton onClick={reverse}><span className="icon">&#xE892;</span></WinButton>
                </div>
              </div>
            }
            options={
              <div className="avp-options">
                <WinButton
                  onClick={() => {
                    setDuration((d) => Math.max(200, d - 200))
                    play()
                  }}
                >
                  <WinTextBlock Text="Slower" />
                </WinButton>
                <WinButton
                  onClick={() => {
                    setDuration((d) => Math.min(2000, d + 200))
                    play()
                  }}
                >
                  <WinTextBlock Text="Faster" />
                </WinButton>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
