import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function StylePage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('xamlstyles')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.xamlstyles')} />
          <WinTextBlock className="page-description" Text={t('text.xamlstyles-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <div className="style-intro">
            <WinTextBlock Text={t('text.xamlstyles-intro')} TextWrapping="WrapWholeWords" />
          </div>
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.xamlstyles.creating')}
            xaml={`<StackPanel.Resources>\n    <Style x:Key="CustomButtonStyle" TargetType="Button">\n        <Setter Property="Background" Value="{ThemeResource AccentFillColorDefaultBrush}" />\n        <Setter Property="MinWidth" Value="200" />\n    </Style>\n</StackPanel.Resources>\n<Button Content="Default button" />\n<Button Content="Styled button" Style="{StaticResource CustomButtonStyle}" />\n<Button Content="Styled button (overridden)"\n        Style="{StaticResource CustomButtonStyle}"\n        Background="{ThemeResource SystemFillColorCriticalBackgroundBrush}" />`}
            example={
              <div className="style-example-layout">
                <WinButton>Default button</WinButton>
                <WinButton className="styled-button">Styled button</WinButton>
                <WinButton className="styled-button override-bg">Styled button (overridden)</WinButton>
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.xamlstyles.implicit')}
            xaml={`<StackPanel.Resources>\n    <Style TargetType="TextBlock">\n        <Setter Property="FontSize" Value="16" />\n        <Setter Property="FontFamily" Value="Consolas" />\n        <Setter Property="FontWeight" Value="Bold" />\n    </Style>\n</StackPanel.Resources>\n<TextBlock Text="This style is applied automatically!" />\n<TextBlock Text="No need to set a key." />`}
            example={
              <div className="style-implicit-demo">
                <p className="style-implicit-text">This style is applied automatically!</p>
                <p className="style-implicit-text">No need to set a key.</p>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
