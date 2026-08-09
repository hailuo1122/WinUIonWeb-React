import { useMemo, useState } from 'react'
import WinCheckBox from '../../components/WinCheckBox'
import WinControlExample from '../../components/WinControlExample'
import WinScrollViewer from '../../components/WinScrollViewer'
import WinTextBlock from '../../components/WinTextBlock'
import { useI18n } from '../../i18n'
import { usePageState } from '../../utils/pageState'
import './galleryPages.css'

export default function CheckBoxPage() {
  const { t } = useI18n()
  const { pageTheme } = usePageState('checkbox')
  const [twoState, setTwoState] = useState<boolean | null>(false)
  const [twoOutput, setTwoOutput] = useState('')
  const [threeState, setThreeState] = useState<boolean | null>(false)
  const [threeOutput, setThreeOutput] = useState('')
  const [opt1, setOpt1] = useState(false)
  const [opt2, setOpt2] = useState(true)
  const [opt3, setOpt3] = useState(false)

  const allChecked = useMemo(() => {
    const count = [opt1, opt2, opt3].filter(Boolean).length
    if (count === 3) return true
    if (count === 0) return false
    return null
  }, [opt1, opt2, opt3])

  const selectAllOutput = useMemo(() => {
    const count = [opt1, opt2, opt3].filter(Boolean).length
    if (count === 0) return t('sample.nothing-checked')
    if (count === 3) return t('sample.all-options-checked')
    return t(count === 1 ? 'sample.option-checked-count' : 'sample.options-checked-count', { count })
  }, [opt1, opt2, opt3, t])

  return (
    <WinScrollViewer className="gallery-page-scroll" VerticalScrollBarVisibility="Auto">
      <div className="gallery-item-page">
        <div className="page-heading">
          <WinTextBlock className="page-header" Text={t('text.checkbox')} />
          <WinTextBlock
            className="page-description"
            Text={t('text.checkbox-controls-let-the-user-select-a-combinat')}
            TextWrapping="WrapWholeWords"
          />
        </div>
        <div className="gallery-page-content">
          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.checkbox.two-state')}
            react={`<WinCheckBox IsChecked={checked} onIsCheckedChange={setChecked} />`}
            example={
              <WinCheckBox
                IsChecked={twoState}
                onIsCheckedChange={setTwoState}
                onChecked={() => setTwoOutput(t('sample.checkbox.you-checked'))}
                onUnchecked={() => setTwoOutput(t('sample.checkbox.you-unchecked'))}
              >
                <WinTextBlock Text={t('sample.checkbox.two-state-content')} />
              </WinCheckBox>
            }
            options={<WinTextBlock Text={twoOutput} />}
          />

          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.checkbox.three-state')}
            react={`<WinCheckBox IsThreeState IsChecked={value} onIsCheckedChange={setValue} />`}
            example={
              <WinCheckBox
                IsThreeState
                IsChecked={threeState}
                onIsCheckedChange={setThreeState}
                onChecked={() => setThreeOutput(t('sample.checkbox.you-checked'))}
                onUnchecked={() => setThreeOutput(t('sample.checkbox.you-unchecked'))}
                onIndeterminate={() => setThreeOutput('Indeterminate')}
              >
                <WinTextBlock Text={t('sample.checkbox.three-state-content')} />
              </WinCheckBox>
            }
            options={<WinTextBlock Text={threeOutput} />}
          />

          <WinControlExample
            theme={pageTheme}
            headerText={t('sample.checkbox.select-all')}
            react={`<WinCheckBox IsThreeState IsChecked={all} />`}
            example={
              <div className="vertical-stack">
                <WinCheckBox
                  IsThreeState
                  IsChecked={allChecked}
                  onChecked={() => {
                    setOpt1(true)
                    setOpt2(true)
                    setOpt3(true)
                  }}
                  onUnchecked={() => {
                    setOpt1(false)
                    setOpt2(false)
                    setOpt3(false)
                  }}
                >
                  <WinTextBlock Text={t('sample.select-all')} />
                </WinCheckBox>
                <WinCheckBox IsChecked={opt1} Margin="24,0,0,0" onIsCheckedChange={(v) => setOpt1(v === true)}>
                  <WinTextBlock Text={t('text.option-1')} />
                </WinCheckBox>
                <WinCheckBox IsChecked={opt2} Margin="24,0,0,0" onIsCheckedChange={(v) => setOpt2(v === true)}>
                  <WinTextBlock Text={t('text.option-2')} />
                </WinCheckBox>
                <WinCheckBox IsChecked={opt3} Margin="24,0,0,0" onIsCheckedChange={(v) => setOpt3(v === true)}>
                  <WinTextBlock Text={t('text.option-3')} />
                </WinCheckBox>
              </div>
            }
            options={<WinTextBlock Text={selectAllOutput} />}
          />
        </div>
      </div>
    </WinScrollViewer>
  )
}
