import { useState } from 'react'
import WinCheckBox from '../../components/WinCheckBox'
import WinControlExample from '../../components/WinControlExample'
import WinNavigationView, { type NavMenuItem } from '../../components/WinNavigationView'
import WinRadioButton from '../../components/WinRadioButton'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinStackPanel from '../../components/WinStackPanel'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const menuItem = (number: number, icon = '') => ({
  Content: `Item ${number}`,
  Icon: icon,
  Tag: `SamplePage${number}`
})

export default function NavigationViewPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('navigationview')
  const [defaultTag, setDefaultTag] = useState('SamplePage1')
  const [topTag, setTopTag] = useState('SamplePage1')
  const [apiTag, setApiTag] = useState('SamplePage1')
  const [apiPaneMode, setApiPaneMode] = useState<'Left' | 'Top'>('Left')
  const [apiHeader, setApiHeader] = useState(t('sample.navigationview.header-value'))
  const [apiAlwaysShowHeader, setApiAlwaysShowHeader] = useState(true)
  const [apiSettingsVisible, setApiSettingsVisible] = useState(true)
  const [apiBackVisible, setApiBackVisible] = useState(true)
  const [apiBackEnabled, setApiBackEnabled] = useState(false)

  const defaultMenuItems: NavMenuItem[] = [
    menuItem(1, '\uE768'),
    menuItem(2, '\uE74E'),
    menuItem(3, '\uE72C'),
    menuItem(4, '\uE896')
  ]
  const topMenuItems: NavMenuItem[] = [menuItem(1), menuItem(2), menuItem(3), menuItem(4)]
  const apiMenuItems: NavMenuItem[] = [menuItem(1, '\uE768'), menuItem(2, '\uE74E'), menuItem(3, '\uE72C')]

  const pageTitle = (tag: string) =>
    tag === 'SampleSettingsPage'
      ? t('sample.navigationview.settings-page')
      : t('sample.navigationview.sample-page', {
          number: tag.match(/(\d+)$/)?.[1] || 1
        })

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.navigationview')} />
          <WinTextBlock className="page-description" Text={t('text.navigationview-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.navigationview.default-header')}
            react={`<WinNavigationView\n  PaneDisplayMode="Auto"\n  SelectedItem={selectedItem}\n  MenuItems={menuItems}\n  Header={header}>\n  <WinNavigationViewSamplePage Page={page} />\n</WinNavigationView>`}
            example={
              <WinNavigationView
                className="nav-view-sample"
                SelectedItem={defaultMenuItems.find((m) => m.Tag === defaultTag) ?? null}
                MenuItems={defaultMenuItems}
                Header={pageTitle(defaultTag)}
                AlwaysShowHeader
                PaneDisplayMode="Auto"
                onItemInvoked={(item) => setDefaultTag(item.Tag)}
                onSettingsInvoked={() => setDefaultTag('SampleSettingsPage')}
              >
                <NavigationViewSamplePage title={pageTitle(defaultTag)} />
              </WinNavigationView>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.navigationview.top-header')}
            react={`<WinNavigationView\n  PaneDisplayMode="Top"\n  SelectedItem={selectedItem}\n  MenuItems={menuItems}\n  Header="Sample page" />`}
            example={
              <WinNavigationView
                className="nav-view-sample"
                SelectedItem={topMenuItems.find((m) => m.Tag === topTag) ?? null}
                MenuItems={topMenuItems}
                Header={pageTitle(topTag)}
                AlwaysShowHeader
                PaneDisplayMode="Top"
                onItemInvoked={(item) => setTopTag(item.Tag)}
              >
                <NavigationViewSamplePage title={pageTitle(topTag)} />
              </WinNavigationView>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.navigationview.api-header')}
            react={`<WinNavigationView\n  PaneDisplayMode="Left"\n  IsSettingsVisible\n  IsBackButtonVisible\n  IsBackEnabled\n  AlwaysShowHeader\n  Header={header} />`}
            example={
              <WinNavigationView
                className="nav-view-sample nav-view-api"
                SelectedItem={apiMenuItems.find((m) => m.Tag === apiTag) ?? null}
                MenuItems={apiMenuItems}
                Header={apiHeader}
                AlwaysShowHeader={apiAlwaysShowHeader}
                IsSettingsVisible={apiSettingsVisible}
                IsBackButtonVisible={apiBackVisible ? 'Visible' : 'Collapsed'}
                IsBackEnabled={apiBackEnabled}
                PaneDisplayMode={apiPaneMode}
                onItemInvoked={(item) => setApiTag(item.Tag)}
                onSettingsInvoked={() => setApiTag('SampleSettingsPage')}
              >
                <NavigationViewSamplePage title={pageTitle(apiTag)} />
              </WinNavigationView>
            }
            options={
              <WinStackPanel className="nav-api-options">
                <WinCheckBox IsChecked={apiSettingsVisible} onIsCheckedChange={(v) => setApiSettingsVisible(v === true)}>
                  <WinTextBlock Text={t('sample.navigationview.settings-visible')} />
                </WinCheckBox>
                <WinCheckBox IsChecked={apiBackVisible} onIsCheckedChange={(v) => setApiBackVisible(v === true)}>
                  <WinTextBlock Text={t('sample.navigationview.back-visible')} />
                </WinCheckBox>
                <WinCheckBox IsChecked={apiBackEnabled} onIsCheckedChange={(v) => setApiBackEnabled(v === true)}>
                  <WinTextBlock Text={t('sample.navigationview.back-enabled')} />
                </WinCheckBox>
                <WinCheckBox IsChecked={apiAlwaysShowHeader} onIsCheckedChange={(v) => setApiAlwaysShowHeader(v === true)}>
                  <WinTextBlock Text={t('sample.navigationview.always-show-header')} />
                </WinCheckBox>
                <WinTextBlock Margin="0,12,0,0" Text={t('sample.navigationview.pane-position-property')} />
                <WinRadioButton
                  GroupName="apiPanePosition"
                  Content={t('sample.navigationview.left')}
                  IsChecked={apiPaneMode === 'Left'}
                  onChecked={() => setApiPaneMode('Left')}
                />
                <WinRadioButton
                  GroupName="apiPanePosition"
                  Content={t('sample.navigationview.top')}
                  IsChecked={apiPaneMode === 'Top'}
                  onChecked={() => setApiPaneMode('Top')}
                />
              </WinStackPanel>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}

function NavigationViewSamplePage({ title }: { title: string }) {
  const { t } = useI18n()
  return (
    <div className="nav-sample-page">
      <WinTextBlock Text={title} FontSize={20} FontWeight={600} />
      <WinTextBlock Text={t('sample.navigationview.sample-page-description')} TextWrapping="WrapWholeWords" />
    </div>
  )
}
