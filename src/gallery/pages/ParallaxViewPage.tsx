import WinControlExample from '../../components/WinControlExample'
import WinParallaxView from '../../components/WinParallaxView'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const cliffImage =
  'https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets/SampleMedia/cliff.jpg'
const sampleItems = [
  'AppBarButton',
  'AppBarSeparator',
  'AppBarToggleButton',
  'AutoSuggestBox',
  'Button',
  'CalendarDatePicker',
  'CheckBox',
  'ComboBox',
  'CommandBar',
  'DatePicker',
  'DropDownButton',
  'FlipView',
  'GridView',
  'HyperlinkButton',
  'ListView',
  'MenuBar',
  'NavigationView',
  'PasswordBox',
  'ProgressBar',
  'ProgressRing',
  'RadioButton',
  'Slider',
  'SplitButton',
  'TextBox',
  'TimePicker',
  'ToggleButton',
  'ToggleSwitch'
]
const rectangleColors = [
  'AliceBlue',
  'AntiqueWhite',
  'Aqua',
  'Aquamarine',
  'Azure',
  'Beige',
  'Bisque',
  'BlanchedAlmond',
  'BlueViolet',
  'Brown',
  'BurlyWood',
  'CadetBlue',
  'Chartreuse',
  'Chocolate',
  'Coral',
  'CornflowerBlue',
  'Cornsilk',
  'Crimson',
  'Cyan'
]

export default function ParallaxViewPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('parallaxview')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.parallaxview')} />
          <WinTextBlock className="page-description" Text={t('text.parallaxview-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            exampleHeight={750}
            headerText={t('sample.parallaxview.listview')}
            react={`<WinParallaxView VerticalShift={500}>\n  <child><img src="${cliffImage}" /></child>\n  <div className="parallax-list">...</div>\n</WinParallaxView>`}
            example={
              <div className="parallax-host">
                <WinParallaxView VerticalShift={500}>
                  <img className="parallax-image" src={cliffImage} alt="" />
                  <div className="parallax-list">
                    <WinTextBlock className="parallax-heading" Text={t('sample.parallaxview.list-heading')} TextWrapping="WrapWholeWords" />
                    {sampleItems.map((item) => (
                      <div key={item} className="parallax-list-item">
                        <WinTextBlock Foreground="White" Text={item} />
                      </div>
                    ))}
                  </div>
                </WinParallaxView>
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            exampleHeight={750}
            headerText={t('sample.parallaxview.scrollview')}
            react={`<WinParallaxView VerticalShift={500}>\n  <child><img src="${cliffImage}" /></child>\n  <WinScrollViewer Width={150} Height={750}>\n    {colors.map((c) => <div className="color-rectangle" style={{ background: c }} />)}\n  </WinScrollViewer>\n</WinParallaxView>`}
            example={
              <div className="parallax-host">
                <WinParallaxView VerticalShift={500}>
                  <img className="parallax-image" src={cliffImage} alt="" />
                  <div className="parallax-scroll-example">
                    <WinTextBlock className="parallax-heading parallax-top-heading" Text={t('sample.parallaxview.rectangles-heading')} TextWrapping="WrapWholeWords" />
                    <WinScrollViewer Width={150} Height={750} VerticalScrollBarVisibility="Auto">
                      <div>
                        {rectangleColors.map((color) => (
                          <div key={color} className="color-rectangle" style={{ background: color }} />
                        ))}
                      </div>
                    </WinScrollViewer>
                  </div>
                </WinParallaxView>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
