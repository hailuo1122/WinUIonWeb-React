import { useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { useI18n } from '../i18n'
import WinButton from './WinButton'
import WinTextBlock from './WinTextBlock'
import WinThemeWrapper from './WinThemeWrapper'
import './WinControlExample.css'

type Props = {
  headerText?: string
  theme?: 'light' | 'dark' | 'system'
  react?: string
  vue?: string
  xaml?: string
  sourceCodeVisibility?: boolean | string
  example?: ReactNode
  options?: ReactNode
  children?: ReactNode
  className?: string
  exampleHeight?: string | number
}

export function WinControlExample({
  headerText = '',
  theme = 'light',
  react = '',
  vue = '',
  xaml = '',
  sourceCodeVisibility = true,
  example,
  options,
  children,
  className = '',
  exampleHeight = 'auto'
}: Props) {
  const { t } = useI18n()
  const [expanded, setExpanded] = useState(false)
  const [selectedTab, setSelectedTab] = useState(0)

  const codeTabs = useMemo(() => {
    const tabs: { text: string; code: string }[] = []
    if (react) tabs.push({ text: 'React', code: react })
    if (vue) tabs.push({ text: t('text.vue'), code: vue })
    if (xaml) tabs.push({ text: t('text.xaml'), code: xaml })
    return tabs
  }, [react, vue, xaml, t])

  const showSource =
    sourceCodeVisibility !== false &&
    sourceCodeVisibility !== 'Collapsed' &&
    codeTabs.length > 0

  const displayStyle: CSSProperties = {}
  if (exampleHeight !== 'auto' && exampleHeight !== '') {
    displayStyle.minHeight = typeof exampleHeight === 'number' ? `${exampleHeight}px` : exampleHeight
  }

  const activeCode = codeTabs[selectedTab]?.code ?? ''

  return (
    <section className={`control-example-root ${className}`.trim()}>
      {headerText ? (
        <WinTextBlock
          className="control-example-header"
          Text={headerText}
          FontSize={14}
          FontWeight={600}
          LineHeight={20}
          Margin="0,12"
        />
      ) : null}

      <div className="control-example-frame">
        <div className="example-container">
          <div className="example-display" data-theme={theme} style={displayStyle}>
            <WinThemeWrapper theme={theme}>{example ?? children}</WinThemeWrapper>
          </div>
          {options ? (
            <aside className="example-options">
              <WinThemeWrapper theme={theme}>{options}</WinThemeWrapper>
            </aside>
          ) : null}
        </div>

        {showSource ? (
          <div className={`code-expander ${expanded ? 'is-expanded' : ''}`}>
            <button type="button" className="code-expander-header" onClick={() => setExpanded((v) => !v)}>
              <span>{t('text.source-code')}</span>
              <span className="code-expander-chevron">{expanded ? '▲' : '▼'}</span>
            </button>
            {expanded ? (
              <div className="source-code-presenter">
                {codeTabs.length > 1 ? (
                  <div className="code-tabs">
                    {codeTabs.map((tab, index) => (
                      <button
                        key={tab.text}
                        type="button"
                        className={index === selectedTab ? 'is-selected' : ''}
                        onClick={() => setSelectedTab(index)}
                      >
                        {tab.text}
                      </button>
                    ))}
                  </div>
                ) : null}
                <div className="sample-code-presenter">
                  <pre className="code-block">{activeCode}</pre>
                  <div className="copy-button-border">
                    <WinButton
                      className="copy-code-button"
                      onClick={() => void navigator.clipboard?.writeText(activeCode)}
                    >
                      <WinTextBlock className="icon" Text={'\uE8C8'} />
                    </WinButton>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  )
}

export default WinControlExample
