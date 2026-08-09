import { useState } from 'react'
import WinButton from '../../components/WinButton'
import WinCheckBox from '../../components/WinCheckBox'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const pieSliceImageUrl =
  'https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets/SampleMedia/Slices.png'

export default function ButtonPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('button')
  const [disableButton1, setDisableButton1] = useState(false)
  const [control1Output, setControl1Output] = useState('')
  const [control2Output, setControl2Output] = useState('')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.button')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.the-button-control-provides-a-click-event-to-res')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            className="basic-input-example-theme"
            theme={pageTheme}
            headerText={t('text.a-simple-button-with-text-content')}
            react={`<WinButton Content="Standard XAML button" IsEnabled={!disable} onClick={...} />`}
            example={
              <WinButton
                Content={t('sample.button.standard-xaml')}
                IsEnabled={!disableButton1}
                onClick={() => setControl1Output(t('sample.you-clicked', { name: 'Button1' }))}
              />
            }
            options={
              <>
                <WinTextBlock Text={control1Output} />
                <WinCheckBox
                  IsChecked={disableButton1}
                  onIsCheckedChange={(v) => setDisableButton1(v === true)}
                >
                  <WinTextBlock Text={t('sample.button.disable')} />
                </WinCheckBox>
              </>
            }
          />

          <WinControlExample
            className="basic-input-example-theme"
            theme={pageTheme}
            headerText={t('sample.button.with-image')}
            react={`<WinButton Width={50} Height={50}><img src="..." /></WinButton>`}
            example={
              <WinButton
                Width={50}
                Height={50}
                Padding="4"
                onClick={() => setControl2Output(t('sample.you-clicked', { name: 'Button2' }))}
              >
                <img className="pie-image" src={pieSliceImageUrl} alt="Slice" />
              </WinButton>
            }
            options={<WinTextBlock Text={control2Output} />}
          />

          <WinControlExample
            className="basic-input-example-theme"
            theme={pageTheme}
            headerText={t('sample.button.built-in-styles')}
            react={`<WinButton Style="AccentButtonStyle" />\n<WinButton Style="SubtleButtonStyle" />`}
            example={
              <div className="horizontal-stack">
                <WinButton
                  Content={t('sample.button.accent-style')}
                  Style="{StaticResource AccentButtonStyle}"
                />
                <WinButton
                  Content={t('sample.button.subtle-style')}
                  Style="{StaticResource SubtleButtonStyle}"
                />
              </div>
            }
          />

          <WinControlExample
            className="basic-input-example-theme"
            theme={pageTheme}
            headerText={t('sample.button.wrapping')}
            react={`<WinButton HorizontalAlignment="Stretch"><WinTextBlock Text="..." /></WinButton>`}
            example={
              <div className="vertical-stack stretch-stack">
                <WinTextBlock className="button-wrapping-note" Text={t('sample.button.wrapping-note-1')} TextWrapping="Wrap" />
                <WinTextBlock className="button-wrapping-note" Text={t('sample.button.wrapping-note-2')} TextWrapping="Wrap" />
                <WinButton className="stretch-button" HorizontalAlignment="Stretch">
                  <WinTextBlock Text={t('sample.button.long-text-1')} />
                </WinButton>
                <WinButton className="stretch-button" HorizontalAlignment="Stretch">
                  <WinTextBlock Text={t('sample.button.long-text-2')} />
                </WinButton>
                <WinTextBlock className="button-wrapping-note" Text={t('sample.button.wrapping-note-3')} />
                <div className="horizontal-stack centered-stack">
                  <WinButton MaxWidth={240}>
                    <WinTextBlock Text={t('sample.button.long-text-1-wrapping')} TextWrapping="WrapWholeWords" />
                  </WinButton>
                  <WinButton MaxWidth={240}>
                    <WinTextBlock Text={t('sample.button.long-text-2-wrapping')} TextWrapping="WrapWholeWords" />
                  </WinButton>
                </div>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
