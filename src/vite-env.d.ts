/// <reference types="vite/client" />

interface WindowControls {
  minimize: () => Promise<void>
  maximize: () => Promise<boolean>
  close: () => Promise<void>
  isMaximized: () => Promise<boolean>
  onMaximizedChanged: (callback: (maximized: boolean) => void) => () => void
}

interface Window {
  windowControls?: WindowControls
  __WINUI_ELECTRON__?: boolean
}
