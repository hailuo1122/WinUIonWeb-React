import { useState } from 'react'
import WinAppBarButton from '../../components/WinAppBarButton'
import WinButton from '../../components/WinButton'
import WinCommandBar from '../../components/WinCommandBar'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function CommandBarPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('commandbar')
  const [isOpen, setIsOpen] = useState(false)
  const [hasExtra, setHasExtra] = useState(false)
  const [selected, setSelected] = useState('')

  const click = (name: string) => setSelected(`You clicked: ${name}`)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.commandbar')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.a-command-bar-with-labels-on-the-side-free-float')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-command-bar-with-labels-on-the-side-free-float')}
            react={`<WinCommandBar primary={...} secondary={...} />`}
            example={
              <WinCommandBar
                isOpen={isOpen}
                defaultLabelPosition="Right"
                onIsOpenChange={setIsOpen}
                primary={
                  <>
                    <WinAppBarButton icon="Add" label={t('text.add')} labelPosition="Right" onClick={() => click('Add')} />
                    <WinAppBarButton icon="Edit" label={t('text.edit')} labelPosition="Right" onClick={() => click('Edit')} />
                    <WinAppBarButton icon="Share" label={t('text.share')} labelPosition="Right" onClick={() => click('Share')} />
                  </>
                }
                secondary={
                  <>
                    <WinAppBarButton
                      icon="Setting"
                      label="Settings"
                      isCompact
                      labelPosition="Right"
                      onClick={() => click('Settings')}
                    />
                    {hasExtra ? (
                      <>
                        <div className="commandbar-separator" />
                        <WinAppBarButton icon="Add" label="Button 1" isCompact labelPosition="Right" onClick={() => click('Button 1')} />
                        <WinAppBarButton icon="Delete" label="Button 2" isCompact labelPosition="Right" onClick={() => click('Button 2')} />
                      </>
                    ) : null}
                  </>
                }
              />
            }
            options={
              <div className="vertical-stack" style={{ gap: 8 }}>
                <WinTextBlock Text={selected || 'You clicked:'} />
                <WinButton Content="Open command bar" onClick={() => setIsOpen(true)} />
                <WinButton Content="Close command bar" onClick={() => setIsOpen(false)} />
                <WinButton Content="Add secondary commands" onClick={() => setHasExtra(true)} />
                <WinButton Content="Remove secondary commands" onClick={() => setHasExtra(false)} />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
