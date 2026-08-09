import { useMemo, type CSSProperties } from 'react'
import { cssLength, xamlThickness, type StyleMap } from '../utils/css'
import './WinImage.css'

type ImageSource = string | { UriSource?: string; AutoPlay?: boolean; DecodePixelHeight?: number }

type Props = {
  Source?: ImageSource
  Stretch?: 'None' | 'Fill' | 'Uniform' | 'UniformToFill' | string
  NineGrid?: string
  Width?: string | number
  Height?: string | number
  Margin?: string | number
  Opacity?: string | number
  className?: string
  alt?: string
  onImageOpened?: () => void
  onImageFailed?: () => void
}

function resolveUri(source: ImageSource) {
  if (typeof source === 'string') return source
  return source?.UriSource || ''
}

export function WinImage({
  Source = '',
  Stretch = 'Uniform',
  NineGrid = '',
  Width = '',
  Height = '',
  Margin = '',
  Opacity = '',
  className = '',
  alt = '',
  onImageOpened,
  onImageFailed
}: Props) {
  const uri = resolveUri(Source)
  const nineValues = useMemo(() => {
    const values = String(NineGrid || '')
      .split(',')
      .map((part) => Number.parseFloat(part.trim()))
      .filter((value) => Number.isFinite(value))
    return values.length === 4 ? values : null
  }, [NineGrid])

  const hostStyle: StyleMap = {}
  if (Width !== '') hostStyle.width = cssLength(Width)
  if (Height !== '') hostStyle.height = cssLength(Height)
  if (Margin !== '') hostStyle.margin = xamlThickness(Margin)
  if (Opacity !== '') hostStyle.opacity = Number(Opacity)

  if (nineValues) {
    const slice = nineValues.join(' ')
    const width = nineValues.map((v) => `${v}px`).join(' ')
    return (
      <div
        className={`win-image-host has-nine-grid ${className}`.trim()}
        style={hostStyle as CSSProperties}
        role="img"
        aria-label={alt || undefined}
      >
        <div
          className="win-image-nine-grid"
          style={{
            width: '100%',
            height: '100%',
            borderStyle: 'solid',
            borderColor: 'transparent',
            borderWidth: width,
            borderImageSource: `url(${uri})`,
            borderImageSlice: `${slice} fill`,
            borderImageWidth: width,
            borderImageRepeat: 'stretch',
            boxSizing: 'border-box'
          }}
        />
      </div>
    )
  }

  return (
    <div className={`win-image-host ${className}`.trim()} style={hostStyle as CSSProperties} role="img" aria-label={alt || undefined}>
      <img
        className={`win-image stretch-${String(Stretch).toLowerCase()}`}
        src={uri}
        alt={alt}
        decoding="async"
        style={{
          width: Stretch === 'None' ? 'auto' : Width !== '' ? cssLength(Width) : 'auto',
          height: Stretch === 'None' ? 'auto' : Height !== '' ? cssLength(Height) : 'auto',
          maxWidth: Stretch === 'None' ? 'none' : '100%',
          maxHeight: Stretch === 'None' ? 'none' : '100%'
        }}
        onLoad={() => onImageOpened?.()}
        onError={() => onImageFailed?.()}
      />
    </div>
  )
}

export default WinImage
