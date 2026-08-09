import type { CSSProperties } from 'react'

export const cssLength = (value: string | number | undefined | null): string => {
  if (value === '' || value === undefined || value === null) return ''
  if (typeof value === 'string' && value.trim() !== '' && !Number.isNaN(Number(value.trim()))) {
    return `${Number(value.trim())}px`
  }
  return typeof value === 'number' ? `${value}px` : value
}

export const xamlThickness = (value: string | number | undefined | null): string => {
  if (value === '' || value === undefined || value === null) return ''
  const parts = String(value)
    .split(',')
    .map((part) => cssLength(Number.isNaN(Number(part.trim())) ? part.trim() : Number(part.trim())))

  if (parts.length === 1) return parts[0]
  if (parts.length === 2) return `${parts[1]} ${parts[0]}`
  if (parts.length === 4) return `${parts[1]} ${parts[2]} ${parts[3]} ${parts[0]}`
  return String(value)
}

export const contentAlignment = (value?: string) =>
  ({
    Left: 'flex-start',
    Center: 'center',
    Right: 'flex-end',
    Stretch: 'stretch',
    Top: 'flex-start',
    Bottom: 'flex-end'
  }[value ?? ''] ?? '')

export type StyleMap = CSSProperties & Record<string, string | number | undefined>
