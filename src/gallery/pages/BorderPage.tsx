import { useMemo, useState } from 'react'
import WinBorder from '../../components/WinBorder'
import WinControlExample from '../../components/WinControlExample'
import WinRadioButton from '../../components/WinRadioButton'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSlider from '../../components/WinSlider'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const bgMap: Record<string, string> = {
  Green: '#00FF00',
  Yellow: '#FFFF00',
  Blue: '#0000FF',
  White: '#FFFFFF'
}
const brushMap: Record<string, string> = {
  Green: '#006400',
  Yellow: '#FFD700',
  Blue: '#00008B',
  White: '#FFFFFF'
}

export default function BorderPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('border')
  const [borderThickness, setBorderThickness] = useState(2)
  const [selectedBackground, setSelectedBackground] = useState('White')
  const [selectedBorderBrush, setSelectedBorderBrush] = useState('Yellow')

  const background = bgMap[selectedBackground] ?? '#FFFFFF'
  const borderBrush = brushMap[selectedBorderBrush] ?? '#FFD700'
  const colors = useMemo(() => ['Green', 'Yellow', 'Blue', 'White'], [])

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.border')} />
          <WinTextBlock
            className="page-description"
            Text="A Border is a container control that draws a border, background, or both, around another object."
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText="A Border around a TextBlock."
            react={`<WinBorder BorderThickness={${borderThickness}} BorderBrush="${borderBrush}" Background="${background}" />`}
            example={
              <WinBorder
                BorderThickness={borderThickness}
                BorderBrush={borderBrush}
                Background={background}
                Padding="8,5"
              >
                <WinTextBlock Text="Text inside a border" FontSize={18} Foreground="black" />
              </WinBorder>
            }
            options={
              <div className="vertical-stack" style={{ gap: 16 }}>
                <WinSlider
                  Header="BorderThickness"
                  Value={borderThickness}
                  Minimum={0}
                  Maximum={10}
                  StepFrequency={1}
                  onValueChange={setBorderThickness}
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div className="vertical-stack" style={{ gap: 4 }}>
                    <WinTextBlock Text="Background" FontWeight={600} />
                    {colors.map((color) => (
                      <WinRadioButton
                        key={`bg-${color}`}
                        GroupName="border-bg"
                        Content={color}
                        IsChecked={selectedBackground === color}
                        onIsCheckedChange={(checked) => {
                          if (checked) setSelectedBackground(color)
                        }}
                      />
                    ))}
                  </div>
                  <div className="vertical-stack" style={{ gap: 4 }}>
                    <WinTextBlock Text="BorderBrush" FontWeight={600} />
                    {colors.map((color) => (
                      <WinRadioButton
                        key={`brush-${color}`}
                        GroupName="border-brush"
                        Content={color}
                        IsChecked={selectedBorderBrush === color}
                        onIsCheckedChange={(checked) => {
                          if (checked) setSelectedBorderBrush(color)
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
