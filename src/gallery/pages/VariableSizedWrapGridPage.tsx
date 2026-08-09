import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinRadioButtons from '../../components/WinRadioButtons'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinVariableSizedWrapGrid from '../../components/WinVariableSizedWrapGrid'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const orientationItems = ['Horizontal', 'Vertical']

export default function VariableSizedWrapGridPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('variablesizedwrapgrid')
  const [orientationIndex, setOrientationIndex] = useState(1)
  const orientation = orientationItems[orientationIndex] ?? 'Vertical'

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.variablesizedwrapgrid')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.variablesizedwrapgrid-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.variablesizedwrapgrid.control')}
            react={`<WinVariableSizedWrapGrid\n  Width={400} ItemHeight={44} ItemWidth={44}\n  MaximumRowsOrColumns={3}\n  Orientation="${orientation}">\n  <div className="grid-item red" />\n  <div className="grid-item blue" style={{ gridRow: 'span 2' }} />\n  <div className="grid-item green" style={{ gridColumn: 'span 2' }} />\n  <div className="grid-item yellow" style={{ gridColumn: 'span 2', gridRow: 'span 2' }} />\n</WinVariableSizedWrapGrid>`}
            example={
              <WinVariableSizedWrapGrid
                Width={400}
                ItemHeight={44}
                ItemWidth={44}
                MaximumRowsOrColumns={3}
                Orientation={orientation}
              >
                <div className="vswg-item red" />
                <div className="vswg-item blue" style={{ gridRow: 'span 2' }} />
                <div className="vswg-item green" style={{ gridColumn: 'span 2' }} />
                <div className="vswg-item yellow" style={{ gridColumn: 'span 2', gridRow: 'span 2' }} />
              </WinVariableSizedWrapGrid>
            }
            options={
              <WinRadioButtons
                Header="Orientation"
                ItemsSource={orientationItems}
                SelectedIndex={orientationIndex}
                onSelectedIndexChange={setOrientationIndex}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
