import { useMemo, useRef } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinGridView from '../../components/WinGridView'
import WinListView from '../../components/WinListView'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSemanticZoom, { type WinSemanticZoomHandle } from '../../components/WinSemanticZoom'
import WinStackPanel from '../../components/WinStackPanel'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n, type I18nValues } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

type Item = { Title: string; Subtitle: string }
type Group = { Title: string; Items: Item[] }

const groups: Group[] = [
  {
    Title: 'Menus & toolbars',
    Items: [
      { Title: 'CommandBar', Subtitle: 'A toolbar for app commands.' },
      { Title: 'CommandBarFlyout', Subtitle: 'A mini-toolbar of proactive commands.' },
      { Title: 'MenuBar', Subtitle: 'A classic menu system.' },
      { Title: 'MenuFlyout', Subtitle: 'A contextual list of commands.' },
      { Title: 'SwipeControl', Subtitle: 'Touch gestures for quick actions.' }
    ]
  },
  {
    Title: 'Collections',
    Items: [
      { Title: 'GridView', Subtitle: 'Items in rows and columns.' },
      { Title: 'ItemsRepeater', Subtitle: 'Flexible data-driven layouts.' },
      { Title: 'ItemsView', Subtitle: 'Collection with various layouts.' },
      { Title: 'ListView', Subtitle: 'Items in a vertical list.' }
    ]
  },
  {
    Title: 'Basic input',
    Items: [
      { Title: 'Button', Subtitle: 'Responds to user input.' },
      { Title: 'ComboBox', Subtitle: 'A drop-down list of items.' },
      { Title: 'Slider', Subtitle: 'Select from a range of values.' },
      { Title: 'ToggleSwitch', Subtitle: 'On/off toggle.' }
    ]
  },
  {
    Title: 'Layout',
    Items: [
      { Title: 'Grid', Subtitle: 'Rows and columns layout.' },
      { Title: 'StackPanel', Subtitle: 'Single line of children.' },
      { Title: 'VariableSizedWrapGrid', Subtitle: 'Wrapping grid with spans.' },
      { Title: 'Viewbox', Subtitle: 'Scales content to fit.' }
    ]
  }
]

export default function SemanticZoomPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('semanticzoom')
  const semanticZoomRef = useRef<WinSemanticZoomHandle>(null)

  const flatItems = useMemo(
    () => groups.flatMap((group) => group.Items.map((item) => ({ ...item, GroupTitle: group.Title }))),
    []
  )

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.semanticzoom')} />
          <WinTextBlock className="page-description" Text={t('text.semanticzoom-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.semanticzoom.simple')}
            react={`<WinSemanticZoom ref={semanticZoomRef} Height={500}>\n  <zoomedInView><WinGridView ... /></zoomedInView>\n  <zoomedOutView><WinListView ... /></zoomedOutView>\n</WinSemanticZoom>`}
            example={
              <WinSemanticZoom
                ref={semanticZoomRef}
                Height={500}
                zoomedInView={<WinSemanticZoomZoomedIn items={flatItems} t={t} />}
                zoomedOutView={
                  <WinSemanticZoomZoomedOut
                    groups={groups}
                    onGroupClick={() => semanticZoomRef.current?.ToggleActiveView()}
                    t={t}
                  />
                }
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}

function WinSemanticZoomZoomedIn({
  items,
  t
}: {
  items: (Item & { GroupTitle: string })[]
  t: (key: string, values?: I18nValues) => string
}) {
  return (
    <WinGridView
      className="semantic-zoomed-in-grid"
      ItemsSource={items}
      SelectionMode="None"
      IsItemClickEnabled={false}
      renderItem={(item) => (
        <WinStackPanel style={{ minWidth: 200 }} Margin="12,6,12,6">
          <WinTextBlock className="semantic-zoomed-in-title" Text={item.Title} />
          <WinTextBlock
            className="semantic-zoomed-in-subtitle"
            Text={item.Subtitle}
            TextWrapping="Wrap"
            style={{ width: 300 }}
          />
        </WinStackPanel>
      )}
    />
  )
}

function WinSemanticZoomZoomedOut({
  groups: groupList,
  onGroupClick,
  t
}: {
  groups: Group[]
  onGroupClick: () => void
  t: (key: string, values?: I18nValues) => string
}) {
  void t
  return (
    <WinListView
      className="semantic-zoomed-out-list"
      ItemsSource={groupList}
      IsItemClickEnabled
      SelectionMode="None"
      onItemClick={onGroupClick}
      renderItem={(group) => <WinTextBlock className="semantic-zoomed-out-title" Text={group.Title} TextWrapping="Wrap" />}
    />
  )
}
