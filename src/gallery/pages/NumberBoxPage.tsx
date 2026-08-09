import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinNumberBox from '../../components/WinNumberBox'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function NumberBoxPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('numberbox')
  const [value, setValue] = useState(1)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.numberbox')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.a-numberbox-that-evaluates-expressions')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-numberbox-that-evaluates-expressions')}
            react={`<WinNumberBox Value={value} SpinButtonPlacementMode="Inline" />`}
            example={
              <WinNumberBox
                Header="Enter expression"
                Value={value}
                Minimum={0}
                Maximum={100}
                SpinButtonPlacementMode="Inline"
                Width={280}
                onValueChange={(v) => {
                  if (Number.isFinite(v)) setValue(v)
                }}
              />
            }
            options={<WinTextBlock Text={String(value)} />}
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
