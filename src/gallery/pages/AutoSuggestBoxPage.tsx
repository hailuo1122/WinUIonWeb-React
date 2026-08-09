import { useMemo, useState } from 'react'
import WinAutoSuggestBox, { type SuggestItem } from '../../components/WinAutoSuggestBox'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const cats = [
  'Abyssinian',
  'Aegean',
  'American Bobtail',
  'American Curl',
  'American Shorthair',
  'Bengal',
  'Birman',
  'British Shorthair',
  'Burmese',
  'Maine Coon',
  'Persian',
  'Ragdoll',
  'Russian Blue',
  'Siamese',
  'Sphynx'
]

export default function AutoSuggestBoxPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('autosuggestbox')
  const [catText, setCatText] = useState('')
  const [chosenCat, setChosenCat] = useState('')
  const [controlText, setControlText] = useState('')
  const [selectedControl, setSelectedControl] = useState<SuggestItem | null>(null)

  const controls = useMemo(
    () => [
      { title: 'AutoSuggestBox', tag: 'autosuggestbox' },
      { title: 'Button', tag: 'button' },
      { title: 'CheckBox', tag: 'checkbox' },
      { title: 'ComboBox', tag: 'combobox' },
      { title: 'ListBox', tag: 'listbox' },
      { title: 'Slider', tag: 'slider' },
      { title: 'ToggleSwitch', tag: 'toggleswitch' }
    ],
    []
  )

  const catSuggestions = useMemo<SuggestItem[]>(() => {
    const q = catText.trim().toLowerCase()
    if (!q) return []
    const matched = cats.filter((c) => c.toLowerCase().includes(q)).map((c) => ({ title: c, tag: c }))
    return matched.length ? matched : [{ title: t('text.no-results-found'), noResults: true }]
  }, [catText, t])

  const controlSuggestions = useMemo<SuggestItem[]>(() => {
    const q = controlText.trim().toLowerCase()
    if (!q) return []
    const matched = controls.filter((c) => c.title.toLowerCase().includes(q))
    return matched.length ? matched : [{ title: t('text.no-results-found'), noResults: true }]
  }, [controlText, controls, t])

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.autosuggestbox')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.use-an-autosuggestbox-to-provide-a-list-of-sugge')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-basic-autosuggestbox')}
            react={`<WinAutoSuggestBox Text={text} ItemsSource={items} />`}
            example={
              <div className="horizontal-stack" style={{ gap: 12, alignItems: 'center' }}>
                <div style={{ width: 300 }}>
                  <WinAutoSuggestBox
                    Text={catText}
                    ItemsSource={catSuggestions}
                    PlaceholderText="Cat breed"
                    onTextChange={setCatText}
                    onQuerySubmitted={(item) => {
                      if (!item || item.noResults) return
                      setCatText(item.title)
                      setChosenCat(item.title)
                    }}
                  />
                </div>
                <WinTextBlock Text={chosenCat} />
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.autosuggestbox.search-experience')}
            react={`<WinAutoSuggestBox PlaceholderText="Type a control name" />`}
            example={
              <div style={{ display: 'grid', gap: 16, width: '100%', maxWidth: 420 }}>
                <WinAutoSuggestBox
                  Text={controlText}
                  ItemsSource={controlSuggestions}
                  PlaceholderText={t('sample.autosuggestbox.type-control-name')}
                  onTextChange={setControlText}
                  onQuerySubmitted={(item) => {
                    if (!item || item.noResults) return
                    setControlText(item.title)
                    setSelectedControl(item)
                  }}
                />
                {selectedControl ? (
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        background: 'var(--subtle-secondary)',
                        display: 'grid',
                        placeItems: 'center',
                        fontWeight: 600
                      }}
                    >
                      {selectedControl.title.slice(0, 1)}
                    </div>
                    <WinTextBlock Text={selectedControl.title} FontWeight={600} />
                  </div>
                ) : null}
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
