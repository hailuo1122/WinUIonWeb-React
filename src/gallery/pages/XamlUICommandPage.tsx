import { useState } from 'react'
import WinAppBarButton from '../../components/WinAppBarButton'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function XamlUICommandPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('xamluicommand')
  const [output, setOutput] = useState('')

  const executeCustomCommand = () => {
    setOutput(t('sample.xamluicommand.fired'))
  }

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.xamluicommand')} />
          <WinTextBlock className="page-description" Text={t('text.xamluicommand-description')} TextWrapping="WrapWholeWords" />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.xamluicommand.reusable')}
            react={`const customCommand = {\n  Label: 'Custom XamlUICommand',\n  Icon: 'Favorite',\n  Description: 'This is a custom command (Ctrl+D)',\n  Execute: executeCustomCommand\n};\n\n<WinAppBarButton\n  icon="Favorite"\n  label="Custom XamlUICommand"\n  onClick={executeCustomCommand} />`}
            example={
              <div className="xamluic-example">
                <WinTextBlock className="xamluic-description" Text={t('sample.xamluicommand.reusable-note')} TextWrapping="WrapWholeWords" />
                <div className="xamluic-row">
                  <WinAppBarButton
                    icon="Favorite"
                    label="Custom XamlUICommand"
                    onClick={executeCustomCommand}
                  />
                  <p className="xamluic-output">{output}</p>
                </div>
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
