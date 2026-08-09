import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import appIcon from '../assets/AppIcon.ico'
import WinAutoSuggestBox from '../components/WinAutoSuggestBox'
import WinNavigationView, { type NavMenuItem } from '../components/WinNavigationView'
import WinTitleBar from '../components/WinTitleBar'
import { useGallerySettings } from '../context/GallerySettings'
import { useI18n } from '../i18n'
import {
  getNavigationTransitionInfoClassName,
  NavigationTrigger_NavigatingTo
} from '../utils/navigationTransitionInfo'
import WinPageHeader from './components/WinPageHeader'
import { AppRoutes, pageTags } from './router'
import { searchAll } from './searchIndex'
import { recordRecentVisit } from '../utils/pageState'
import './App.css'

export default function App() {
  const { t, locale } = useI18n()
  const location = useLocation()
  const navigate = useNavigate()
  const { navPosition, setCurrentPage, navigationTransitionInfo } = useGallerySettings()
  const [isPaneOpen, setIsPaneOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [canGoBack, setCanGoBack] = useState(false)

  const currentPage = useMemo(() => {
    const tag = location.pathname.replace(/^\//, '') || 'home'
    return pageTags.has(tag) ? tag : 'home'
  }, [location.pathname])

  useEffect(() => {
    setCurrentPage(currentPage)
    recordRecentVisit(currentPage)
  }, [currentPage, setCurrentPage])

  useEffect(() => {
    setCanGoBack(currentPage !== 'home')
  }, [currentPage])

  const navMenuItems = useMemo<NavMenuItem[]>(
    () => [
      { Tag: 'home', Icon: '\uE80F', Content: t('text.home') },
      {
        Tag: 'buttons',
        Icon: '\uE73A',
        Content: t('text.basic-input'),
        SelectsOnInvoked: false,
        MenuItems: [
          { Tag: 'button', Icon: '\uE71A', Content: t('text.button') },
          { Tag: 'repeatbutton', Icon: '\uE8AB', Content: t('text.repeatbutton') },
          { Tag: 'togglebutton', Icon: '\uEF1F', Content: t('text.togglebutton') },
          { Tag: 'hyperlinkbutton', Icon: '\uE71B', Content: t('text.hyperlinkbutton') },
          { Tag: 'dropdownbutton', Icon: '\uE70D', Content: t('text.dropdownbutton') },
          { Tag: 'splitbutton', Icon: '\uE90D', Content: t('text.splitbutton') },
          { Tag: 'togglesplitbutton', Icon: '\uE90D', Content: t('text.togglesplitbutton') },
          { Tag: 'checkbox', Icon: '\uE73D', Content: t('text.checkbox') },
          { Tag: 'colorpicker', Icon: '\uEF3C', Content: t('text.colorpicker') },
          { Tag: 'combobox', Icon: '\uE7FB', Content: t('text.combobox') },
          { Tag: 'radiobutton', Icon: '\uECCB', Content: t('text.radiobuttons') },
          { Tag: 'rating', Icon: '\uE734', Content: t('text.ratingcontrol') },
          { Tag: 'slider', Icon: '\uE9E9', Content: t('text.slider') },
          { Tag: 'toggleswitch', Icon: '\uF19F', Content: t('text.toggleswitch') }
        ]
      },
      {
        Tag: 'text',
        Icon: '\uE8D2',
        Content: t('text.text'),
        SelectsOnInvoked: false,
        MenuItems: [
          { Tag: 'textbox', Icon: '\uE8AC', Content: t('text.textbox') },
          { Tag: 'textblock', Icon: '\uE8E4', Content: t('text.textblock') },
          { Tag: 'numberbox', Icon: '\uF261', Content: t('text.numberbox') },
          { Tag: 'passwordbox', Icon: '\uE7B3', Content: t('text.passwordbox') },
          { Tag: 'autosuggestbox', Icon: '\uE721', Content: t('text.autosuggestbox') },
          { Tag: 'richtextblock', Icon: '\uE8D2', Content: t('text.richtextblock') },
          { Tag: 'richeditbox', Icon: '\uE8D3', Content: t('text.richeditbox') }
        ]
      },
      {
        Tag: 'collections',
        Icon: '\uE80A',
        Content: t('text.collections'),
        SelectsOnInvoked: false,
        MenuItems: [
          { Tag: 'listview', Icon: '\uE8FD', Content: t('text.listview') },
          { Tag: 'listbox', Icon: '\uE8A9', Content: t('text.listbox') },
          { Tag: 'gridview', Icon: '\uF0E2', Content: t('text.gridview') },
          { Tag: 'itemsrepeater', Icon: '\uE8FD', Content: t('text.itemsrepeater') },
          { Tag: 'itemsview', Icon: '\uF0E2', Content: t('text.itemsview') },
          { Tag: 'flipview', Icon: '\uF1CB', Content: t('text.flipview') },
          { Tag: 'treeview', Icon: '\uED41', Content: t('text.treeview') },
          { Tag: 'pulltorefresh', Icon: '\uE72C', Content: t('text.pulltorefresh') }
        ]
      },
      {
        Tag: 'dateandtime',
        Icon: '\uEC92',
        Content: t('text.date-and-time'),
        SelectsOnInvoked: false,
        MenuItems: [
          { Tag: 'calendardatepicker', Icon: '\uE787', Content: t('text.calendardatepicker') },
          { Tag: 'calendarview', Icon: '\uF763', Content: t('text.calendarview') },
          { Tag: 'datepicker', Icon: '\uE8BF', Content: t('text.datepicker') },
          { Tag: 'timepicker', Icon: '\uE823', Content: t('text.timepicker') }
        ]
      },
      {
        Tag: 'dialogsandflyouts',
        Icon: '\uE15F',
        Content: t('text.dialogs-and-flyouts'),
        SelectsOnInvoked: false,
        MenuItems: [
          { Tag: 'contentdialog', Icon: '\uE8F2', Content: t('text.contentdialog') },
          { Tag: 'flyout', Icon: '\uE8A8', Content: t('text.flyout') },
          { Tag: 'teachingtip', Icon: '\uEC42', Content: t('text.teachingtip') },
          { Tag: 'popup', Icon: '\uE7C4', Content: t('text.popup') },
          { Tag: 'tooltip', Icon: '\uE946', Content: t('text.tooltip') }
        ]
      },
      {
        Tag: 'menusandtoolbars',
        Icon: '\uE74E',
        Content: t('text.menus-and-toolbars'),
        SelectsOnInvoked: false,
        MenuItems: [
          { Tag: 'commandbar', Icon: '\uE76F', Content: t('text.commandbar') },
          { Tag: 'commandbarflyout', Icon: '\uF0E2', Content: t('text.commandbarflyout') },
          { Tag: 'menubar', Icon: '\uE76F', Content: t('text.menubar') },
          { Tag: 'menuflyout', Icon: '\uF0E2', Content: t('text.menuflyout') },
          { Tag: 'swipecontrol', Icon: '\uE8D7', Content: t('text.swipecontrol') },
          { Tag: 'standarduicommand', Icon: '\uE8A5', Content: t('text.standarduicommand') },
          { Tag: 'xamluicommand', Icon: '\uE8A5', Content: t('text.xamluicommand') }
        ]
      },
      {
        Tag: 'motion',
        Icon: '\uE945',
        Content: t('text.motion'),
        SelectsOnInvoked: false,
        MenuItems: [{ Tag: 'parallaxview', Icon: '\uE7F4', Content: t('text.parallaxview') }]
      },
      {
        Tag: 'navigation',
        Icon: '\uE700',
        Content: t('text.navigation'),
        SelectsOnInvoked: false,
        MenuItems: [
          { Tag: 'breadcrumbbar', Icon: '\uE76C', Content: t('text.breadcrumbbar') },
          { Tag: 'navigationview', Icon: '\uE700', Content: t('text.navigationview') },
          { Tag: 'pivot', Icon: '\uE8F9', Content: t('text.pivot') },
          { Tag: 'selectorbar', Icon: '\uE8AB', Content: t('text.selectorbar') }
        ]
      },
      {
        Tag: 'scrolling',
        Icon: '\uE7C0',
        Content: t('text.scrolling'),
        SelectsOnInvoked: false,
        MenuItems: [
          { Tag: 'pipspager', Icon: '\uE712', Content: t('text.pipspager') },
          { Tag: 'scrollview', Icon: '\uECE7', Content: t('text.scrollview') },
          { Tag: 'scrollviewer', Icon: '\uEC8F', Content: t('text.scrollviewer') },
          { Tag: 'semanticzoom', Icon: '\uE773', Content: t('text.semanticzoom') }
        ]
      },
      {
        Tag: 'media',
        Icon: '\uE173',
        Content: t('text.media'),
        SelectsOnInvoked: false,
        MenuItems: [
          { Tag: 'image', Icon: '\uE8B9', Content: t('text.image') },
          { Tag: 'personpicture', Icon: '\uE77B', Content: t('text.personpicture') },
          { Tag: 'mediaplayerelement', Icon: '\uE714', Content: t('text.mediaplayerelement') },
          { Tag: 'animatedvisualplayer', Icon: '\uF5B0', Content: t('text.animatedvisualplayer') },
          { Tag: 'animatedicon', Icon: '\uE8D2', Content: t('text.animatedicon') },
          { Tag: 'captureelement', Icon: '\uE722', Content: t('text.capture-element-camera') }
        ]
      },
      {
        Tag: 'statusandinfo',
        Icon: '\uE8F2',
        Content: t('text.status-and-info'),
        SelectsOnInvoked: false,
        MenuItems: [
          { Tag: 'infobadge', Icon: '\uEDAF', Content: t('text.infobadge') },
          { Tag: 'infobar', Icon: '\uF167', Content: t('text.infobar') },
          { Tag: 'progressbar', Icon: '\uE76F', Content: t('text.progressbar') },
          { Tag: 'progressring', Icon: '\uF16A', Content: t('text.progressring') }
        ]
      },
      {
        Tag: 'layout',
        Icon: '\uE8A1',
        Content: t('text.layout'),
        SelectsOnInvoked: false,
        MenuItems: [
          { Tag: 'border', Icon: '\uE8A1', Content: t('text.border') },
          { Tag: 'canvas', Icon: '\uE7C3', Content: t('text.canvas') },
          { Tag: 'expander', Icon: '\uE8C4', Content: t('text.expander') },
          { Tag: 'grid', Icon: '\uECA5', Content: t('text.grid') },
          { Tag: 'relativepanel', Icon: '\uE8A1', Content: t('text.relativepanel') },
          { Tag: 'splitview', Icon: '\uE8BC', Content: t('text.splitview') },
          { Tag: 'stackpanel', Icon: '\uE8FD', Content: t('text.stackpanel') },
          { Tag: 'variablesizedwrapgrid', Icon: '\uE8A9', Content: t('text.variablesizedwrapgrid') },
          { Tag: 'viewbox', Icon: '\uE8A7', Content: t('text.viewbox') }
        ]
      }
    ],
    [t]
  )

  const selectedNavigationItem = useMemo(() => {
    if (currentPage === 'settings') {
      return { Tag: 'settings', Content: t('text.settings'), Icon: '\uE713' }
    }
    for (const item of navMenuItems) {
      if (item.Tag === currentPage) return item
      const child = item.MenuItems?.find((entry) => entry.Tag === currentPage)
      if (child) return child
    }
    return navMenuItems[0] ?? null
  }, [currentPage, navMenuItems, t])

  const searchResults = useMemo(() => {
    const items = searchAll(searchQuery, locale)
    if (searchQuery.trim() && items.length === 0) {
      return [{ title: t('text.no-results-found'), tag: '', noResults: true }]
    }
    return items.map((item) => ({
      title: locale === 'zh-CN' ? item.zh : item.en,
      tag: item.tag
    }))
  }, [searchQuery, locale, t])

  const goTo = (tag: string) => {
    if (!tag || !pageTags.has(tag) || tag === currentPage) return
    navigate(`/${tag}`)
  }

  const isTopNavMode = navPosition === 'Top'
  const showPageHeader = currentPage !== 'home' && currentPage !== 'settings'
  const transitionClass = getNavigationTransitionInfoClassName(
    navigationTransitionInfo,
    NavigationTrigger_NavigatingTo
  )

  return (
    <>
      <WinTitleBar
        className="gallery-titlebar"
        Title={t('app.title')}
        IsBackButtonVisible={canGoBack}
        IsBackButtonEnabled={canGoBack}
        IsPaneToggleButtonVisible={!isTopNavMode}
        TitleBarContentHorizontalAlignment="Stretch"
        IconSource={appIcon}
        onBackRequested={() => {
          if (canGoBack) navigate('/home')
        }}
        onPaneToggleRequested={() => setIsPaneOpen((v) => !v)}
      >
        <WinAutoSuggestBox
          className="gallery-titlebar-search"
          Text={searchQuery}
          PlaceholderText={t('search.placeholder')}
          ItemsSource={searchResults}
          onTextChange={setSearchQuery}
          onQuerySubmitted={(item) => {
            if (item?.tag) goTo(item.tag)
          }}
        />
      </WinTitleBar>

      <div className="gallery-app-content wco-titlebar">
        <div className="gallery-nav-host">
          <WinNavigationView
            SelectedItem={selectedNavigationItem}
            PaneDisplayMode={navPosition}
            MenuItems={navMenuItems}
            IsPaneOpen={isPaneOpen}
            onIsPaneOpenChange={setIsPaneOpen}
            IsBackButtonVisible="Collapsed"
            IsPaneToggleButtonVisible={false}
            onItemInvoked={(item) => goTo(item.Tag)}
            onSettingsInvoked={() => goTo('settings')}
          >
            <div
              className={`page-view active ${showPageHeader ? 'has-page-header' : ''} ${transitionClass}`}
              key={location.pathname}
            >
              {showPageHeader ? (
                <WinPageHeader
                  Item={{ Title: selectedNavigationItem?.Content }}
                  CopyLinkAction={() => {
                    const url = new URL(window.location.href)
                    url.hash = `#/${currentPage}`
                    void navigator.clipboard?.writeText(url.toString())
                  }}
                  ToggleThemeAction={() => {
                    window.dispatchEvent(
                      new CustomEvent('win-gallery-theme-toggle', { detail: currentPage })
                    )
                  }}
                  FavoriteAction={() => {
                    window.dispatchEvent(
                      new CustomEvent('win-gallery-favorite-toggle', { detail: currentPage })
                    )
                  }}
                  pageKey={currentPage}
                />
              ) : null}
              <AppRoutes />
            </div>
          </WinNavigationView>
        </div>
      </div>
    </>
  )
}
