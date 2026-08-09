import type { CSSProperties } from 'react'
import { type StyleMap } from '../utils/css'
import './WinInfoBadge.css'

type IconSource = { Glyph?: string; Symbol?: string }

type Props = {
  Value?: number
  IconSource?: IconSource | null
  Style?: string
  Background?: string
  Foreground?: string
  Opacity?: number
  className?: string
}

const symbolGlyphs: Record<string, string> = {
  Accept: '\uE8FB',
  Cancel: '\uE711',
  Important: '\uE7BA',
  Sync: '\uE895',
  Mail: '\uE715',
  Contact: '\uE77B',
  Home: '\uE80F'
}

function decodeGlyph(value: string) {
  if (value.startsWith('\\u')) return String.fromCodePoint(Number.parseInt(value.slice(2), 16))
  return value
}

export function WinInfoBadge({
  Value = -1,
  IconSource = null,
  Style = '',
  Background = '',
  Foreground = '',
  Opacity = 1,
  className = ''
}: Props) {
  const match = Style.trim().match(
    /^\{StaticResource (Attention|Informational|Success|Caution|Critical)(Dot|Value|Icon)InfoBadgeStyle\}$/
  )
  const styleKind = match?.[1] ?? 'Default'
  const styleDisplayKind = match?.[2] ?? ''

  const styleIcon: IconSource | null =
    styleDisplayKind === 'Icon'
      ? styleKind === 'Attention'
        ? { Glyph: '\uEA38' }
        : styleKind === 'Informational'
          ? { Glyph: '\uF13F' }
          : styleKind === 'Success'
            ? { Symbol: 'Accept' }
            : styleKind === 'Caution'
              ? { Symbol: 'Important' }
              : styleKind === 'Critical'
                ? { Symbol: 'Cancel' }
                : null
      : null

  const icon = IconSource ?? styleIcon
  const glyph = icon?.Glyph
    ? decodeGlyph(icon.Glyph)
    : icon?.Symbol
      ? symbolGlyphs[icon.Symbol] ?? icon.Symbol
      : ''

  const value = Math.trunc(Value)
  const displayKind = value >= 0 ? 'Value' : !glyph ? 'Dot' : 'Icon'

  const style: StyleMap = {
    opacity: Opacity,
    borderRadius: displayKind === 'Dot' ? '2px' : '8px'
  }
  if (Background) style['--InfoBadgeBackground'] = Background
  if (Foreground) style['--InfoBadgeForeground'] = Foreground

  return (
    <span
      className={[
        'win-infobadge',
        `win-infobadge-${displayKind.toLowerCase()}`,
        value >= 0 && value <= 9 ? 'win-infobadge-single-value' : '',
        styleKind !== 'Default' ? `win-infobadge-${styleKind.toLowerCase()}` : '',
        className
      ]
        .filter(Boolean)
        .join(' ')}
      style={style as CSSProperties}
      role="status"
    >
      {displayKind === 'Value' ? (
        <span className="win-infobadge-value-text">{value}</span>
      ) : displayKind === 'Icon' ? (
        <span className="win-infobadge-icon-presenter" aria-hidden>
          <span className="win-infobadge-icon-glyph">{glyph}</span>
        </span>
      ) : null}
    </span>
  )
}

export default WinInfoBadge
