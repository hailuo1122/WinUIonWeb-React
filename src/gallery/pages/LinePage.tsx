import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSlider from '../../components/WinSlider'
import WinTextBlock from '../../components/WinTextBlock'
import WinToggleSwitch from '../../components/WinToggleSwitch'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function LinePage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('line')
  const [lineX1, setLineX1] = useState(0)
  const [lineY1, setLineY1] = useState(0)
  const [lineX2, setLineX2] = useState(200)
  const [lineY2, setLineY2] = useState(0)
  const [lineThickness, setLineThickness] = useState(5)
  const [showPolylinePoints, setShowPolylinePoints] = useState(false)
  const [polylineThickness, setPolylineThickness] = useState(2)
  const [showPathPoints, setShowPathPoints] = useState(false)
  const [pathThickness, setPathThickness] = useState(2)
  const [ellipseRadiusX, setEllipseRadiusX] = useState(30)
  const [ellipseRadiusY, setEllipseRadiusY] = useState(30)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.line')} />
          <WinTextBlock className="page-description" Text={t('text.line-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText="Line"
            react={`<svg width={320} height={200}>\n  <line x1={${lineX1}} y1={${lineY1}} x2={${lineX2}} y2={${lineY2}}\n    strokeWidth={${lineThickness}} stroke="SteelBlue" transform="translate(0, 50)" />\n</svg>`}
            example={
              <svg width={320} height={200} style={{ background: 'transparent' }}>
                <line
                  x1={lineX1}
                  y1={lineY1}
                  x2={lineX2}
                  y2={lineY2}
                  strokeWidth={lineThickness}
                  stroke="SteelBlue"
                  transform="translate(0, 50)"
                />
              </svg>
            }
            options={
              <div className="line-options">
                <WinSlider Header="Start point X" Value={lineX1} Minimum={0} Maximum={100} StepFrequency={0.5} onValueChange={setLineX1} />
                <WinSlider Header="Start point Y" Value={lineY1} Minimum={0} Maximum={100} StepFrequency={0.5} onValueChange={setLineY1} />
                <WinSlider Header="End point X" Value={lineX2} Minimum={200} Maximum={300} StepFrequency={0.5} onValueChange={setLineX2} />
                <WinSlider Header="End point Y" Value={lineY2} Minimum={0} Maximum={100} StepFrequency={0.5} onValueChange={setLineY2} />
                <WinSlider Header="Stroke Thickness" Value={lineThickness} Minimum={5} Maximum={10} StepFrequency={0.5} onValueChange={setLineThickness} />
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText="Polyline"
            react={`<svg width={320} height={170}>\n  <polyline points="10,100 60,40 200,40 250,100"\n    fill="none" stroke="currentColor" strokeWidth={${polylineThickness}} />\n</svg>`}
            example={
              <div className="line-svg-box">
                <svg width={320} height={170} className="line-svg">
                  <polyline
                    points="10,100 60,40 200,40 250,100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={polylineThickness}
                  />
                  {showPolylinePoints ? (
                    <g fill="currentColor" fontSize={12}>
                      <text x={0} y={140}>Point #1: (10,100)</text>
                      <text x={50} y={40}>Point #2: (60,40)</text>
                      <text x={200} y={40}>Point #3: (200,40)</text>
                      <text x={240} y={140}>Point #4: (250,100)</text>
                    </g>
                  ) : null}
                </svg>
                <WinToggleSwitch
                  IsOn={showPolylinePoints}
                  Header="Show points"
                  onIsOnChange={setShowPolylinePoints}
                />
                <WinSlider Header="Stroke Thickness" Value={polylineThickness} Minimum={2} Maximum={10} StepFrequency={0.5} onValueChange={setPolylineThickness} />
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText="Path"
            react={`<svg width={420} height={200}>\n  <path d="M 10,100 C 100,25 300,250 400,75 H 200"\n    fill="none" stroke="DarkGoldenRod" strokeWidth={${pathThickness}} />\n</svg>`}
            example={
              <div className="line-svg-box">
                <svg width={420} height={200}>
                  <path
                    d="M 10,100 C 100,25 300,250 400,75 H 200"
                    fill="none"
                    stroke="DarkGoldenRod"
                    strokeWidth={pathThickness}
                  />
                  {showPathPoints ? (
                    <g fill="var(--text-primary, #1b1b1b)" fontSize={12}>
                      <text x={0} y={130}>Point #1: (10,100)</text>
                      <text x={40} y={75}>Point #2: (100,25)</text>
                      <text x={280} y={175}>Point #3: (300,250)</text>
                      <text x={360} y={60}>Point #4: (400,75)</text>
                      <text x={170} y={60}>Point #5: (200,75)</text>
                    </g>
                  ) : null}
                </svg>
                <WinToggleSwitch IsOn={showPathPoints} Header="Show points" onIsOnChange={setShowPathPoints} />
                <WinSlider Header="Stroke Thickness" Value={pathThickness} Minimum={2} Maximum={10} StepFrequency={0.5} onValueChange={setPathThickness} />
              </div>
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText="GeometryGroup"
            react={`<svg width={200} height={150}>\n  <g>\n    <line x1={10} y1={10} x2={50} y2={30} stroke="currentColor" strokeWidth={4} />\n    <ellipse cx={40} cy={70} rx={${ellipseRadiusX}} ry={${ellipseRadiusY}}\n      fill="#CCCCFF" stroke="currentColor" strokeWidth={4} />\n    <rect x={30} y={55} width={100} height={30} fill="#CCCCFF" stroke="currentColor" strokeWidth={4} />\n  </g>\n</svg>`}
            example={
              <div className="line-svg-box">
                <svg width={200} height={150} className="line-svg">
                  <line x1={10} y1={10} x2={50} y2={30} stroke="currentColor" strokeWidth={4} />
                  <ellipse cx={40} cy={70} rx={ellipseRadiusX} ry={ellipseRadiusY} fill="#CCCCFF" stroke="currentColor" strokeWidth={4} />
                  <rect x={30} y={55} width={100} height={30} fill="#CCCCFF" stroke="currentColor" strokeWidth={4} />
                </svg>
                <WinSlider Header="RadiusX" Value={ellipseRadiusX} Minimum={30} Maximum={40} StepFrequency={0.5} onValueChange={setEllipseRadiusX} />
                <WinSlider Header="RadiusY" Value={ellipseRadiusY} Minimum={30} Maximum={50} StepFrequency={0.5} onValueChange={setEllipseRadiusY} />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
