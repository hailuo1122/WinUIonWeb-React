import { useState } from 'react'
import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinInfoBar from '../../components/WinInfoBar'
import WinRadioButtons from '../../components/WinRadioButtons'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const severities = ['Informational', 'Success', 'Warning', 'Error'] as const

export default function InfoBarPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('infobar')
  const [severityIndex, setSeverityIndex] = useState(0)
  const [open, setOpen] = useState(true)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.infobar')} />
          <WinTextBlock
            className="page-description"
            Text={t('sample.infobar.description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.infobar.closable-options-change')}
            react={`<WinInfoBar Title="Title" Message="Message" Severity="Informational" />`}
            example={
              open ? (
                <WinInfoBar
                  Title={t('sample.infobar.title')}
                  Message={t('sample.infobar.essential-message')}
                  Severity={severities[severityIndex]}
                  IsOpen={open}
                  onIsOpenChange={setOpen}
                  actionButton={<WinButton Content={t('sample.infobar.action')} />}
                />
              ) : (
                <WinButton Content={t('sample.infobar.is-open')} onClick={() => setOpen(true)} />
              )
            }
            options={
              <WinRadioButtons
                Header={t('sample.infobar.severity')}
                SelectedIndex={severityIndex}
                ItemsSource={severities.map((s) => s)}
                onSelectedIndexChange={setSeverityIndex}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
