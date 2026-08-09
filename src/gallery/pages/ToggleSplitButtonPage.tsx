import { useState } from 'react'
import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinTextBox from '../../components/WinTextBox'
import WinToggleSplitButton from '../../components/WinToggleSplitButton'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function ToggleSplitButtonPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('togglesplitbutton')
  const [checked, setChecked] = useState(false)
  const [listType, setListType] = useState<'List' | 'Bullets'>('List')
  const [richText, setRichText] = useState('Lorem ipsum dolor sit amet\nTempor commodo ullamcorper')
  const listGlyph = '\uE14C'
  const bulletsGlyph = '\uE133'
  const icon = listType === 'List' ? listGlyph : bulletsGlyph

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.togglesplitbutton')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.a-button-that-can-be-toggled-on-off-with-additio')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.togglesplitbutton.bullet-list')}
            react={`<WinToggleSplitButton IsChecked={checked} onIsCheckedChange={setChecked} />`}
            example={
              <WinToggleSplitButton
                Theme={pageTheme}
                IsChecked={checked}
                onIsCheckedChange={setChecked}
                flyout={(close) => (
                  <div style={{ display: 'flex', gap: 4, padding: 4 }}>
                    <WinButton
                      Padding="4"
                      MinWidth={0}
                      MinHeight={0}
                      onClick={() => {
                        setListType('List')
                        setChecked(true)
                        close()
                      }}
                    >
                      <span className="icon" style={{ fontFamily: 'Segoe Fluent Icons' }}>
                        {listGlyph}
                      </span>
                    </WinButton>
                    <WinButton
                      Padding="4"
                      MinWidth={0}
                      MinHeight={0}
                      onClick={() => {
                        setListType('Bullets')
                        setChecked(true)
                        close()
                      }}
                    >
                      <span className="icon" style={{ fontFamily: 'Segoe Fluent Icons' }}>
                        {bulletsGlyph}
                      </span>
                    </WinButton>
                  </div>
                )}
              >
                <span className="icon" style={{ fontFamily: 'Segoe Fluent Icons' }}>
                  {icon}
                </span>
              </WinToggleSplitButton>
            }
            options={
              <WinTextBox
                Text={richText}
                AcceptsReturn
                Width={240}
                onTextChange={setRichText}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
