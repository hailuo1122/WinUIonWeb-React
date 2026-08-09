import { useState } from 'react'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import WinTreeView, { type TreeNode } from '../../components/WinTreeView'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function TreeViewPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('treeview')
  const [simpleTree, setSimpleTree] = useState<TreeNode[]>([
    {
      Content: 'Work Documents',
      expanded: true,
      children: [{ Content: 'XYZ Functional Spec' }, { Content: 'Feature Schedule' }]
    },
    {
      Content: 'Personal Documents',
      expanded: true,
      children: [
        {
          Content: 'Home Remodel',
          expanded: true,
          children: [{ Content: 'Contractor Contact Info' }, { Content: 'Paint Color Scheme' }]
        }
      ]
    }
  ])
  const [multiSelectTree, setMultiSelectTree] = useState<TreeNode[]>([
    {
      Content: 'Work Documents',
      expanded: true,
      selected: false,
      children: [
        { Content: 'XYZ Functional Spec', selected: false },
        { Content: 'Feature Schedule', selected: false }
      ]
    },
    {
      Content: 'Personal Documents',
      expanded: true,
      selected: false,
      children: [
        {
          Content: 'Home Remodel',
          expanded: true,
          selected: false,
          children: [
            { Content: 'Contractor Contact Info', selected: false },
            { Content: 'Paint Color Scheme', selected: false }
          ]
        }
      ]
    }
  ])
  const [dataSource, setDataSource] = useState<TreeNode[]>([
    {
      Name: 'Documents',
      Type: 'Folder',
      expanded: true,
      children: [
        { Name: 'ProjectProposal', Type: 'File' },
        { Name: 'BudgetReport', Type: 'File' }
      ]
    },
    {
      Name: 'Projects',
      Type: 'Folder',
      children: [{ Name: 'Project Plan', Type: 'File' }]
    }
  ])
  const [fileTree, setFileTree] = useState<TreeNode[]>([
    {
      Name: 'Documents',
      Type: 'Folder',
      expanded: true,
      children: [
        { Name: 'ProjectProposal', Type: 'File' },
        { Name: 'BudgetReport', Type: 'File' }
      ]
    },
    {
      Name: 'Projects',
      Type: 'Folder',
      children: [{ Name: 'Project Plan', Type: 'File' }]
    }
  ])

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.treeview')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.the-treeview-control-is-a-hierarchical-list-patt')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.treeview.drag-drop')}
            react={`<WinTreeView ItemsSource={tree} SelectionMode="Single" CanDragItems AllowDrop />`}
            example={
              <WinTreeView
                ItemsSource={simpleTree}
                SelectionMode="Single"
                CanDragItems
                AllowDrop
                style={{ minHeight: 280 }}
                renderItem={(item) => <WinTextBlock Text={item.Content ?? ''} />}
                onItemsSourceChange={setSimpleTree}
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.treeview.multi-selection')}
            react={`<WinTreeView ItemsSource={tree} SelectionMode="Multiple" />`}
            example={
              <WinTreeView
                ItemsSource={multiSelectTree}
                SelectionMode="Multiple"
                style={{ minHeight: 280 }}
                renderItem={(item) => <WinTextBlock Text={item.Content ?? ''} />}
                onItemsSourceChange={setMultiSelectTree}
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.treeview.databinding-itemsource')}
            react={`<WinTreeView ItemsSource={data} renderItem={(item) => <WinTextBlock Text={item.Name} />} />`}
            example={
              <WinTreeView
                ItemsSource={dataSource}
                SelectionMode="Single"
                style={{ minHeight: 200 }}
                renderItem={(item) => <WinTextBlock Text={item.Name ?? ''} />}
                onItemsSourceChange={setDataSource}
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.treeview.item-template-selector')}
            react={`<WinTreeView ItemsSource={files} renderItem={...} />`}
            example={
              <WinTreeView
                ItemsSource={fileTree}
                SelectionMode="Single"
                style={{ minHeight: 200 }}
                renderItem={(item) => (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span
                      className="icon"
                      aria-hidden
                      style={{ width: 20, fontSize: 16 }}
                    >
                      {item.Type === 'Folder' ? '\uE8B7' : '\uE8A5'}
                    </span>
                    <WinTextBlock Text={item.Name ?? ''} />
                  </div>
                )}
                onItemsSourceChange={setFileTree}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
