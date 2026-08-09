import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties
} from 'react'
import { cssLength } from '../utils/css'
import './WinCaptureElement.css'

export type WinCaptureElementHandle = {
  StartCaptureElement: () => Promise<void>
  StopCaptureElement: () => void
  SetMirrorPreview: (mirror: boolean) => void
  CapturePhoto: () => void
}

type Props = {
  Width?: string | number
  Height?: string | number
  className?: string
  style?: CSSProperties
  onCaptured?: (blob: Blob) => void
  onError?: (message: string) => void
}

/**
 * Simplified CaptureElement: shows a live camera preview via getUserMedia.
 * Falls back to an explanatory disabled state when the camera API is
 * unavailable or permission is denied.
 */
export const WinCaptureElement = forwardRef<WinCaptureElementHandle, Props>(
  function WinCaptureElement(
    { Width = '', Height = '', className = '', style, onCaptured, onError },
    ref
  ) {
    const videoRef = useRef<HTMLVideoElement>(null)
    const streamRef = useRef<MediaStream | null>(null)
    const [status, setStatus] = useState<string>('idle')
    const [error, setError] = useState<string>('')

    const start = async () => {
      if (error) return
      if (!navigator.mediaDevices?.getUserMedia) {
        const message = 'Camera API is not available in this browser.'
        setError(message)
        onError?.(message)
        return
      }
      try {
        setStatus('requesting')
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false
        })
        streamRef.current = stream
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          await videoRef.current.play().catch(() => undefined)
        }
        setStatus('active')
      } catch (err) {
        const message = 'Camera permission was denied.'
        setError(message)
        onError?.(message)
        void err
      }
    }

    const stop = () => {
      streamRef.current?.getTracks().forEach((track) => track.stop())
      streamRef.current = null
      if (videoRef.current) videoRef.current.srcObject = null
      setStatus('idle')
    }

    const capture = () => {
      const video = videoRef.current
      if (!video || video.readyState < 2) return
      const canvas = document.createElement('canvas')
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      canvas.getContext('2d')?.drawImage(video, 0, 0)
      canvas.toBlob((blob) => {
        if (blob) onCaptured?.(blob)
      }, 'image/png')
    }

    useImperativeHandle(ref, () => ({
      StartCaptureElement: start,
      StopCaptureElement: stop,
      SetMirrorPreview: (mirror: boolean) => {
        if (videoRef.current) {
          videoRef.current.style.transform = mirror ? 'scaleX(-1)' : 'none'
        }
      },
      CapturePhoto: capture
    }))

    useEffect(() => () => stop(), [])

    const rootStyle: CSSProperties = { ...style }
    if (Width !== '') rootStyle.width = cssLength(Width)
    if (Height !== '') rootStyle.height = cssLength(Height)

    return (
      <div className={`win-capture-element ${className}`.trim()} style={rootStyle}>
        {error ? (
          <div className="win-capture-fallback">
            <span className="icon win-capture-icon">&#xE722;</span>
            <span className="win-capture-message">{error}</span>
            <span className="win-capture-hint">
              Camera preview requires a secure context with camera permission.
            </span>
          </div>
        ) : status === 'active' ? (
          <video ref={videoRef} className="win-capture-video" muted playsInline autoPlay />
        ) : (
          <div className="win-capture-loading">
            <span className="win-capture-message">
              {status === 'requesting' ? 'Requesting camera permission' : 'Starting camera preview…'}
            </span>
          </div>
        )}
      </div>
    )
  }
)

export default WinCaptureElement
