import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const backdropCards = [
  { key: 'mica', titleKey: 'sample.systembackdrops.mica', descKey: 'sample.systembackdrops.mica-desc', tone: 'mica' },
  { key: 'mica-alt', titleKey: 'sample.systembackdrops.mica-alt', descKey: 'sample.systembackdrops.mica-alt-desc', tone: 'mica-alt' },
  { key: 'acrylic-base', titleKey: 'sample.systembackdrops.acrylic-base', descKey: 'sample.systembackdrops.acrylic-base-desc', tone: 'acrylic-base' },
  { key: 'acrylic-thin', titleKey: 'sample.systembackdrops.acrylic-thin', descKey: 'sample.systembackdrops.acrylic-thin-desc', tone: 'acrylic-thin' }
] as const

export default function SystemBackdropsPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('systembackdrops')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.systembackdrops')} />
          <WinTextBlock className="page-description" Text={t('text.systembackdrops-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.systembackdrops.types')}
            xaml={`<!-- Mica -->\n<Window.SystemBackdrop>\n    <MicaBackdrop />\n</Window.SystemBackdrop>\n\n<!-- Mica Alt -->\n<Window.SystemBackdrop>\n    <MicaBackdrop Kind="BaseAlt" />\n</Window.SystemBackdrop>\n\n<!-- Acrylic -->\n<Window.SystemBackdrop>\n    <DesktopAcrylicBackdrop />\n</Window.SystemBackdrop>`}
            example={
              <div className="backdrop-demo">
                <div className="backdrop-wallpaper" aria-hidden="true">
                  <span className="backdrop-blob backdrop-blob-a" />
                  <span className="backdrop-blob backdrop-blob-b" />
                  <span className="backdrop-blob backdrop-blob-c" />
                </div>
                <div className="backdrop-card-grid">
                  {backdropCards.map((card) => (
                    <article key={card.key} className={`backdrop-card tone-${card.tone}`}>
                      <div className="backdrop-card-surface">
                        <WinTextBlock className="backdrop-card-title" Text={t(card.titleKey)} />
                        <WinTextBlock className="backdrop-card-desc" Text={t(card.descKey)} TextWrapping="WrapWholeWords" />
                      </div>
                    </article>
                  ))}
                </div>
                <div className="backdrop-notes">
                  <WinTextBlock Text={t('sample.systembackdrops.vs-note')} TextWrapping="WrapWholeWords" />
                  <WinTextBlock Text={t('sample.systembackdrops.requirement')} TextWrapping="WrapWholeWords" />
                </div>
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.systembackdrops.mica-controller')}
            react={`// MicaController provides a customizable way to apply the Mica\n// material: FallbackColor, Kind, LuminosityOpacity, TintColor, TintOpacity.\n\nif (MicaController.IsSupported()) {\n  var controller = new MicaController();\n  controller.Kind = useMicaAlt ? MicaKind.BaseAlt : MicaKind.Base;\n  controller.AddSystemBackdropTarget(...);\n  controller.SetSystemBackdropConfiguration(...);\n}`}
            example={
              <div className="backdrop-controller-note">
                <WinTextBlock Text={t('sample.systembackdrops.mica-controller-desc')} TextWrapping="WrapWholeWords" />
                <ol className="backdrop-kind-list">
                  <li>
                    <strong>{t('sample.systembackdrops.base')}</strong> {t('sample.systembackdrops.base-desc')}
                  </li>
                  <li>
                    <strong>{t('sample.systembackdrops.alt')}</strong> {t('sample.systembackdrops.alt-desc')}
                  </li>
                </ol>
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.systembackdrops.acrylic-controller')}
            react={`// DesktopAcrylicController supports the same customization\n// properties as MicaController, plus Base / Thin kinds.\n\nif (DesktopAcrylicController.IsSupported()) {\n  var controller = new DesktopAcrylicController();\n  controller.Kind = DesktopAcrylicKind.Thin;\n  ...\n}`}
            example={
              <div className="backdrop-controller-note">
                <WinTextBlock Text={t('sample.systembackdrops.acrylic-controller-desc')} TextWrapping="WrapWholeWords" />
                <ol className="backdrop-kind-list">
                  <li>
                    <strong>{t('sample.systembackdrops.base')}</strong> {t('sample.systembackdrops.acrylic-base-kind-desc')}
                  </li>
                  <li>
                    <strong>{t('sample.systembackdrops.thin')}</strong> {t('sample.systembackdrops.acrylic-thin-kind-desc')}
                  </li>
                </ol>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
