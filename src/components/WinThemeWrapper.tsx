import type { ReactNode } from 'react'

type Props = {
  theme?: 'light' | 'dark' | 'system'
  children?: ReactNode
}

export function WinThemeWrapper({ theme = 'light', children }: Props) {
  const resolved =
    theme === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : theme

  return (
    <div className="win-theme-wrapper" data-theme={resolved}>
      {children}
    </div>
  )
}

export default WinThemeWrapper
