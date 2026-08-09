import { useState } from 'react'
import WinButton from '../../components/WinButton'
import WinContentDialog from '../../components/WinContentDialog'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function ContentDialogPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('contentdialog')
  const [open, setOpen] = useState(false)
  const [result, setResult] = useState('')

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.contentdialog')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.use-a-contentdialog-to-show-relevant-information')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.a-basic-content-dialog-with-content')}
            react={`<WinContentDialog IsOpen={open} Title="Title" PrimaryButtonText="OK" />`}
            example={
              <>
                <WinButton Content="Show dialog" onClick={() => setOpen(true)} />
                <WinContentDialog
                  IsOpen={open}
                  Title="Save your work?"
                  PrimaryButtonText="Save"
                  SecondaryButtonText="Don't save"
                  CloseButtonText="Cancel"
                  DefaultButton="Primary"
                  Theme={pageTheme}
                  onIsOpenChange={setOpen}
                  onClosed={(r) => setResult(r)}
                >
                  <WinTextBlock
                    Text="You have unsaved changes that will be lost."
                    TextWrapping="Wrap"
                  />
                </WinContentDialog>
              </>
            }
            options={<WinTextBlock Text={result ? `Result: ${result}` : ''} />}
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
