import { useState } from 'react'
import WinCheckBox from '../../components/WinCheckBox'
import WinColorPicker from '../../components/WinColorPicker'
import WinControlExample from '../../components/WinControlExample'
import WinRadioButton from '../../components/WinRadioButton'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function ColorPickerPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('colorpicker')
  const [color, setColor] = useState('#0067C0')
  const [isMoreButtonVisible, setIsMoreButtonVisible] = useState(false)
  const [isColorSliderVisible, setIsColorSliderVisible] = useState(true)
  const [isColorChannelTextInputVisible, setIsColorChannelTextInputVisible] = useState(true)
  const [isHexInputVisible, setIsHexInputVisible] = useState(true)
  const [isAlphaEnabled, setIsAlphaEnabled] = useState(false)
  const [isAlphaSliderVisible, setIsAlphaSliderVisible] = useState(true)
  const [isAlphaTextInputVisible, setIsAlphaTextInputVisible] = useState(true)
  const [colorSpectrumShape, setColorSpectrumShape] = useState<'Box' | 'Ring'>('Box')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.colorpicker')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.a-control-that-lets-users-pick-a-color-from-a-sp')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.colorpicker.properties')}
            react={`<WinColorPicker Color="${color}" ColorSpectrumShape="${colorSpectrumShape}" />`}
            example={
              <WinColorPicker
                Color={color}
                ColorSpectrumShape={colorSpectrumShape}
                IsMoreButtonVisible={isMoreButtonVisible}
                IsColorSliderVisible={isColorSliderVisible}
                IsColorChannelTextInputVisible={isColorChannelTextInputVisible}
                IsHexInputVisible={isHexInputVisible}
                IsAlphaEnabled={isAlphaEnabled}
                IsAlphaSliderVisible={isAlphaSliderVisible}
                IsAlphaTextInputVisible={isAlphaTextInputVisible}
                onColorChange={setColor}
              />
            }
            options={
              <div className="vertical-stack" style={{ gap: 8, width: 250 }}>
                <WinCheckBox IsChecked={isMoreButtonVisible} onIsCheckedChange={(v) => setIsMoreButtonVisible(v === true)}>
                  IsMoreButtonVisible
                </WinCheckBox>
                <WinCheckBox IsChecked={isColorSliderVisible} onIsCheckedChange={(v) => setIsColorSliderVisible(v === true)}>
                  IsColorSliderVisible
                </WinCheckBox>
                <WinCheckBox
                  IsChecked={isColorChannelTextInputVisible}
                  onIsCheckedChange={(v) => setIsColorChannelTextInputVisible(v === true)}
                >
                  IsColorChannelTextInputVisible
                </WinCheckBox>
                <WinCheckBox IsChecked={isHexInputVisible} onIsCheckedChange={(v) => setIsHexInputVisible(v === true)}>
                  IsHexInputVisible
                </WinCheckBox>
                <WinCheckBox IsChecked={isAlphaEnabled} onIsCheckedChange={(v) => setIsAlphaEnabled(v === true)}>
                  {t('sample.alpha-enabled')}
                </WinCheckBox>
                <WinCheckBox
                  IsChecked={isAlphaSliderVisible}
                  IsEnabled={isAlphaEnabled}
                  onIsCheckedChange={(v) => setIsAlphaSliderVisible(v === true)}
                >
                  IsAlphaSliderVisible
                </WinCheckBox>
                <WinCheckBox
                  IsChecked={isAlphaTextInputVisible}
                  IsEnabled={isAlphaEnabled}
                  onIsCheckedChange={(v) => setIsAlphaTextInputVisible(v === true)}
                >
                  IsAlphaTextInputVisible
                </WinCheckBox>
                <div className="vertical-stack" style={{ gap: 8, marginTop: 4 }}>
                  <WinTextBlock Text={t('sample.colorspectrum-shape')} FontWeight={600} />
                  <WinRadioButton
                    GroupName="spectrum-shape"
                    Content={t('sample.box')}
                    IsChecked={colorSpectrumShape === 'Box'}
                    onIsCheckedChange={(checked) => {
                      if (checked) setColorSpectrumShape('Box')
                    }}
                  />
                  <WinRadioButton
                    GroupName="spectrum-shape"
                    Content={t('sample.ring')}
                    IsChecked={colorSpectrumShape === 'Ring'}
                    onIsCheckedChange={(checked) => {
                      if (checked) setColorSpectrumShape('Ring')
                    }}
                  />
                </div>
                <div className="vertical-stack" style={{ gap: 12, marginTop: 12 }}>
                  <WinTextBlock Text={t('sample.colorpicker.applied-rectangle')} />
                  <div
                    style={{
                      height: 100,
                      borderRadius: 4,
                      border: '1px solid var(--ctrl-border)',
                      background: color
                    }}
                  />
                </div>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
