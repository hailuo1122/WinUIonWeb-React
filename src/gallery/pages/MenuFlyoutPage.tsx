import { useMemo, useState } from 'react'
import WinAppBarButton from '../../components/WinAppBarButton'
import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinMenuFlyout, { type MenuFlyoutItem } from '../../components/WinMenuFlyout'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

type MenuState = { open: boolean; anchor: DOMRect | null }

const closedMenu = (): MenuState => ({ open: false, anchor: null })

export default function MenuFlyoutPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('menuflyout')
  const [sortMenu, setSortMenu] = useState<MenuState>(closedMenu)
  const [toggleMenu, setToggleMenu] = useState<MenuState>(closedMenu)
  const [cascadeMenu, setCascadeMenu] = useState<MenuState>(closedMenu)
  const [iconsMenu, setIconsMenu] = useState<MenuState>(closedMenu)
  const [keyboardMenu, setKeyboardMenu] = useState<MenuState>(closedMenu)
  const [sortOutput, setSortOutput] = useState('')

  const closeAll = () => {
    setSortMenu(closedMenu())
    setToggleMenu(closedMenu())
    setCascadeMenu(closedMenu())
    setIconsMenu(closedMenu())
    setKeyboardMenu(closedMenu())
  }

  const openMenu = (
    event: { currentTarget: EventTarget & Element },
    setter: (value: MenuState | ((prev: MenuState) => MenuState)) => void,
    current: MenuState
  ) => {
    const rect = event.currentTarget.getBoundingClientRect()
    closeAll()
    setter({ open: !current.open, anchor: rect })
  }

  const sortItems = useMemo<MenuFlyoutItem[]>(
    () => [
      { Text: t('sample.by-rating') },
      { Text: t('sample.by-match') },
      { Text: t('sample.by-distance') }
    ],
    [t]
  )

  const toggleItems = useMemo<MenuFlyoutItem[]>(
    () => [
      { Text: t('sample.reset') },
      { Kind: 'MenuFlyoutSeparator' },
      { Text: t('sample.repeat') },
      { Text: t('sample.shuffle') }
    ],
    [t]
  )

  const cascadeItems = useMemo<MenuFlyoutItem[]>(
    () => [
      { Text: t('sample.open') },
      {
        Kind: 'MenuFlyoutSubItem',
        Text: t('sample.send-to'),
        Items: [
          { Text: t('sample.bluetooth') },
          { Text: t('sample.desktop-shortcut') },
          {
            Kind: 'MenuFlyoutSubItem',
            Text: t('sample.compressed-file'),
            Items: [
              { Text: t('sample.compress-email') },
              { Text: t('sample.compress-7z') },
              { Text: t('sample.compress-zip') }
            ]
          }
        ]
      }
    ],
    [t]
  )

  const iconItems = useMemo<MenuFlyoutItem[]>(
    () => [
      { Text: t('sample.share'), Icon: '\uE72D' },
      { Text: t('sample.copy'), Icon: '\uE8C8' },
      { Text: t('sample.delete'), Icon: '\uE74D' },
      { Kind: 'MenuFlyoutSeparator' },
      { Text: t('sample.rename') },
      { Text: t('sample.select') }
    ],
    [t]
  )

  const keyboardItems = useMemo<MenuFlyoutItem[]>(
    () => [
      { Text: `${t('sample.share')}    Ctrl+S`, Icon: '\uE72D' },
      { Text: `${t('sample.copy')}    Ctrl+C`, Icon: '\uE8C8' },
      { Text: `${t('sample.delete')}    Delete`, Icon: '\uE74D' },
      { Kind: 'MenuFlyoutSeparator' },
      { Text: t('sample.rename') },
      { Text: t('sample.select') }
    ],
    [t]
  )

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.menuflyout')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.a-menuflyout-displays-a-lightweight-menu-of-comm')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            className="basic-input-example-theme"
            theme={pageTheme}
            headerText={t('text.a-menuflyout-attached-to-an-appbarbutton')}
            react={`<WinAppBarButton icon="Sort" onClick={openMenu} />\n<WinMenuFlyout Items={sortItems} />`}
            example={
              <div className="sample-row">
                <WinAppBarButton
                  icon="Sort"
                  label={t('sample.sort')}
                  isCompact
                  onClick={(e) => openMenu(e, setSortMenu, sortMenu)}
                />
                <WinTextBlock className="output-text" Text={sortOutput} />
              </div>
            }
          />

          <WinControlExample
            className="basic-input-example-theme"
            theme={pageTheme}
            headerText={t('sample.menuflyout.toggle-items')}
            react={`<WinMenuFlyout Items={[{ Text: 'Repeat' }, { Text: 'Shuffle' }]} />`}
            example={
              <WinButton onClick={(e) => openMenu(e, setToggleMenu, toggleMenu)}>
                <WinTextBlock Text={t('sample.options')} />
              </WinButton>
            }
          />

          <WinControlExample
            className="basic-input-example-theme"
            theme={pageTheme}
            headerText={t('sample.menuflyout.cascading')}
            react={`<WinMenuFlyout Items={[{ Kind: 'MenuFlyoutSubItem', Text: 'Send to', Items: [...] }]} />`}
            example={
              <WinButton onClick={(e) => openMenu(e, setCascadeMenu, cascadeMenu)}>
                <WinTextBlock Text={t('sample.file-options')} />
              </WinButton>
            }
          />

          <WinControlExample
            className="basic-input-example-theme"
            theme={pageTheme}
            headerText={t('sample.menuflyout.icons')}
            react={`<WinMenuFlyout Items={[{ Text: 'Share', Icon: '\\uE72D' }]} />`}
            example={
              <WinButton onClick={(e) => openMenu(e, setIconsMenu, iconsMenu)}>
                <WinTextBlock Text={t('sample.edit-options')} />
              </WinButton>
            }
          />

          <WinControlExample
            className="basic-input-example-theme"
            theme={pageTheme}
            headerText={t('sample.menuflyout.keyboard')}
            react={`<WinMenuFlyout Items={[{ Text: 'Share', KeyboardAcceleratorTextOverride: 'Ctrl+S' }]} />`}
            example={
              <WinButton onClick={(e) => openMenu(e, setKeyboardMenu, keyboardMenu)}>
                <WinTextBlock Text={t('sample.edit-options')} />
              </WinButton>
            }
          />

          <WinMenuFlyout
            Open={sortMenu.open}
            AnchorRect={sortMenu.anchor}
            Items={sortItems}
            Theme={pageTheme}
            onClose={() => setSortMenu(closedMenu())}
            onSelect={({ item }) => setSortOutput(String(item.Text ?? ''))}
          />
          <WinMenuFlyout
            Open={toggleMenu.open}
            AnchorRect={toggleMenu.anchor}
            Items={toggleItems}
            Theme={pageTheme}
            onClose={() => setToggleMenu(closedMenu())}
          />
          <WinMenuFlyout
            Open={cascadeMenu.open}
            AnchorRect={cascadeMenu.anchor}
            Items={cascadeItems}
            Theme={pageTheme}
            onClose={() => setCascadeMenu(closedMenu())}
          />
          <WinMenuFlyout
            Open={iconsMenu.open}
            AnchorRect={iconsMenu.anchor}
            Items={iconItems}
            Theme={pageTheme}
            onClose={() => setIconsMenu(closedMenu())}
          />
          <WinMenuFlyout
            Open={keyboardMenu.open}
            AnchorRect={keyboardMenu.anchor}
            Items={keyboardItems}
            Theme={pageTheme}
            onClose={() => setKeyboardMenu(closedMenu())}
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
