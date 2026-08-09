import { useMemo, useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinTextBox from '../../components/WinTextBox'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

type IconEntry = { name: string; code: string; tags: string[]; symbolName: string | null }

const sampleIcons: IconEntry[] = [
  { name: 'GlobalNavButton', code: 'E700', tags: ['menu', 'hamburger'], symbolName: null },
  { name: 'Wifi', code: 'E701', tags: ['wireless', 'connect'], symbolName: null },
  { name: 'Bluetooth', code: 'E702', tags: ['device'], symbolName: null },
  { name: 'Settings', code: 'E713', tags: ['gear', 'config'], symbolName: 'Setting' },
  { name: 'Home', code: 'E80F', tags: ['house', 'main'], symbolName: 'Home' },
  { name: 'Search', code: 'E721', tags: ['find', 'magnify'], symbolName: 'Find' },
  { name: 'Camera', code: 'E722', tags: ['photo', 'video'], symbolName: 'Camera' },
  { name: 'Delete', code: 'E74D', tags: ['remove', 'trash'], symbolName: 'Delete' },
  { name: 'Edit', code: 'E70F', tags: ['pencil', 'modify'], symbolName: 'Edit' },
  { name: 'Favorite', code: 'E734', tags: ['star', 'like'], symbolName: 'Favorite' },
  { name: 'Share', code: 'E72D', tags: ['send', 'export'], symbolName: 'Share' },
  { name: 'Save', code: 'E74E', tags: ['disk', 'store'], symbolName: 'Save' },
  { name: 'Refresh', code: 'E72C', tags: ['sync', 'reload'], symbolName: 'Refresh' },
  { name: 'Play', code: 'E768', tags: ['start', 'media'], symbolName: 'Play' },
  { name: 'Pause', code: 'E769', tags: ['stop', 'media'], symbolName: 'Pause' },
  { name: 'Accept', code: 'E8FB', tags: ['check', 'confirm'], symbolName: 'Accept' },
  { name: 'Cancel', code: 'E711', tags: ['close', 'x'], symbolName: 'Cancel' },
  { name: 'Mail', code: 'E715', tags: ['email', 'message'], symbolName: 'Mail' },
  { name: 'Calendar', code: 'E787', tags: ['date', 'schedule'], symbolName: 'Calendar' },
  { name: 'Clock', code: 'E823', tags: ['time', 'alarm'], symbolName: 'Clock' },
  { name: 'Folder', code: 'E8B7', tags: ['directory', 'files'], symbolName: 'Folder' },
  { name: 'Help', code: 'E897', tags: ['question', 'info'], symbolName: 'Help' }
]

export default function IconographyPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('iconography')
  const [searchText, setSearchText] = useState('')
  const [selectedName, setSelectedName] = useState(sampleIcons[0].name)

  const filtered = useMemo(() => {
    const query = searchText.trim().toLowerCase()
    if (!query) return sampleIcons
    return sampleIcons.filter(
      (icon) =>
        icon.name.toLowerCase().includes(query) ||
        icon.code.toLowerCase().includes(query) ||
        icon.tags.some((tag) => tag.toLowerCase().includes(query))
    )
  }, [searchText])

  const selected = sampleIcons.find((icon) => icon.name === selectedName) ?? sampleIcons[0]
  const glyph = String.fromCodePoint(Number.parseInt(selected.code, 16))

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.iconography')} />
          <WinTextBlock className="page-description" Text={t('text.iconography-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.iconography.browse')}
            react={`<FontIcon Glyph="\\u${selected.code}" />\n// Symbol: ${selected.symbolName ?? 'None'}\n// Tags: ${selected.tags.join(', ')}`}
            example={
              <div className="iconography-layout">
                <div className="iconography-grid">
                  {filtered.map((icon) => (
                    <button
                      key={icon.code}
                      type="button"
                      className={`iconography-card ${icon.name === selectedName ? 'is-selected' : ''}`}
                      onClick={() => setSelectedName(icon.name)}
                    >
                      <span className="iconography-glyph">{String.fromCodePoint(Number.parseInt(icon.code, 16))}</span>
                      <span className="iconography-name">{icon.name}</span>
                    </button>
                  ))}
                  {filtered.length === 0 ? (
                    <WinTextBlock Text={t('text.no-results-found')} />
                  ) : null}
                </div>
                <div className="iconography-detail">
                  <div className="iconography-preview">
                    <span className="iconography-preview-glyph">{glyph}</span>
                  </div>
                  <div className="iconography-detail-row">
                    <span className="iconography-detail-label">Icon name</span>
                    <code className="iconography-code">{selected.name}</code>
                  </div>
                  <div className="iconography-detail-row">
                    <span className="iconography-detail-label">Code glyph</span>
                    <code className="iconography-code">&#92;u{selected.code}</code>
                  </div>
                  <div className="iconography-detail-row">
                    <span className="iconography-detail-label">FontIcon XAML</span>
                    <code className="iconography-code">{`<FontIcon Glyph="&#x${selected.code};" />`}</code>
                  </div>
                  {selected.symbolName ? (
                    <div className="iconography-detail-row">
                      <span className="iconography-detail-label">SymbolIcon</span>
                      <code className="iconography-code">{`<SymbolIcon Symbol="${selected.symbolName}" />`}</code>
                    </div>
                  ) : null}
                </div>
              </div>
            }
            options={
              <WinTextBox
                Text={searchText}
                PlaceholderText={t('sample.iconography.search-placeholder')}
                onTextChange={setSearchText}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
