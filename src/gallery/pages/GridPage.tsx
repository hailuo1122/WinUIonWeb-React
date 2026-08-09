import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinGrid from '../../components/WinGrid'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSlider from '../../components/WinSlider'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function GridPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('grid')
  const [columnSpacing, setColumnSpacing] = useState(8)
  const [rowSpacing, setRowSpacing] = useState(8)
  const [redBlockColumn, setRedBlockColumn] = useState(0)
  const [redBlockRow, setRedBlockRow] = useState(0)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.grid')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.grid-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.grid.3x3')}
            react={`<WinGrid ColumnDefinitions="50,50,50" RowDefinitions="50,50,50" ColumnSpacing={${columnSpacing}} RowSpacing={${rowSpacing}} />`}
            example={
              <WinGrid
                Width={240}
                Height={160}
                Background="Gray"
                ColumnDefinitions="50, 50, 50"
                RowDefinitions="50, 50, 50"
                ColumnSpacing={columnSpacing}
                RowSpacing={rowSpacing}
              >
                <div
                  style={{
                    width: 50,
                    height: 50,
                    background: 'Red',
                    gridColumn: redBlockColumn + 1,
                    gridRow: redBlockRow + 1
                  }}
                />
                <div style={{ width: 50, height: 50, background: 'Blue', gridColumn: 1, gridRow: 2 }} />
                <div style={{ width: 50, height: 50, background: 'Green', gridColumn: 2, gridRow: 1 }} />
                <div style={{ width: 50, height: 50, background: 'Yellow', gridColumn: 2, gridRow: 2 }} />
              </WinGrid>
            }
            options={
              <WinGrid
                MinWidth={200}
                ColumnDefinitions="Auto,Auto"
                RowDefinitions="Auto,Auto,Auto,Auto"
                ColumnSpacing={12}
                RowSpacing={12}
              >
                <WinTextBlock Text="Grid" style={{ gridColumn: 1, gridRow: 1 }} />
                <div style={{ gridColumn: 1, gridRow: 2 }}>
                  <WinSlider
                    Value={columnSpacing}
                    Width={100}
                    Margin="16,0,0,0"
                    Header="ColumnSpacing"
                    Maximum={16}
                    Minimum={0}
                    StepFrequency={1}
                    TickFrequency={1}
                    TickPlacement="Outside"
                    onValueChange={setColumnSpacing}
                  />
                </div>
                <div style={{ gridColumn: 2, gridRow: 2, alignSelf: 'start' }}>
                  <WinSlider
                    Value={rowSpacing}
                    Height={100}
                    Header="RowSpacing"
                    Orientation="Vertical"
                    Maximum={16}
                    Minimum={0}
                    StepFrequency={1}
                    TickFrequency={1}
                    TickPlacement="Outside"
                    onValueChange={setRowSpacing}
                  />
                </div>
                <WinTextBlock Text="Red block" style={{ gridColumn: 1, gridRow: 3 }} />
                <div style={{ gridColumn: 1, gridRow: 4 }}>
                  <WinSlider
                    Value={redBlockColumn}
                    Width={100}
                    Margin="16,0,0,0"
                    Header="Grid.Column"
                    Maximum={2}
                    Minimum={0}
                    StepFrequency={1}
                    TickFrequency={1}
                    TickPlacement="Outside"
                    onValueChange={setRedBlockColumn}
                  />
                </div>
                <div style={{ gridColumn: 2, gridRow: 4, alignSelf: 'start' }}>
                  <WinSlider
                    Value={redBlockRow}
                    Height={100}
                    Header="Grid.Row"
                    Orientation="Vertical"
                    Maximum={2}
                    Minimum={0}
                    StepFrequency={1}
                    TickFrequency={1}
                    TickPlacement="Outside"
                    onValueChange={setRedBlockRow}
                  />
                </div>
              </WinGrid>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
