import WinButton from '../../components/WinButton'
import WinExpander from '../../components/WinExpander'
import WinHyperlinkButton from '../../components/WinHyperlinkButton'
import WinRadioButtons from '../../components/WinRadioButtons'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useGallerySettings, type NavPosition, type ThemeSetting } from '../../context/GallerySettings'
import { useI18n, type Locale } from '../../i18n'
import './galleryPages.css'

export default function SettingsPage() {
  const { t, locale, setLocale } = useI18n()
  const {
    themeSetting,
    setThemeSetting,
    navPosition,
    setNavPosition,
    materialSetting,
    setMaterialSetting,
    isElectron
  } = useGallerySettings()

  const themeIndex = (['system', 'light', 'dark'] as const).indexOf(themeSetting)
  const localeIndex = locale === 'zh-CN' ? 0 : 1
  const navIndex = navPosition === 'Top' ? 1 : 0

  return (
    <div className="settings-page-root">
      <WinTextBlock
        className="settings-page-header"
        FontSize={28}
        FontWeight={600}
        LineHeight={36}
        Margin="36,24,36,30"
        Text={t('text.settings')}
      />
      <WinScrollViewer className="settings-page-scroll" VerticalScrollBarVisibility="Auto">
        <div className="gallery-item-page settings-page-body">
          <div className="gallery-page-content">
            <WinTextBlock className="settings-section-title" Text={t('text.appearance')} />

            <div className="settings-controls">
              <WinExpander
                Height={70}
                Header={t('text.theme')}
                Description={t('text.choose-your-app-color-mode')}
                HeaderIcon={'\uE70A'}
              >
                <WinRadioButtons
                  SelectedIndex={themeIndex}
                  ItemsSource={[t('text.use-system-setting'), t('text.light'), t('text.dark')]}
                  onSelectionChanged={({ SelectedIndex }) => {
                    const options: ThemeSetting[] = ['system', 'light', 'dark']
                    setThemeSetting(options[SelectedIndex] ?? 'system')
                  }}
                />
              </WinExpander>

              <WinExpander
                Height={70}
                Header={t('text.navigation-pane-position')}
                Description={t('text.select-the-navigation-bar-position')}
                HeaderIcon={'\uF594'}
              >
                <WinRadioButtons
                  SelectedIndex={navIndex}
                  ItemsSource={[t('text.left'), t('text.top')]}
                  onSelectionChanged={({ SelectedIndex }) => {
                    setNavPosition((SelectedIndex === 1 ? 'Top' : 'Auto') as NavPosition)
                  }}
                />
              </WinExpander>

              <WinExpander Height={70} Header="Language / 语言" HeaderIcon={'\uE8D2'}>
                <WinRadioButtons
                  SelectedIndex={localeIndex}
                  ItemsSource={['中文', 'English']}
                  onSelectionChanged={({ SelectedIndex }) => {
                    setLocale((SelectedIndex === 0 ? 'zh-CN' : 'en-US') as Locale)
                  }}
                />
              </WinExpander>

              {isElectron ? (
                <WinExpander
                  Height={70}
                  Header={t('text.material')}
                  Description={t('text.choose-the-app-background-material')}
                  HeaderIcon={'\uE2B1'}
                >
                  <WinRadioButtons
                    SelectedIndex={materialSetting === 'acrylic' ? 1 : 0}
                    ItemsSource={[t('text.mica'), t('text.acrylic')]}
                    onSelectionChanged={({ SelectedIndex }) => {
                      setMaterialSetting(SelectedIndex === 1 ? 'acrylic' : 'mica')
                    }}
                  />
                </WinExpander>
              ) : null}
            </div>

            <WinTextBlock className="about-section-title" Text={t('text.about')} />
            <WinExpander
              Header={t('app.title')}
              Description="React + Electron"
              Height={70}
              headerControls={
                <WinButton
                  Content={t('text.open-code-repository')}
                  onClick={() =>
                    window.open('https://github.com/Furry-Xiyi/WinUIonWeb/', '_blank', 'noopener')
                  }
                />
              }
            >
              <div className="about-content">
                <WinHyperlinkButton
                  NavigateUri="https://qm.qq.com/q/UPnTGW164m"
                  TargetName="_blank"
                  Content={t('text.qq-group')}
                  HorizontalAlignment="Left"
                />
                <WinHyperlinkButton
                  NavigateUri="https://discord.gg/4NScc8sEzw"
                  TargetName="_blank"
                  Content={t('text.discord-group')}
                  HorizontalAlignment="Left"
                />
              </div>
            </WinExpander>
          </div>
        </div>
      </WinScrollViewer>
    </div>
  )
}
