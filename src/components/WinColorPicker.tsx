import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { useI18n } from '../i18n'
import WinButton from './WinButton'
import WinComboBox from './WinComboBox'
import WinNumberBox from './WinNumberBox'
import WinTextBlock from './WinTextBlock'
import WinTextBox from './WinTextBox'
import './WinColorPicker.css'

type Props = {
  Color?: string
  ColorSpectrumShape?: 'Box' | 'Ring' | string
  IsMoreButtonVisible?: boolean
  IsColorPreviewVisible?: boolean
  IsColorSliderVisible?: boolean
  IsColorChannelTextInputVisible?: boolean
  IsHexInputVisible?: boolean
  IsAlphaEnabled?: boolean
  IsAlphaSliderVisible?: boolean
  IsAlphaTextInputVisible?: boolean
  previousColor?: string | null
  className?: string
  onColorChange?: (color: string) => void
}

const SPECTRUM_SIZE = 256

function hsvToRgb(h: number, s: number, v: number) {
  let r = 0
  let g = 0
  let b = 0
  const i = Math.floor(h / 60) % 6
  const f = h / 60 - Math.floor(h / 60)
  const p = v * (1 - s)
  const q = v * (1 - f * s)
  const t = v * (1 - (1 - f) * s)
  switch (i) {
    case 0:
      r = v
      g = t
      b = p
      break
    case 1:
      r = q
      g = v
      b = p
      break
    case 2:
      r = p
      g = v
      b = t
      break
    case 3:
      r = p
      g = q
      b = v
      break
    case 4:
      r = t
      g = p
      b = v
      break
    default:
      r = v
      g = p
      b = q
      break
  }
  return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) }
}

function hsvToRgbStr(h: number, s: number, v: number) {
  const { r, g, b } = hsvToRgb(h, s, v)
  return `rgb(${r},${g},${b})`
}

function rgbToHsv(r: number, g: number, b: number) {
  r /= 255
  g /= 255
  b /= 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const d = max - min
  let h = 0
  const s = max === 0 ? 0 : d / max
  const v = max
  if (d !== 0) {
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) * 60
        break
      case g:
        h = ((b - r) / d + 2) * 60
        break
      default:
        h = ((r - g) / d + 4) * 60
        break
    }
  }
  return { h, s, v }
}

function parseColor(hex: string) {
  let str = hex.replace('#', '')
  if (str.length === 3) str = str.split('').map((c) => c + c).join('')
  const r = Number.parseInt(str.slice(0, 2), 16) || 0
  const g = Number.parseInt(str.slice(2, 4), 16) || 0
  const b = Number.parseInt(str.slice(4, 6), 16) || 0
  let a = 1
  if (str.length === 8) a = (Number.parseInt(str.slice(6, 8), 16) || 0) / 255
  return { r, g, b, a }
}

function toHex(h: number, s: number, v: number, alpha: number, alphaEnabled: boolean) {
  const { r, g, b } = hsvToRgb(h, s, v)
  const hex = `#${[r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('')}`
  if (alphaEnabled && alpha < 1) {
    return `${hex}${Math.round(alpha * 255).toString(16).padStart(2, '0')}`
  }
  return hex
}

export function WinColorPicker({
  Color = '#0067C0',
  ColorSpectrumShape = 'Box',
  IsMoreButtonVisible = false,
  IsColorPreviewVisible = true,
  IsColorSliderVisible = true,
  IsColorChannelTextInputVisible = true,
  IsHexInputVisible = true,
  IsAlphaEnabled = false,
  IsAlphaSliderVisible = true,
  IsAlphaTextInputVisible = true,
  previousColor = null,
  className = '',
  onColorChange
}: Props) {
  const { t } = useI18n()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const valueTrackRef = useRef<HTMLDivElement>(null)
  const alphaTrackRef = useRef<HTMLDivElement>(null)
  const draggingSpectrum = useRef(false)
  const draggingValue = useRef(false)
  const draggingAlpha = useRef(false)
  const lastEmit = useRef(Color)

  const initial = parseColor(Color)
  const initialHsv = rgbToHsv(initial.r, initial.g, initial.b)
  const [hsv, setHsv] = useState(initialHsv)
  const [alpha, setAlpha] = useState(initial.a)
  const [moreExpanded, setMoreExpanded] = useState(false)
  const [colorModelIndex, setColorModelIndex] = useState(0)
  const [hexInputText, setHexInputText] = useState(Color.toUpperCase())

  const isRing = ColorSpectrumShape === 'Ring'
  const detailsVisible = !IsMoreButtonVisible || moreExpanded
  const currentHex = toHex(hsv.h, hsv.s, hsv.v, alpha, IsAlphaEnabled).toUpperCase()
  const rgb = useMemo(() => hsvToRgb(hsv.h, hsv.s, hsv.v), [hsv])
  const valueGradient = `linear-gradient(to right, rgb(0,0,0), ${hsvToRgbStr(hsv.h, hsv.s, 1)})`

  const emitColor = (nextHsv = hsv, nextAlpha = alpha) => {
    const hex = toHex(nextHsv.h, nextHsv.s, nextHsv.v, nextAlpha, IsAlphaEnabled)
    if (hex.toLowerCase() === lastEmit.current.toLowerCase()) return
    lastEmit.current = hex
    onColorChange?.(hex)
  }

  const drawSpectrum = (value = hsv.v) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const w = SPECTRUM_SIZE
    const h = SPECTRUM_SIZE
    ctx.clearRect(0, 0, w, h)
    const imageData = ctx.createImageData(w, h)
    const data = imageData.data

    if (isRing) {
      const cx = w / 2
      const cy = h / 2
      const radius = w / 2 - 1
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const dx = x - cx
          const dy = y - cy
          const dist = Math.sqrt(dx * dx + dy * dy)
          const idx = (y * w + x) * 4
          if (dist <= radius) {
            let angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90
            if (angle < 0) angle += 360
            const sat = Math.min(1, dist / radius)
            const { r, g, b } = hsvToRgb(angle % 360, sat, value)
            data[idx] = r
            data[idx + 1] = g
            data[idx + 2] = b
            data[idx + 3] = 255
          } else {
            data[idx + 3] = 0
          }
        }
      }
    } else {
      for (let y = 0; y < h; y++) {
        const sat = 1 - y / (h - 1)
        for (let x = 0; x < w; x++) {
          const hue = (x / (w - 1)) * 360
          const { r, g, b } = hsvToRgb(hue, sat, value)
          const idx = (y * w + x) * 4
          data[idx] = r
          data[idx + 1] = g
          data[idx + 2] = b
          data[idx + 3] = 255
        }
      }
    }
    ctx.putImageData(imageData, 0, 0)
  }

  useEffect(() => {
    drawSpectrum(hsv.v)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRing, hsv.v])

  useEffect(() => {
    const next = Color
    if (!next || next.toLowerCase() === currentHex.toLowerCase()) return
    const parsed = parseColor(next)
    const nextHsv = rgbToHsv(parsed.r, parsed.g, parsed.b)
    setHsv(nextHsv)
    if (IsAlphaEnabled) setAlpha(parsed.a)
    lastEmit.current = next
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Color, IsAlphaEnabled])

  useEffect(() => {
    setHexInputText(currentHex)
  }, [currentHex])

  const spectrumThumbStyle = useMemo(() => {
    const thumbColor = hsv.v > 0.5 && hsv.s < 0.5 ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.9)'
    if (isRing) {
      const cx = SPECTRUM_SIZE / 2
      const cy = SPECTRUM_SIZE / 2
      const radius = SPECTRUM_SIZE / 2 - 2
      const angle = ((hsv.h - 90) * Math.PI) / 180
      const dist = hsv.s * radius
      return {
        left: `${cx + Math.cos(angle) * dist}px`,
        top: `${cy + Math.sin(angle) * dist}px`,
        ['--spectrum-thumb-color' as string]: thumbColor
      }
    }
    return {
      left: `${(hsv.h / 360) * SPECTRUM_SIZE}px`,
      top: `${(1 - hsv.s) * SPECTRUM_SIZE}px`,
      ['--spectrum-thumb-color' as string]: thumbColor
    }
  }, [hsv, isRing])

  const updateSpectrumFromEvent = (e: ReactPointerEvent) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const ex = e.clientX - rect.left
    const ey = e.clientY - rect.top
    let next = { ...hsv }
    if (isRing) {
      const cx = SPECTRUM_SIZE / 2
      const cy = SPECTRUM_SIZE / 2
      const radius = SPECTRUM_SIZE / 2 - 2
      const dx = ex - cx
      const dy = ey - cy
      let angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90
      if (angle < 0) angle += 360
      const dist = Math.min(radius, Math.sqrt(dx * dx + dy * dy))
      next = { ...next, h: angle % 360, s: dist / radius }
    } else {
      const x = Math.max(0, Math.min(SPECTRUM_SIZE - 1, ex))
      const y = Math.max(0, Math.min(SPECTRUM_SIZE - 1, ey))
      next = { ...next, h: (x / (SPECTRUM_SIZE - 1)) * 360, s: 1 - y / (SPECTRUM_SIZE - 1) }
    }
    setHsv(next)
    emitColor(next, alpha)
  }

  const updateValueFromEvent = (e: ReactPointerEvent) => {
    const track = valueTrackRef.current
    if (!track) return
    const rect = track.getBoundingClientRect()
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left))
    const next = { ...hsv, v: x / rect.width }
    setHsv(next)
    drawSpectrum(next.v)
    emitColor(next, alpha)
  }

  const updateAlphaFromEvent = (e: ReactPointerEvent) => {
    const track = alphaTrackRef.current
    if (!track) return
    const rect = track.getBoundingClientRect()
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left))
    const nextAlpha = x / rect.width
    setAlpha(nextAlpha)
    emitColor(hsv, nextAlpha)
  }

  const applyHex = (value: string) => {
    const cleaned = value.replace('#', '').trim()
    if (cleaned.length < 6) return
    const parsed = parseColor(cleaned)
    const next = rgbToHsv(parsed.r, parsed.g, parsed.b)
    setHsv(next)
    if (IsAlphaEnabled) setAlpha(parsed.a)
    drawSpectrum(next.v)
    emitColor(next, IsAlphaEnabled ? parsed.a : alpha)
  }

  return (
    <div
      className={`win-color-picker ${IsColorPreviewVisible ? 'cp-has-preview' : 'cp-no-preview'} ${className}`.trim()}
    >
      <div className="cp-spectrum-grid">
        <div className={`cp-spectrum-area ${isRing ? 'cp-ring' : ''}`}>
          <canvas
            ref={canvasRef}
            className="cp-spectrum"
            width={SPECTRUM_SIZE}
            height={SPECTRUM_SIZE}
            tabIndex={0}
            onPointerDown={(e) => {
              draggingSpectrum.current = true
              e.currentTarget.setPointerCapture(e.pointerId)
              updateSpectrumFromEvent(e)
            }}
            onPointerMove={(e) => {
              if (!draggingSpectrum.current) return
              updateSpectrumFromEvent(e)
            }}
            onPointerUp={(e) => {
              draggingSpectrum.current = false
              if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
            }}
            onPointerCancel={(e) => {
              draggingSpectrum.current = false
              if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
            }}
          />
          <div className="cp-spectrum-thumb" style={spectrumThumbStyle} />
        </div>
        {IsColorPreviewVisible ? (
          <div className="cp-preview-bar">
            <div className="cp-preview-current" style={{ background: currentHex }} />
            {previousColor ? <div className="cp-preview-previous" style={{ background: previousColor }} /> : null}
          </div>
        ) : null}
      </div>

      {IsColorSliderVisible ? (
        <div className="cp-sliders">
          <div
            className="cp-slider-row"
            onPointerDown={(e) => {
              draggingValue.current = true
              e.currentTarget.setPointerCapture(e.pointerId)
              updateValueFromEvent(e)
            }}
            onPointerMove={(e) => {
              if (!draggingValue.current) return
              updateValueFromEvent(e)
            }}
            onPointerUp={(e) => {
              draggingValue.current = false
              if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
            }}
          >
            <div ref={valueTrackRef} className="cp-value-track" style={{ background: valueGradient }}>
              <div className="cp-slider-thumb" style={{ left: `${hsv.v * 100}%` }} />
            </div>
          </div>
          {IsAlphaEnabled && IsAlphaSliderVisible ? (
            <div
              className="cp-slider-row"
              onPointerDown={(e) => {
                draggingAlpha.current = true
                e.currentTarget.setPointerCapture(e.pointerId)
                updateAlphaFromEvent(e)
              }}
              onPointerMove={(e) => {
                if (!draggingAlpha.current) return
                updateAlphaFromEvent(e)
              }}
              onPointerUp={(e) => {
                draggingAlpha.current = false
                if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
              }}
            >
              <div
                ref={alphaTrackRef}
                className="cp-alpha-track"
                style={{ ['--alpha-color' as string]: hsvToRgbStr(hsv.h, hsv.s, 1) }}
              >
                <div className="cp-slider-thumb" style={{ left: `${alpha * 100}%` }} />
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {IsMoreButtonVisible ? (
        <div className="cp-more-row">
          <WinButton className="cp-more-button" Style="SubtleButtonStyle" onClick={() => setMoreExpanded((v) => !v)}>
            <WinTextBlock className="cp-more-label" Text={t('text.more')} />
            <span className="icon">{moreExpanded ? '\uE70E' : '\uE70D'}</span>
          </WinButton>
        </div>
      ) : null}

      {detailsVisible ? (
        <div className="cp-details-grid">
          <WinComboBox
            Width={120}
            ItemsSource={['RGB', 'HSV']}
            SelectedIndex={colorModelIndex}
            onSelectedIndexChange={setColorModelIndex}
          />
          {IsHexInputVisible ? (
            <WinTextBox
              className="cp-hex-box"
              Text={hexInputText}
              Width={132}
              MaxLength={IsAlphaEnabled ? 9 : 7}
              onTextChange={(value) => {
                setHexInputText(value)
                if (value.replace('#', '').trim().length >= 6) applyHex(value)
              }}
            />
          ) : null}

          {IsColorChannelTextInputVisible && colorModelIndex === 0 ? (
            <>
              <WinNumberBox
                Width={120}
                Value={rgb.r}
                Minimum={0}
                Maximum={255}
                onValueChange={(value) => {
                  const next = rgbToHsv(value, rgb.g, rgb.b)
                  setHsv(next)
                  drawSpectrum(next.v)
                  emitColor(next, alpha)
                }}
              />
              <WinTextBlock Text={t('text.red')} />
              <WinNumberBox
                Width={120}
                Value={rgb.g}
                Minimum={0}
                Maximum={255}
                onValueChange={(value) => {
                  const next = rgbToHsv(rgb.r, value, rgb.b)
                  setHsv(next)
                  drawSpectrum(next.v)
                  emitColor(next, alpha)
                }}
              />
              <WinTextBlock Text={t('text.green')} />
              <WinNumberBox
                Width={120}
                Value={rgb.b}
                Minimum={0}
                Maximum={255}
                onValueChange={(value) => {
                  const next = rgbToHsv(rgb.r, rgb.g, value)
                  setHsv(next)
                  drawSpectrum(next.v)
                  emitColor(next, alpha)
                }}
              />
              <WinTextBlock Text={t('text.blue')} />
            </>
          ) : null}

          {IsColorChannelTextInputVisible && colorModelIndex === 1 ? (
            <>
              <WinNumberBox
                Width={120}
                Value={Math.round(hsv.h) % 360}
                Minimum={0}
                Maximum={359}
                onValueChange={(value) => {
                  const next = { ...hsv, h: Math.max(0, Math.min(359, value)) }
                  setHsv(next)
                  drawSpectrum(next.v)
                  emitColor(next, alpha)
                }}
              />
              <WinTextBlock Text={t('text.hue')} />
              <WinNumberBox
                Width={120}
                Value={Math.round(hsv.s * 100)}
                Minimum={0}
                Maximum={100}
                onValueChange={(value) => {
                  const next = { ...hsv, s: Math.max(0, Math.min(100, value)) / 100 }
                  setHsv(next)
                  drawSpectrum(next.v)
                  emitColor(next, alpha)
                }}
              />
              <WinTextBlock Text={t('text.saturation')} />
              <WinNumberBox
                Width={120}
                Value={Math.round(hsv.v * 100)}
                Minimum={0}
                Maximum={100}
                onValueChange={(value) => {
                  const next = { ...hsv, v: Math.max(0, Math.min(100, value)) / 100 }
                  setHsv(next)
                  drawSpectrum(next.v)
                  emitColor(next, alpha)
                }}
              />
              <WinTextBlock Text={t('text.value')} />
            </>
          ) : null}

          {IsAlphaEnabled && IsAlphaTextInputVisible ? (
            <>
              <WinNumberBox
                Width={120}
                Value={Math.round(alpha * 100)}
                Minimum={0}
                Maximum={100}
                onValueChange={(value) => {
                  const nextAlpha = Math.max(0, Math.min(100, value)) / 100
                  setAlpha(nextAlpha)
                  emitColor(hsv, nextAlpha)
                }}
              />
              <WinTextBlock Text={t('sample.opacity')} />
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export default WinColorPicker
