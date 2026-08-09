import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSelectorBar from '../../components/WinSelectorBar'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

type ColorEntry = { name: string; variable: string; light: string; dark: string }

const sections: Record<string, ColorEntry[]> = {
  Text: [
    { name: 'TextFillColorPrimary', variable: '--text-primary', light: 'rgba(0,0,0,0.89)', dark: '#ffffff' },
    { name: 'TextFillColorSecondary', variable: '--text-secondary', light: 'rgba(0,0,0,0.62)', dark: 'rgba(255,255,255,0.77)' },
    { name: 'TextFillColorTertiary', variable: '--text-tertiary', light: 'rgba(0,0,0,0.45)', dark: 'rgba(255,255,255,0.53)' },
    { name: 'TextFillColorDisabled', variable: '--text-disabled', light: 'rgba(0,0,0,0.36)', dark: 'rgba(255,255,255,0.36)' },
    { name: 'TextOnAccentFillColorPrimary', variable: '--TextOnAccentFillColorPrimaryBrush', light: '#ffffff', dark: '#ffffff' },
    { name: 'TextFillColorInverse', variable: '--TextFillColorInverseBrush', light: '#ffffff', dark: '#202020' }
  ],
  Fill: [
    { name: 'SolidBackgroundFillColorBase', variable: '--ctrl-solid-fill', light: '#ffffff', dark: '#202020' },
    { name: 'ControlFillColorDefault', variable: '--ctrl-fill-default', light: 'rgba(255,255,255,0.7)', dark: 'rgba(255,255,255,0.06)' },
    { name: 'ControlFillColorSecondary', variable: '--ctrl-fill-secondary', light: 'rgba(249,249,249,0.5)', dark: 'rgba(255,255,255,0.08)' },
    { name: 'ControlFillColorTertiary', variable: '--ctrl-fill-tertiary', light: 'rgba(249,249,249,0.3)', dark: 'rgba(255,255,255,0.03)' },
    { name: 'ControlFillColorDisabled', variable: '--ctrl-fill-disabled', light: 'rgba(249,249,249,0.3)', dark: 'rgba(255,255,255,0.04)' },
    { name: 'AccentFillColorDefault', variable: '--accent-base', light: '#0067C0', dark: '#4CC2FF' }
  ],
  Stroke: [
    { name: 'ControlStrokeColorDefault', variable: '--ctrl-border-rest', light: 'rgba(0,0,0,0.06)', dark: 'rgba(255,255,255,0.07)' },
    { name: 'ControlStrokeColorSecondary', variable: '--ctrl-border-accent', light: 'rgba(0,0,0,0.16)', dark: 'rgba(255,255,255,0.09)' },
    { name: 'CardStrokeColorDefault', variable: '--card-stroke', light: 'rgba(0,0,0,0.06)', dark: 'rgba(0,0,0,0.10)' },
    { name: 'DividerStrokeColorDefault', variable: '--stroke-divider', light: 'rgba(0,0,0,0.06)', dark: 'rgba(255,255,255,0.08)' },
    { name: 'SurfaceStrokeColorFlyout', variable: '--stroke-surface-flyout', light: 'rgba(0,0,0,0.06)', dark: 'rgba(0,0,0,0.20)' }
  ],
  Background: [
    { name: 'SolidBackgroundFillColorBase', variable: '--ctrl-solid-fill', light: '#FFFFFF', dark: '#202020' },
    { name: 'LayerFillColorDefault', variable: '--layer-default', light: 'rgba(255,255,255,0.5)', dark: 'rgba(58,58,58,0.3)' },
    { name: 'CardBackgroundFillColorDefault', variable: '--card-bg', light: 'rgba(255,255,255,0.7)', dark: '#2B2B2B' },
    { name: 'AcrylicInAppFillColorDefault', variable: '--flyout-bg', light: 'rgba(252,252,252,0.92)', dark: 'rgba(44,44,44,0.86)' },
    { name: 'NavigationViewContentBackground', variable: '--NavigationViewContentBackground', light: 'rgba(249,249,249,0.5)', dark: 'transparent' }
  ],
  Signal: [
    { name: 'SystemFillColorSuccess', variable: '--SystemFillColorSuccessBrush', light: '#0F7B0F', dark: '#6CCB5F' },
    { name: 'SystemFillColorCaution', variable: '--SystemFillColorCautionBrush', light: '#9D5D00', dark: '#FCE100' },
    { name: 'SystemFillColorCritical', variable: '--SystemFillColorCriticalBrush', light: '#C42B1C', dark: '#FF99A4' },
    { name: 'SystemFillColorAttention', variable: '--SystemFillColorAttentionBrush', light: '#0067C0', dark: '#4CC2FF' },
    { name: 'SystemFillColorSolidNeutral', variable: '--SystemFillColorSolidNeutralBrush', light: '#8A8A8A', dark: '#9D9D9D' }
  ]
}

const sectionNames = Object.keys(sections)

export default function ColorPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('colors')
  const [sectionIndex, setSectionIndex] = useState(0)
  const sectionName = sectionNames[sectionIndex] ?? 'Text'
  const entries = sections[sectionName] ?? []

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.colors')} />
          <WinTextBlock className="page-description" Text={t('text.colors-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinSelectorBar
            className="color-page-selector"
            Items={sectionNames.map((name) => ({ Text: name }))}
            SelectedIndex={sectionIndex}
            onSelectedIndexChange={setSectionIndex}
          />
          <WinControlExample
            theme={pageTheme}
            headerText={`${sectionName} colors`}
            react={`<TextBlock Foreground="{ThemeResource ${entries[0]?.name ?? 'TextFillColorPrimaryBrush'}}" />`}
            example={
              <div className="color-table">
                {entries.map((entry) => (
                  <div key={entry.name} className="color-row">
                    <span
                      className="color-swatch"
                      style={{ background: pageTheme === 'dark' ? entry.dark : entry.light }}
                    />
                    <div className="color-meta">
                      <WinTextBlock className="color-name" Text={entry.name} />
                      <WinTextBlock className="color-variable" Text={entry.variable} />
                    </div>
                    <span className="color-value">{pageTheme === 'dark' ? entry.dark : entry.light}</span>
                  </div>
                ))}
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
