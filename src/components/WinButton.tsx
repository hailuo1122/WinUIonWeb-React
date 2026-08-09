import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react'
import { contentAlignment, cssLength, xamlThickness, type StyleMap } from '../utils/css'
import './WinButton.css'

type Props = {
  Style?: string
  Content?: string | number
  IsEnabled?: boolean
  Background?: string
  Foreground?: string
  BorderBrush?: string
  BorderThickness?: string | number
  Padding?: string
  Margin?: string
  Width?: string | number
  Height?: string | number
  MaxWidth?: string | number
  MaxHeight?: string | number
  MinWidth?: string | number
  MinHeight?: string | number
  HorizontalAlignment?: string
  VerticalAlignment?: string
  HorizontalContentAlignment?: string
  VerticalContentAlignment?: string
  FontFamily?: string
  FontWeight?: string
  FontSize?: string | number
  CornerRadius?: string | number
  className?: string
  style?: CSSProperties
  children?: ReactNode
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick']
  'aria-label'?: string
}

export function WinButton({
  Style = '',
  Content = '',
  IsEnabled = true,
  Background,
  Foreground,
  BorderBrush,
  BorderThickness,
  Padding,
  Margin,
  Width,
  Height,
  MaxWidth,
  MaxHeight,
  MinWidth,
  MinHeight,
  HorizontalAlignment,
  VerticalAlignment,
  HorizontalContentAlignment,
  VerticalContentAlignment,
  FontFamily,
  FontWeight,
  FontSize,
  CornerRadius,
  className = '',
  style,
  children,
  onClick,
  'aria-label': ariaLabel
}: Props) {
  const styleClass = [
    !Style || Style.includes('DefaultButtonStyle') ? 'DefaultButtonStyle' : '',
    Style.includes('AccentButtonStyle') ? 'AccentButtonStyle' : '',
    Style.includes('SubtleButtonStyle') ? 'SubtleButtonStyle' : ''
  ]
    .filter(Boolean)
    .join(' ')

  const buttonStyle: StyleMap = { ...(style as StyleMap) }
  if (Background) buttonStyle['--ButtonBackground'] = Background
  if (Foreground) buttonStyle['--ButtonForeground'] = Foreground
  if (BorderBrush) {
    buttonStyle['--ButtonBorderBrush'] = BorderBrush
    buttonStyle['--ButtonBorderBrushTop'] = BorderBrush
    buttonStyle['--ButtonBorderBrushBottom'] = BorderBrush
  }
  if (BorderThickness !== undefined && BorderThickness !== '') {
    buttonStyle['--ButtonBorderThemeThickness'] = cssLength(BorderThickness)
  }
  if (Padding) buttonStyle.padding = xamlThickness(Padding)
  if (Margin) buttonStyle.margin = xamlThickness(Margin)
  if (Width !== undefined && Width !== '') buttonStyle.width = cssLength(Width)
  if (Height !== undefined && Height !== '') buttonStyle.height = cssLength(Height)
  if (MaxWidth !== undefined && MaxWidth !== '') buttonStyle.maxWidth = cssLength(MaxWidth)
  if (MaxHeight !== undefined && MaxHeight !== '') buttonStyle.maxHeight = cssLength(MaxHeight)
  if (MinWidth !== undefined && MinWidth !== '') buttonStyle.minWidth = cssLength(MinWidth)
  if (MinHeight !== undefined && MinHeight !== '') buttonStyle.minHeight = cssLength(MinHeight)
  if (HorizontalAlignment) buttonStyle.justifySelf = HorizontalAlignment.toLowerCase()
  if (VerticalAlignment) buttonStyle.alignSelf = VerticalAlignment.toLowerCase()
  if (HorizontalContentAlignment) {
    buttonStyle.justifyContent =
      HorizontalContentAlignment === 'Stretch' ? 'flex-start' : contentAlignment(HorizontalContentAlignment)
  }
  if (VerticalContentAlignment) buttonStyle.alignItems = contentAlignment(VerticalContentAlignment)
  if (FontFamily) buttonStyle.fontFamily = FontFamily
  if (FontWeight) buttonStyle.fontWeight = FontWeight
  if (FontSize !== undefined && FontSize !== '') buttonStyle.fontSize = cssLength(FontSize)
  if (CornerRadius !== undefined && CornerRadius !== '') {
    buttonStyle['--ButtonCornerRadius'] = cssLength(CornerRadius)
  }

  return (
    <button
      type="button"
      className={[
        'win-btn',
        styleClass,
        HorizontalContentAlignment === 'Stretch' ? 'content-horizontal-stretch' : '',
        VerticalContentAlignment === 'Stretch' ? 'content-vertical-stretch' : '',
        className
      ]
        .filter(Boolean)
        .join(' ')}
      style={buttonStyle}
      disabled={IsEnabled === false}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {children ?? Content}
    </button>
  )
}

export default WinButton
