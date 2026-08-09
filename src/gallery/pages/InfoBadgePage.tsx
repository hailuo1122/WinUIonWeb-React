import { useState } from 'react'
import WinComboBox from '../../components/WinComboBox'
import WinControlExample from '../../components/WinControlExample'
import WinInfoBadge from '../../components/WinInfoBadge'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinSlider from '../../components/WinSlider'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

const styles = [
  { Text: 'Attention', Value: 'Attention' },
  { Text: 'Informational', Value: 'Informational' },
  { Text: 'Success', Value: 'Success' },
  { Text: 'Caution', Value: 'Caution' },
  { Text: 'Critical', Value: 'Critical' }
]

export default function InfoBadgePage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('infobadge')
  const [kind, setKind] = useState('Attention')
  const [value, setValue] = useState(5)

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.infobadge')} />
          <WinTextBlock
            className="page-description"
            Text={t('sample.infobadge.description')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.infobadge.different-styles')}
            react={`<WinInfoBadge Style="{StaticResource AttentionIconInfoBadgeStyle}" />`}
            example={
              <div className="horizontal-stack" style={{ gap: 20, alignItems: 'center' }}>
                <WinInfoBadge Style={`{StaticResource ${kind}IconInfoBadgeStyle}`} />
                <WinInfoBadge Style={`{StaticResource ${kind}ValueInfoBadgeStyle}`} Value={10} />
                <WinInfoBadge Style={`{StaticResource ${kind}DotInfoBadgeStyle}`} />
              </div>
            }
            options={
              <WinComboBox
                Header={t('sample.infobadge.styles')}
                ItemsSource={styles}
                DisplayMemberPath="Text"
                SelectedIndex={styles.findIndex((s) => s.Value === kind)}
                onSelectedItemChange={(item) => {
                  if (item && typeof item === 'object' && 'Value' in item) {
                    setKind(String(item.Value))
                  }
                }}
              />
            }
          />
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.infobadge.dynamic-value')}
            react={`<WinInfoBadge Value={value} />`}
            example={
              <div className="horizontal-stack" style={{ gap: 12, alignItems: 'center' }}>
                <WinTextBlock Text={t('sample.infobadge.inbox')} />
                <WinInfoBadge Value={value} />
              </div>
            }
            options={
              <WinSlider
                Header={t('sample.infobadge.value')}
                Value={value}
                Minimum={0}
                Maximum={99}
                Width={220}
                onValueChange={setValue}
              />
            }
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
