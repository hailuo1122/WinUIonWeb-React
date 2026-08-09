import { useRef, useState } from 'react'
import WinCommandBarFlyout, {
  type WinCommandBarFlyoutHandle
} from '../../components/WinCommandBarFlyout'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const rainierImageUrl =
  'https://raw.githubusercontent.com/microsoft/WinUI-Gallery/main/WinUIGallery/Assets/SampleMedia/rainier.jpg'

export default function CommandBarFlyoutPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('commandbarflyout')
  const flyoutRef = useRef<WinCommandBarFlyoutHandle>(null)
  const [output, setOutput] = useState('')

  const onElementClicked = (label: string) => {
    setOutput(t('sample.you-clicked', { name: label }))
  }

  const primaryCommands = [
    {
      Label: t('sample.share'),
      Icon: '\uE72D',
      'ToolTipService.ToolTip': t('sample.share'),
      Click: () => onElementClicked(t('sample.share'))
    },
    {
      Label: t('sample.save'),
      Icon: '\uE74E',
      'ToolTipService.ToolTip': t('sample.save'),
      Click: () => onElementClicked(t('sample.save'))
    },
    {
      Label: t('sample.delete'),
      Icon: '\uE74D',
      'ToolTipService.ToolTip': t('sample.delete'),
      Click: () => onElementClicked(t('sample.delete'))
    }
  ]

  const secondaryCommands = [
    { Name: 'ResizeButton1', Label: t('sample.resize'), Click: () => onElementClicked(t('sample.resize')) },
    { Name: 'MoveButton1', Label: t('sample.move'), Click: () => onElementClicked(t('sample.move')) }
  ]

  const showMenu = (event: React.MouseEvent, transient: boolean) => {
    const target = event.currentTarget as HTMLElement
    flyoutRef.current?.showAt(target, {
      ShowMode: transient ? 'Transient' : 'Standard',
      Placement: 'RightEdgeAlignedTop'
    })
  }

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.commandbarflyout')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.the-commandbarflyout-lets-you-provide-users-with')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.commandbarflyout.object')}
            react={`<WinCommandBarFlyout\n  PrimaryCommands={[...]}\n  SecondaryCommands={[...]}\n  Placement="Right" />\n\n<button onClick={showMenu(true)} onContextMenu={showMenu(false)}>\n  <img src="${rainierImageUrl}" height={300} />\n</button>`}
            example={
              <div className="commandbarflyout-stack">
                <WinTextBlock Text={t('sample.commandbarflyout.open-hint')} TextWrapping="WrapWholeWords" />
                <button
                  type="button"
                  className="cbf-image-button"
                  aria-label={t('sample.mountain')}
                  onClick={(e) => showMenu(e, true)}
                  onContextMenu={(e) => {
                    e.preventDefault()
                    showMenu(e, false)
                  }}
                >
                  <img className="cbf-sample-image" src={rainierImageUrl} alt={t('sample.mountain')} />
                </button>
                <WinTextBlock Text={output} />
              </div>
            }
          />
          <WinCommandBarFlyout
            ref={flyoutRef}
            PrimaryCommands={primaryCommands}
            SecondaryCommands={secondaryCommands}
            Placement="Right"
            ShowPrimaryLabels
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
