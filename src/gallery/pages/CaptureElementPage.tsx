import { useRef, useState } from 'react'
import WinButton from '../../components/WinButton'
import WinCaptureElement, { type WinCaptureElementHandle } from '../../components/WinCaptureElement'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinToggleSwitch from '../../components/WinToggleSwitch'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function CaptureElementPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('captureelement')
  const captureRef = useRef<WinCaptureElementHandle>(null)
  const [mirrorPreview, setMirrorPreview] = useState(false)
  const [captured, setCaptured] = useState(false)
  const [captureError, setCaptureError] = useState('')

  const onMirrorChanged = (value: boolean) => {
    setMirrorPreview(value)
    captureRef.current?.SetMirrorPreview(value)
  }

  const capturePhoto = () => {
    captureRef.current?.CapturePhoto()
    setCaptured(true)
  }

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.capture-element-camera-preview')} />
          <WinTextBlock className="page-description" Text={t('text.capture-element-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.capture.preview')}
            react={`<WinCaptureElement ref={captureRef} />\n\n// StartCaptureElement() on mount; SetMirrorPreview(mirror) to flip;\n// CapturePhoto() snaps the current frame.`}
            example={
              <div className="capture-stack">
                <WinCaptureElement
                  ref={captureRef}
                  onError={(message) => setCaptureError(message)}
                />
                {captureError ? (
                  <WinTextBlock className="capture-error" Text={t('text.camera-unavailable-hint')} TextWrapping="WrapWholeWords" />
                ) : null}
                {captured ? <WinTextBlock Text={t('text.captured')} /> : null}
              </div>
            }
            options={
              <div className="capture-options">
                <WinToggleSwitch
                  IsOn={mirrorPreview}
                  Header={t('sample.capture.mirror-preview')}
                  onIsOnChange={onMirrorChanged}
                />
                <WinButton onClick={capturePhoto}>
                  <WinTextBlock Text={t('sample.capture.capture-photo')} />
                </WinButton>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
