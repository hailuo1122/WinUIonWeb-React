import WinHyperlinkButton from '../../components/WinHyperlinkButton'
import WinTextBlock from '../../components/WinTextBlock'
import './WinHomeHeaderTile.css'

type Props = {
  Title?: string
  Description?: string
  Icon?: string
  IconSrc?: string
  Link?: string
}

export default function WinHomeHeaderTile({
  Title = '',
  Description = '',
  Icon = '',
  IconSrc = '',
  Link = ''
}: Props) {
  return (
    <div className="win-home-header-tile">
      <WinHyperlinkButton className="win-home-header-tile-link" NavigateUri={Link} TargetName="_blank">
        <span className="win-home-header-tile-content">
          <span className="win-home-header-tile-source icon" aria-hidden>
            {IconSrc ? <img src={IconSrc} alt="" /> : Icon}
          </span>
          <span className="win-home-header-tile-text">
            <WinTextBlock
              className="win-home-header-tile-title"
              Text={Title}
              FontSize={14}
              FontWeight={600}
              LineHeight={20}
              TextWrapping="Wrap"
            />
            <WinTextBlock
              className="win-home-header-tile-description"
              Text={Description}
              FontSize={12}
              LineHeight={16}
              TextWrapping="Wrap"
            />
          </span>
          <span className="win-home-header-tile-open-icon icon" aria-hidden>
            &#xE8A7;
          </span>
        </span>
      </WinHyperlinkButton>
    </div>
  )
}
