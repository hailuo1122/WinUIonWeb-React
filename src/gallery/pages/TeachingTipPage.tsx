import { useRef, useState } from 'react'
import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTeachingTip from '../../components/WinTeachingTip'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function TeachingTipPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('teachingtip')
  const targetRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.teachingtip')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.teachingtip')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('text.teachingtip')}
            react={`<WinTeachingTip IsOpen={open} Target={ref} Title="..." />`}
            example={
              <div ref={targetRef}>
                <WinButton Content={open ? 'Hide tip' : 'Show tip'} onClick={() => setOpen((v) => !v)} />
                <WinTeachingTip
                  IsOpen={open}
                  Target={targetRef}
                  Title="Teaching tip title"
                  Subtitle="This is a helpful tip."
                  ActionButtonContent="Got it"
                  PreferredPlacement="Bottom"
                  onIsOpenChange={setOpen}
                />
              </div>
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
