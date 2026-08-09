import { Link } from 'react-router-dom'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function ResourcesPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('xamlresources')
  const isDark = pageTheme === 'dark'

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.xamlresources')} />
          <WinTextBlock className="page-description" Text={t('text.xamlresources-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.xamlresources.hierarchy')}
            xaml={`<!-- App.xaml -->\n<Application>\n    <Application.Resources>\n        <Color x:Key="PrimaryColor">#0078D4</Color>\n    </Application.Resources>\n</Application>\n\n<!-- Page-level resources -->\n<Page>\n    <Page.Resources>\n        <SolidColorBrush x:Key="HighlightBrush" Color="#A94DC1" />\n    </Page.Resources>\n    <StackPanel Background="{StaticResource PrimaryColor}" Padding="8">\n        <TextBlock Text="Using application-level resources" Foreground="White" />\n        <StackPanel Background="{StaticResource HighlightBrush}" Padding="8" Margin="8">\n            <TextBlock Text="Using page-level resources" Foreground="White" />\n        </StackPanel>\n    </StackPanel>\n</Page>`}
            example={
              <div className="resources-demo primary-bg">
                <div className="resources-text white-text large-text">Using application-level resources</div>
                <div className="resources-demo highlight-bg">
                  <div className="resources-text white-text medium-text">Using page-level resources</div>
                  <div className="resources-demo control-bg">
                    <div className="resources-text white-text small-text">Using control-level resources</div>
                  </div>
                </div>
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.xamlresources.theme-resources')}
            react={`// ThemeResource adapts automatically to the current theme.\n// StaticResource uses the value defined when the app starts.\n\n<div style={{ background: 'var(--ctrl-solid-fill)' }}>\n  ThemeResource: adapts to light/dark automatically\n</div>`}
            example={
              <div className="resources-theme-comparison">
                <div className="resources-static-demo">
                  <WinTextBlock Text={t('sample.xamlresources.static-note')} TextWrapping="WrapWholeWords" />
                </div>
                <div className="resources-theme-demo">
                  <WinTextBlock Text={t('sample.xamlresources.theme-note')} TextWrapping="WrapWholeWords" />
                </div>
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.xamlresources.custom-theme')}
            react={`// ThemeDictionaries provide different values for light/dark:\n// <ResourceDictionary.ThemeDictionaries>\n//   <ResourceDictionary x:Key="Default">...</ResourceDictionary>\n//   <ResourceDictionary x:Key="Dark">...</ResourceDictionary>\n// </ResourceDictionary.ThemeDictionaries>`}
            example={
              <div className={`resources-themed-container ${isDark ? 'dark-themed' : ''}`}>
                <WinTextBlock className="resources-theme-label" Text={isDark ? 'Dark theme' : 'Light theme'} />
                <div className="resources-theme-swatch" style={{ background: isDark ? '#333333' : '#EEEEEE' }} />
              </div>
            }
          />
          <WinTextBlock className="resources-more">
            <span className="resources-more-text">{t('sample.xamlresources.more-colors-prefix')}</span>{' '}
            <Link to="/colors" className="resources-link">
              {t('text.colors')}
            </Link>
          </WinTextBlock>
        </div>
      </div>
    </WinScrollViewer>
  )
}
