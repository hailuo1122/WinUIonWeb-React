import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import appIcon from '../../assets/AppIcon.ico'
import splashDark from '../../assets/HomePage/Splash-Dark.png'
import splashLight from '../../assets/HomePage/Splash-Light.png'
import WinHorizontalScrollContainer from '../../components/WinHorizontalScrollContainer'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSelectorBar from '../../components/WinSelectorBar'
import WinTextBlock from '../../components/WinTextBlock'
import { useGallerySettings } from '../../context/GallerySettings'
import { useI18n } from '../../i18n'
import { getStoredFavorites, getStoredRecentVisits } from '../../utils/pageState'
import WinHomeHeaderTile from '../components/WinHomeHeaderTile'
import { searchEntries } from '../searchIndex'
import './HomePage.css'

const galleryAssetRoot = 'https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets'
const controlImage = (name: string) => `${galleryAssetRoot}/ControlImages/${name}.png`
const homeHeaderTileImage = (name: string) => `${galleryAssetRoot}/HomeHeaderTiles/${name}`

const sampleMeta: Record<string, { imageName: string; descKey: string }> = {
  button: { imageName: 'Button', descKey: 'text.a-control-that-responds-to-user-input-and-trigge' },
  repeatbutton: { imageName: 'RepeatButton', descKey: 'text.a-button-that-raises-its-click-event-repeatedly' },
  togglebutton: { imageName: 'ToggleButton', descKey: 'text.a-button-that-can-be-on-or-off' },
  hyperlinkbutton: { imageName: 'HyperlinkButton', descKey: 'text.a-button-that-appears-as-a-hyperlink' },
  dropdownbutton: { imageName: 'DropDownButton', descKey: 'text.a-button-that-displays-a-flyout-of-choices-when' },
  splitbutton: { imageName: 'SplitButton', descKey: 'text.the-splitbutton-is-a-dropdown-button-but-with-an' },
  togglesplitbutton: { imageName: 'ToggleSplitButton', descKey: 'text.a-button-that-can-be-toggled-on-off-with-additio' },
  checkbox: { imageName: 'Checkbox', descKey: 'text.a-control-that-a-user-can-select-or-clear' },
  colorpicker: { imageName: 'ColorPicker', descKey: 'text.a-control-that-lets-users-pick-a-color-from-a-sp' },
  combobox: { imageName: 'ComboBox', descKey: 'text.lets-users-pick-one-item-from-a-list' },
  radiobutton: { imageName: 'RadioButton', descKey: 'text.a-control-that-allows-a-user-to-select-a-single' },
  rating: { imageName: 'RatingControl', descKey: 'text.the-ratingcontrol-allows-users-to-view-and-set-r' },
  toggleswitch: { imageName: 'ToggleSwitch', descKey: 'text.switch-that-can-be-toggled-between-two-states' },
  slider: { imageName: 'Slider', descKey: 'text.lets-users-select-from-a-range-of-values' },
  textbox: { imageName: 'TextBox', descKey: 'text.a-control-that-lets-users-enter-plain-text' },
  textblock: { imageName: 'TextBlock', descKey: 'text.the-textblock-control-provides-flexible-text-dis' },
  numberbox: { imageName: 'NumberBox', descKey: 'text.a-control-for-numeric-input' },
  passwordbox: { imageName: 'PasswordBox', descKey: 'text.a-control-for-entering-passwords' },
  autosuggestbox: { imageName: 'AutoSuggestBox', descKey: 'text.use-an-autosuggestbox-to-provide-a-list-of-sugge' },
  progressbar: { imageName: 'ProgressBar', descKey: 'text.shows-the-progress-of-an-operation' },
  progressring: { imageName: 'ProgressRing', descKey: 'text.progressring-description' },
  infobar: { imageName: 'InfoBar', descKey: 'sample.infobar.description' },
  infobadge: { imageName: 'InfoBadge', descKey: 'sample.infobadge.description' },
  contentdialog: { imageName: 'ContentDialog', descKey: 'text.a-dialog-that-can-contain-custom-ui-content' },
  flyout: { imageName: 'Flyout', descKey: 'text.a-lightweight-popup-container' },
  menuflyout: { imageName: 'MenuFlyout', descKey: 'text.a-flyout-that-displays-menu-commands' },
  teachingtip: { imageName: 'TeachingTip', descKey: 'text.a-flyout-like-control-used-to-deliver-contextual' },
  tooltip: { imageName: 'ToolTip', descKey: 'text.tooltip-description' },
  popup: { imageName: 'Popup', descKey: 'text.displays-content-on-top-of-existing-content-with' },
  listview: { imageName: 'ListView', descKey: 'text.a-control-that-presents-a-collection-of-items-in' },
  listbox: { imageName: 'Placeholder', descKey: 'text.a-control-that-presents-an-inline-list-of-items' },
  flipview: { imageName: 'FlipView', descKey: 'text.the-flipview-lets-you-flip-through-a-collection' },
  gridview: { imageName: 'GridView', descKey: 'text.the-gridview-lets-people-browse-and-select-from' },
  itemsrepeater: { imageName: 'ItemsRepeater', descKey: 'text.itemsrepeater-description' },
  treeview: { imageName: 'TreeView', descKey: 'text.the-treeview-control-is-a-hierarchical-list-patt' },
  pulltorefresh: {
    imageName: 'PullToRefresh',
    descKey: 'text.a-container-that-allows-users-to-refresh-content'
  },
  personpicture: { imageName: 'PersonPicture', descKey: 'text.displays-a-persons-picture' },
  image: { imageName: 'Image', descKey: 'text.image-description' },
  border: { imageName: 'Border', descKey: 'text.border' },
  canvas: { imageName: 'Canvas', descKey: 'text.canvas-description' },
  expander: { imageName: 'Expander', descKey: 'text.a-control-with-a-header-that-shows-or-hides-cont' },
  grid: { imageName: 'Grid', descKey: 'text.grid-description' },
  relativepanel: { imageName: 'RelativePanel', descKey: 'text.relativepanel-description' },
  splitview: { imageName: 'SplitView', descKey: 'text.a-container-with-two-views-one-view-for-the-main' },
  stackpanel: { imageName: 'StackPanel', descKey: 'text.stackpanel-description' },
  viewbox: { imageName: 'Viewbox', descKey: 'text.viewbox-description' },
  calendardatepicker: {
    imageName: 'CalendarDatePicker',
    descKey: 'text.the-calendardatepicker-is-a-drop-down-control-th'
  },
  calendarview: {
    imageName: 'CalendarView',
    descKey: 'text.the-calendarview-gives-a-standardized-way-to-let'
  },
  datepicker: { imageName: 'DatePicker', descKey: 'text.use-a-datepicker-to-let-users-set-a-date-in-your' },
  timepicker: { imageName: 'TimePicker', descKey: 'text.use-a-timepicker-to-let-users-set-a-time-in-your' },
  commandbar: { imageName: 'CommandBar', descKey: 'text.a-command-bar-with-labels-on-the-side-free-float' },
  menubar: { imageName: 'MenuBar', descKey: 'text.the-menubar-simplifies-the-creation-of-basic-men' },
  breadcrumbbar: { imageName: 'BreadcrumbBar', descKey: 'text.breadcrumbbar-description' },
  pivot: { imageName: 'Pivot', descKey: 'text.pivot-description' },
  selectorbar: { imageName: 'Pivot', descKey: 'text.selectorbar-description' },
  pipspager: { imageName: 'PipsPager', descKey: 'text.pipspager-description' },
  scrollviewer: { imageName: 'ScrollViewer', descKey: 'text.scrollviewer-description' },
  scrollview: { imageName: 'ScrollView', descKey: 'text.scrollview-description' },
  richtextblock: { imageName: 'RichTextBlock', descKey: 'sample.richtextblock.description' },
  richeditbox: {
    imageName: 'RichEditBox',
    descKey: 'text.the-richeditbox-control-lets-a-user-enter-format'
  },
  commandbarflyout: {
    imageName: 'CommandBarFlyout',
    descKey: 'text.the-commandbarflyout-lets-you-provide-users-with'
  },
  swipecontrol: { imageName: 'SwipeControl', descKey: 'text.swipecontrol-description' },
  itemsview: { imageName: 'ItemsView', descKey: 'text.itemsview-description' },
  semanticzoom: { imageName: 'SemanticZoom', descKey: 'text.semanticzoom-description' },
  navigationview: { imageName: 'NavigationView', descKey: 'text.navigationview-description' },
  variablesizedwrapgrid: {
    imageName: 'VariableSizedWrapGrid',
    descKey: 'text.variablesizedwrapgrid-description'
  },
  parallaxview: { imageName: 'ParallaxView', descKey: 'text.parallaxview-description' },
  standarduicommand: {
    imageName: 'StandardUICommand',
    descKey: 'text.standarduicommand-description'
  },
  xamluicommand: { imageName: 'XamlUICommand', descKey: 'text.xamluicommand-description' },
  mediaplayerelement: {
    imageName: 'MediaPlayerElement',
    descKey: 'text.mediaplayerelement-description'
  },
  animatedvisualplayer: {
    imageName: 'AnimatedVisualPlayer',
    descKey: 'text.animatedvisualplayer-description'
  },
  animatedicon: { imageName: 'AnimatedIcon', descKey: 'text.animatedicon-description' },
  captureelement: { imageName: 'CaptureElement', descKey: 'text.capture-element-description' },
  acrylic: { imageName: 'Acrylic', descKey: 'text.acrylic-description' },
  radialgradientbrush: {
    imageName: 'RadialGradientBrush',
    descKey: 'text.radialgradientbrush-description'
  },
  themeshadow: { imageName: 'ThemeShadow', descKey: 'text.themeshadow-description' },
  systembackdrops: { imageName: 'Acrylic', descKey: 'text.systembackdrops-description' },
  colors: { imageName: 'ColorPaletteResources', descKey: 'text.colors-description' },
  geometry: { imageName: 'Shape', descKey: 'text.geometry-description' },
  line: { imageName: 'Line', descKey: 'text.line-description' },
  iconelement: { imageName: 'IconElement', descKey: 'text.iconelement-description' },
  iconography: { imageName: 'IconElement', descKey: 'text.iconography-description' },
  typography: { imageName: 'TextBlock', descKey: 'text.typography-description' },
  compactsizing: { imageName: 'CompactSizing', descKey: 'text.compactsizing-description' },
  xamlresources: { imageName: 'CodeTagIcon', descKey: 'text.xamlresources-description' },
  xamlstyles: { imageName: 'CodeTagIcon', descKey: 'text.xamlstyles-description' }
}

const recentlyAddedOrUpdatedIds = [
  'colorpicker',
  'expander',
  'rating',
  'flipview',
  'pulltorefresh',
  'treeview',
  'splitbutton',
  'calendarview',
  'teachingtip',
  'contentdialog',
  'gridview'
]

type SampleTile = {
  tag: string
  title: string
  image: string
  descKey: string
}

function ControlTileGrid({
  items,
  onOpen
}: {
  items: SampleTile[]
  onOpen: (tag: string) => void
}) {
  const { t } = useI18n()
  return (
    <div className="grid-view">
      {items.map((item) => (
        <button key={item.tag} className="control-item" type="button" onClick={() => onOpen(item.tag)}>
          <span className="control-item-surface">
            <img
              className="control-item-image"
              src={item.image}
              alt=""
              onError={(e) => {
                const img = e.currentTarget
                const fallback = controlImage('Button')
                if (img.src !== fallback) img.src = fallback
              }}
            />
            <span className="control-item-text">
              <WinTextBlock className="control-item-title" Text={item.title} />
              <WinTextBlock className="control-item-subtitle" Text={t(item.descKey)} TextWrapping="Wrap" />
            </span>
          </span>
        </button>
      ))}
    </div>
  )
}

export default function HomePage() {
  const { t, locale } = useI18n()
  const navigate = useNavigate()
  const { resolvedTheme } = useGallerySettings()
  const [filterIndex, setFilterIndex] = useState(0)
  const [favorites, setFavorites] = useState(() => getStoredFavorites())
  const [recentIds, setRecentIds] = useState(() => getStoredRecentVisits())

  useEffect(() => {
    const syncFavorites = () => setFavorites(getStoredFavorites())
    const syncRecent = () => setRecentIds(getStoredRecentVisits())
    window.addEventListener('winui-favorites-changed', syncFavorites)
    window.addEventListener('winui-recent-visits-changed', syncRecent)
    return () => {
      window.removeEventListener('winui-favorites-changed', syncFavorites)
      window.removeEventListener('winui-recent-visits-changed', syncRecent)
    }
  }, [])

  const tiles = useMemo(
    () =>
      searchEntries
        .filter((e) => e.tag !== 'home' && e.tag !== 'settings')
        .map((e) => {
          const meta = sampleMeta[e.tag]
          return {
            tag: e.tag,
            title: locale === 'zh-CN' ? e.zh : e.en,
            image: controlImage(meta?.imageName ?? 'Button'),
            descKey: meta?.descKey ?? `text.${e.tag}`
          } satisfies SampleTile
        }),
    [locale]
  )

  const tileMap = useMemo(() => new Map(tiles.map((tile) => [tile.tag, tile])), [tiles])

  const pickTiles = (ids: string[]) =>
    ids.map((id) => tileMap.get(id)).filter((item): item is SampleTile => Boolean(item))

  const recentlyVisited = pickTiles(recentIds)
  const recentlyAdded = pickTiles(recentlyAddedOrUpdatedIds)
  const favoriteTiles = pickTiles(favorites)

  const filterItems = useMemo(
    () => [
      { Icon: 'Clock', Text: t('text.recent') },
      { Icon: 'Favorite', Text: t('text.favorites') }
    ],
    [t]
  )

  const headerTiles = useMemo(
    () => [
      {
        Title: t('text.getting-started'),
        Description: t('text.get-started-with-winui-and-explore-detailed-docu'),
        Link: 'https://aka.ms/winui-getstarted',
        IconSrc: homeHeaderTileImage('Header-WinUI.png')
      },
      {
        Title: t('text.design'),
        Description: t('text.guidelines-and-toolkits-for-creating-stunning-wi'),
        Link: 'https://learn.microsoft.com/windows/apps/design/',
        IconSrc: homeHeaderTileImage('Header-WindowsDesign.png')
      },
      {
        Title: t('text.winui-on-web-on-github'),
        Description: t('text.explore-the-winui-on-web-source-code-and-reposit'),
        Link: 'https://github.com/Furry-Xiyi/WinUIonWeb/',
        IconSrc: appIcon
      },
      {
        Title: t('text.community-toolkit'),
        Description: t('text.a-collection-of-helper-functions-controls-and-ap'),
        Link: 'https://apps.microsoft.com/store/detail/windows-community-toolkit-sample-app/9NBLGGH4TLCQ',
        IconSrc: homeHeaderTileImage('Header-Toolkit.png')
      },
      {
        Title: t('text.code-samples'),
        Description: t('text.find-samples-that-demonstrate-specific-tasks-fea'),
        Link: 'https://learn.microsoft.com/windows/apps/get-started/samples',
        Icon: '\uE943'
      },
      {
        Title: t('text.partner-center'),
        Description: t('text.upload-your-app-to-the-store'),
        Link: 'https://developer.microsoft.com/windows/',
        IconSrc: homeHeaderTileImage(
          resolvedTheme === 'dark' ? 'Header-Store.dark.png' : 'Header-Store.light.png'
        )
      }
    ],
    [resolvedTheme, t]
  )

  const openSample = (tag: string) => navigate(`/${tag}`)

  return (
    <WinScrollViewer className="gallery-home-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-home-page">
        <div className="home-page">
          <section className="home-page-header">
            <div className="home-header-image-mask">
              <div className="home-header-image-grid">
                <img
                  className="home-header-image"
                  src={resolvedTheme === 'dark' ? splashDark : splashLight}
                  alt=""
                />
              </div>
            </div>
            <div className="home-header-copy">
              <WinTextBlock className="home-header-subtitle" Text={t('app.version')} FontSize={18} />
              <WinTextBlock
                className="home-header-title"
                Text={t('app.title')}
                FontSize={40}
                FontWeight={600}
                LineHeight={52}
              />
            </div>
            <WinHorizontalScrollContainer className="home-header-tiles-scroll">
              <div className="home-header-tiles">
                {headerTiles.map((tile) => (
                  <WinHomeHeaderTile key={tile.Title} {...tile} />
                ))}
              </div>
            </WinHorizontalScrollContainer>
          </section>

          <WinSelectorBar
            className={`filter-bar token-filter-bar ${locale === 'zh-CN' ? 'is-cjk-locale' : ''}`}
            Items={filterItems}
            SelectedIndex={filterIndex}
            onSelectedIndexChange={setFilterIndex}
          />

          <div className="switch-presenter">
            {filterIndex === 0 ? (
              <section className="sample-panel">
                {recentlyVisited.length > 0 ? (
                  <>
                    <WinTextBlock
                      className="sample-panel-title"
                      Text={t('text.recently-visited')}
                      FontSize={16}
                      FontWeight={600}
                      LineHeight={20}
                    />
                    <WinHorizontalScrollContainer className="recently-visited-container">
                      <div className="single-row-grid-view">
                        {recentlyVisited.map((item) => (
                          <button
                            key={item.tag}
                            className="control-item single-row"
                            type="button"
                            onClick={() => openSample(item.tag)}
                          >
                            <span className="control-item-surface">
                              <img className="control-item-image" src={item.image} alt="" />
                              <span className="control-item-text">
                                <WinTextBlock className="control-item-title" Text={item.title} />
                                <WinTextBlock
                                  className="control-item-subtitle"
                                  Text={t(item.descKey)}
                                  TextWrapping="Wrap"
                                />
                              </span>
                            </span>
                          </button>
                        ))}
                      </div>
                    </WinHorizontalScrollContainer>
                  </>
                ) : null}

                <WinTextBlock
                  className="sample-panel-title recently-added-title"
                  Text={t('text.recently-added-or-updated')}
                  FontSize={16}
                  FontWeight={600}
                  LineHeight={20}
                />
                <ControlTileGrid items={recentlyAdded} onOpen={openSample} />
              </section>
            ) : (
              <section className="sample-panel">
                {favoriteTiles.length > 0 ? (
                  <ControlTileGrid items={favoriteTiles} onOpen={openSample} />
                ) : (
                  <div className="favorite-samples-fallback-message">
                    <img
                      className="favorite-samples-fallback-image"
                      src={controlImage('RatingControl')}
                      alt=""
                    />
                    <WinTextBlock
                      className="favorite-samples-fallback-title"
                      Text={locale === 'zh-CN' ? '还没有收藏' : 'No favorites yet'}
                    />
                    <WinTextBlock
                      className="favorite-samples-fallback-description"
                      Text={
                        locale === 'zh-CN'
                          ? '在示例页点击星标即可收藏。'
                          : 'Favorite samples by clicking the star icon on the sample page.'
                      }
                    />
                  </div>
                )}
              </section>
            )}
          </div>
        </div>
      </div>
    </WinScrollViewer>
  )
}
