import type { CSSProperties } from 'react'
import { cssLength, type StyleMap } from '../utils/css'
import './WinPersonPicture.css'

type Props = {
  DisplayName?: string
  Initials?: string
  ProfilePicture?: string
  IsGroup?: boolean
  BadgeNumber?: number
  BadgeGlyph?: string
  Width?: string | number
  Height?: string | number
  className?: string
}

function initialsFromName(name: string) {
  const words = name
    .replace(/\s*[({\[][^)}\]]*[)}\]]\s*$/, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (!words.length) return ''
  const first = words[0].match(/[\p{L}\p{N}]/u)?.[0] || ''
  const last = words.length > 1 ? words[words.length - 1].match(/[\p{L}\p{N}]/u)?.[0] || '' : ''
  return (first + last).toUpperCase()
}

export function WinPersonPicture({
  DisplayName = '',
  Initials = '',
  ProfilePicture = '',
  IsGroup = false,
  BadgeNumber = 0,
  BadgeGlyph = '',
  Width = 96,
  Height = 96,
  className = ''
}: Props) {
  const initials = IsGroup ? '' : Initials ? Initials.slice(0, 2).toUpperCase() : initialsFromName(DisplayName)
  const badgeVisible = BadgeNumber > 0 || Boolean(BadgeGlyph)

  const rootStyle: StyleMap = {
    width: cssLength(Width),
    height: cssLength(Height)
  }

  return (
    <div
      className={[
        'win-person-picture',
        ProfilePicture ? 'has-photo' : '',
        badgeVisible ? 'has-badge' : '',
        className
      ]
        .filter(Boolean)
        .join(' ')}
      style={rootStyle as CSSProperties}
      aria-label={DisplayName || undefined}
    >
      {ProfilePicture ? (
        <img className="win-person-picture-image" src={ProfilePicture} alt="" />
      ) : !IsGroup && initials ? (
        <span className="win-person-picture-initials">{initials}</span>
      ) : (
        <span className="icon win-person-picture-placeholder">{IsGroup ? '\uE716' : '\uE77B'}</span>
      )}
      {badgeVisible ? (
        <span className="win-person-picture-badge">
          {BadgeNumber > 0 ? (BadgeNumber > 99 ? '99+' : BadgeNumber) : null}
          {!BadgeNumber && BadgeGlyph ? <span className="icon">{BadgeGlyph}</span> : null}
        </span>
      ) : null}
    </div>
  )
}

export default WinPersonPicture
