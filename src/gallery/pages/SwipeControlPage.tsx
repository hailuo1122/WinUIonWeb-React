import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinSwipeControl, { type SwipeItem } from '../../components/WinSwipeControl'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

type ListRow = { id: number; name: string }

export default function SwipeControlPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('swipecontrol')
  const [example1Output] = useState('Swipe right to reveal Accept and Flag actions')
  const [example2Output, setExample2Output] = useState('Swipe left to execute Archive action')
  const [rows, setRows] = useState<ListRow[]>([
    { id: 1, name: 'Adriana Giorgi' },
    { id: 2, name: 'Amelia Bruno' },
    { id: 3, name: 'Blake McMillan-Katsu' },
    { id: 4, name: 'Brandi Porter' },
    { id: 5, name: 'Bruce Wayne' },
    { id: 6, name: 'Clark Kent' }
  ])

  const leftRevealItems: SwipeItem[] = [
    {
      text: 'Accept',
      icon: '\uE8FB',
      background: 'var(--ctrl-strong-fill, #8a8a8a)',
      foreground: '#ffffff'
    },
    {
      text: 'Flag',
      icon: '\uE7C1',
      background: 'var(--ctrl-strong-fill, #8a8a8a)',
      foreground: '#ffffff'
    }
  ]

  const rightExecuteItems: SwipeItem[] = [
    {
      text: 'Archive',
      icon: '\uE7B8',
      mode: 'Execute',
      onInvoked: () => setExample2Output('Archive invoked')
    }
  ]

  const listLeftItems: SwipeItem[] = [
    { text: 'Reply All', icon: '\uE8C2', background: '#3e6fa7', foreground: 'white' },
    { text: 'Open', icon: '\uE8C3', background: '#ff9501', foreground: 'white' }
  ]

  const deleteItems: SwipeItem[] = [
    {
      text: 'Delete',
      icon: '\uE74D',
      background: '#c42b1c',
      mode: 'Execute',
      onInvoked: () => {
        setRows((current) => current.slice(0, current.length - 1))
      }
    }
  ]

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.swipecontrol')} />
          <WinTextBlock className="page-description" Text={t('text.swipecontrol-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.swipecontrol.right-reveal')}
            react={`<WinSwipeControl leftItems={leftRevealItems} Width={500} Height={68}>\n  <div>Swipe Right</div>\n</WinSwipeControl>`}
            example={
              <WinSwipeControl leftItems={leftRevealItems} Width={500} Height={68}>
                <span>Swipe Right</span>
              </WinSwipeControl>
            }
            options={<p className="swipe-output">{example1Output}</p>}
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.swipecontrol.left-execute')}
            react={`<WinSwipeControl rightItems={rightExecuteItems} Width={500} Height={68}>\n  <div>Swipe Left</div>\n</WinSwipeControl>`}
            example={
              <WinSwipeControl rightItems={rightExecuteItems} Width={500} Height={68}>
                <span>Swipe Left</span>
              </WinSwipeControl>
            }
            options={<p className="swipe-output">{example2Output}</p>}
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.swipecontrol.listview')}
            react={`<WinSwipeControl\n  leftItems={leftRevealItems}\n  rightItems={deleteItems}\n  Height={68}>\n  <div>{item}</div>\n</WinSwipeControl>`}
            example={
              <div className="swipe-list">
                {rows.map((row) => (
                  <WinSwipeControl key={row.id} leftItems={listLeftItems} rightItems={deleteItems} Height={68}>
                    <span className="swipe-row-name">{row.name}</span>
                  </WinSwipeControl>
                ))}
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.swipecontrol.gradient')}
            react={`<WinSwipeControl\n  rightItems={[\n    { text: 'Lock', icon: '\\uE72E', background: 'linear-gradient(...)', mode: 'Execute' }\n  ]}\n  Width={500} Height={68}>\n  <div>Swipe Left</div>\n</WinSwipeControl>`}
            example={
              <WinSwipeControl
                Width={500}
                Height={68}
                rightItems={[
                  {
                    text: 'Lock',
                    icon: '\uE72E',
                    background: 'linear-gradient(90deg, #ff8990f9 0%, #ff5b66fb 50%, #ff5c1df4 100%)',
                    mode: 'Execute'
                  }
                ]}
              >
                <span>Swipe Left</span>
              </WinSwipeControl>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
