import { useState } from 'react'
import WinAnimatedVisualPlayer from '../../components/WinAnimatedVisualPlayer'
import WinComboBox from '../../components/WinComboBox'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const animationKinds = [
  'AnimatedBackVisualSource',
  'AnimatedChevronDownSmallVisualSource',
  'AnimatedChevronRightDownSmallVisualSource',
  'AnimatedChevronUpDownSmallVisualSource',
  'AnimatedFindVisualSource',
  'AnimatedGlobalNavigationButtonVisualSource',
  'AnimatedSettingsVisualSource'
]

export default function AnimatedIconPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('animatedicon')
  const [buttonPlaying, setButtonPlaying] = useState(false)
  const [buttonReversed, setButtonReversed] = useState(false)
  const [kindIndex, setKindIndex] = useState(4)
  const [navHovered, setNavHovered] = useState(false)

  const onButtonEnter = () => {
    setButtonPlaying(true)
    setButtonReversed(false)
  }
  const onButtonLeave = () => setButtonPlaying(false)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.animatedicon')} />
          <WinTextBlock className="page-description" Text={t('text.animatedicon-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.animatedicon.button')}
            react={`<WinButton\n  onMouseEnter={onButtonPointerEntered}\n  onMouseLeave={onButtonPointerExited}\n  style={{ width: 75, height: 40 }}>\n  <WinAnimatedVisualPlayer playing={isAnimationPlaying} duration={800} />\n</WinButton>`}
            example={
              <div className="animated-icon-column">
                <WinTextBlock
                  className="animated-icon-note"
                  Text={t('sample.animatedicon.button-note')}
                  TextWrapping="WrapWholeWords"
                />
                <button
                  type="button"
                  className="animated-icon-button"
                  onMouseEnter={onButtonEnter}
                  onMouseLeave={onButtonLeave}
                >
                  <WinAnimatedVisualPlayer playing={buttonPlaying} reversed={buttonReversed} duration={800} />
                </button>
              </div>
            }
            options={
              <WinComboBox
                Width="100%"
                Header="Kind"
                ItemsSource={animationKinds}
                SelectedIndex={kindIndex}
                onSelectedIndexChange={setKindIndex}
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.animatedicon.navigationview')}
            react={`<NavigationViewItem Content="Game Settings">\n  <NavigationViewItem.Icon>\n    <AnimatedIcon>\n      <AnimatedIcon.Source>\n        <animatedvisuals:AnimatedSettingsVisualSource />\n      </AnimatedIcon.Source>\n    </AnimatedIcon>\n  </NavigationViewItem.Icon>\n</NavigationViewItem>`}
            example={
              <div className="animated-icon-column">
                <WinTextBlock
                  className="animated-icon-note"
                  Text={t('sample.animatedicon.navigationview-note')}
                  TextWrapping="WrapWholeWords"
                />
                <div
                  className="animated-icon-nav-row"
                  style={{ background: navHovered ? 'var(--ctrl-fill-secondary, rgba(0,0,0,0.06))' : 'transparent' }}
                  onMouseEnter={() => setNavHovered(true)}
                  onMouseLeave={() => setNavHovered(false)}
                >
                  <div className="animated-icon-nav-icon">
                    <WinAnimatedVisualPlayer playing={navHovered} duration={600} />
                  </div>
                  <span className="animated-icon-nav-label">Game Settings</span>
                </div>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
