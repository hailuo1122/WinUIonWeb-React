import { useState } from 'react'
import WinBreadcrumbBar from '../../components/WinBreadcrumbBar'
import WinButton from '../../components/WinButton'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function BreadcrumbBarPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('breadcrumbbar')
  const initialFolders = [
    t('sample.breadcrumbbar.home'),
    t('sample.breadcrumbbar.documents'),
    t('sample.breadcrumbbar.design'),
    t('sample.breadcrumbbar.northwind'),
    t('sample.breadcrumbbar.images'),
    t('sample.breadcrumbbar.folder-1')
  ]
  const [folders, setFolders] = useState(initialFolders)
  const [customFolders, setCustomFolders] = useState([
    { Name: t('sample.breadcrumbbar.home') },
    { Name: t('sample.breadcrumbbar.documents') },
    { Name: t('sample.breadcrumbbar.design') },
    { Name: t('sample.breadcrumbbar.folder-2') }
  ])

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.breadcrumbbar')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.breadcrumbbar-description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.breadcrumbbar.control')}
            react={`<WinBreadcrumbBar ItemsSource={folders} />`}
            example={
              <WinBreadcrumbBar
                ItemsSource={folders}
                onItemClicked={({ index }) => setFolders((items) => items.slice(0, index + 1))}
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.breadcrumbbar.custom-data-template')}
            react={`<WinBreadcrumbBar ItemsSource={items} onItemClicked={...} />`}
            example={
              <WinBreadcrumbBar
                ItemsSource={customFolders}
                onItemClicked={({ index }) => setCustomFolders((items) => items.slice(0, index + 1))}
              />
            }
            options={
              <WinButton
                Content={t('sample.breadcrumbbar.reset-sample')}
                onClick={() =>
                  setCustomFolders([
                    { Name: t('sample.breadcrumbbar.home') },
                    { Name: t('sample.breadcrumbbar.documents') },
                    { Name: t('sample.breadcrumbbar.design') },
                    { Name: t('sample.breadcrumbbar.folder-2') }
                  ])
                }
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
