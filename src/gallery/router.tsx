import { Navigate, Route, Routes } from 'react-router-dom'
import AcrylicBrushPage from './pages/AcrylicBrushPage'
import AnimatedIconPage from './pages/AnimatedIconPage'
import AnimatedVisualPlayerPage from './pages/AnimatedVisualPlayerPage'
import AutoSuggestBoxPage from './pages/AutoSuggestBoxPage'
import BorderPage from './pages/BorderPage'
import BreadcrumbBarPage from './pages/BreadcrumbBarPage'
import ButtonPage from './pages/ButtonPage'
import CalendarDatePickerPage from './pages/CalendarDatePickerPage'
import CalendarViewPage from './pages/CalendarViewPage'
import CanvasPage from './pages/CanvasPage'
import CaptureElementPage from './pages/CaptureElementPage'
import ColorPage from './pages/ColorPage'
import ColorPickerPage from './pages/ColorPickerPage'
import CheckBoxPage from './pages/CheckBoxPage'
import ComboBoxPage from './pages/ComboBoxPage'
import CommandBarPage from './pages/CommandBarPage'
import CommandBarFlyoutPage from './pages/CommandBarFlyoutPage'
import CompactSizingPage from './pages/CompactSizingPage'
import ContentDialogPage from './pages/ContentDialogPage'
import DatePickerPage from './pages/DatePickerPage'
import DropDownButtonPage from './pages/DropDownButtonPage'
import ExpanderPage from './pages/ExpanderPage'
import FlipViewPage from './pages/FlipViewPage'
import FlyoutPage from './pages/FlyoutPage'
import GeometryPage from './pages/GeometryPage'
import GridPage from './pages/GridPage'
import GridViewPage from './pages/GridViewPage'
import HomePage from './pages/HomePage'
import ItemsRepeaterPage from './pages/ItemsRepeaterPage'
import ItemsViewPage from './pages/ItemsViewPage'
import HyperlinkButtonPage from './pages/HyperlinkButtonPage'
import IconElementPage from './pages/IconElementPage'
import IconographyPage from './pages/IconographyPage'
import ImagePage from './pages/ImagePage'
import InfoBadgePage from './pages/InfoBadgePage'
import InfoBarPage from './pages/InfoBarPage'
import LinePage from './pages/LinePage'
import ListBoxPage from './pages/ListBoxPage'
import ListViewPage from './pages/ListViewPage'
import MediaPlayerElementPage from './pages/MediaPlayerElementPage'
import MenuBarPage from './pages/MenuBarPage'
import MenuFlyoutPage from './pages/MenuFlyoutPage'
import NavigationViewPage from './pages/NavigationViewPage'
import NumberBoxPage from './pages/NumberBoxPage'
import ParallaxViewPage from './pages/ParallaxViewPage'
import PipsPagerPage from './pages/PipsPagerPage'
import PasswordBoxPage from './pages/PasswordBoxPage'
import PersonPicturePage from './pages/PersonPicturePage'
import PivotPage from './pages/PivotPage'
import PopupPage from './pages/PopupPage'
import ProgressBarPage from './pages/ProgressBarPage'
import ProgressRingPage from './pages/ProgressRingPage'
import PullToRefreshPage from './pages/PullToRefreshPage'
import RadialGradientBrushPage from './pages/RadialGradientBrushPage'
import RadioButtonPage from './pages/RadioButtonPage'
import RatingPage from './pages/RatingPage'
import RelativePanelPage from './pages/RelativePanelPage'
import RepeatButtonPage from './pages/RepeatButtonPage'
import ResourcesPage from './pages/ResourcesPage'
import RichEditBoxPage from './pages/RichEditBoxPage'
import RichTextBlockPage from './pages/RichTextBlockPage'
import ScrollViewPage from './pages/ScrollViewPage'
import ScrollViewerPage from './pages/ScrollViewerPage'
import SelectorBarPage from './pages/SelectorBarPage'
import SemanticZoomPage from './pages/SemanticZoomPage'
import SettingsPage from './pages/SettingsPage'
import SliderPage from './pages/SliderPage'
import SplitButtonPage from './pages/SplitButtonPage'
import SplitViewPage from './pages/SplitViewPage'
import StackPanelPage from './pages/StackPanelPage'
import StandardUICommandPage from './pages/StandardUICommandPage'
import StylePage from './pages/StylePage'
import SwipeControlPage from './pages/SwipeControlPage'
import SystemBackdropsPage from './pages/SystemBackdropsPage'
import TeachingTipPage from './pages/TeachingTipPage'
import TextBlockPage from './pages/TextBlockPage'
import TextBoxPage from './pages/TextBoxPage'
import ThemeShadowPage from './pages/ThemeShadowPage'
import TimePickerPage from './pages/TimePickerPage'
import ToggleButtonPage from './pages/ToggleButtonPage'
import ToggleSplitButtonPage from './pages/ToggleSplitButtonPage'
import ToggleSwitchPage from './pages/ToggleSwitchPage'
import ToolTipPage from './pages/ToolTipPage'
import TreeViewPage from './pages/TreeViewPage'
import TypographyPage from './pages/TypographyPage'
import VariableSizedWrapGridPage from './pages/VariableSizedWrapGridPage'
import ViewboxPage from './pages/ViewboxPage'
import XamlUICommandPage from './pages/XamlUICommandPage'

export const pageTags = new Set([
  'home',
  'button',
  'repeatbutton',
  'togglebutton',
  'hyperlinkbutton',
  'dropdownbutton',
  'splitbutton',
  'togglesplitbutton',
  'checkbox',
  'colorpicker',
  'combobox',
  'radiobutton',
  'rating',
  'toggleswitch',
  'slider',
  'textbox',
  'numberbox',
  'passwordbox',
  'autosuggestbox',
  'progressbar',
  'progressring',
  'infobar',
  'infobadge',
  'contentdialog',
  'flyout',
  'menuflyout',
  'teachingtip',
  'tooltip',
  'popup',
  'listview',
  'listbox',
  'flipview',
  'gridview',
  'itemsrepeater',
  'treeview',
  'pulltorefresh',
  'personpicture',
  'image',
  'border',
  'canvas',
  'expander',
  'grid',
  'relativepanel',
  'splitview',
  'stackpanel',
  'viewbox',
  'calendardatepicker',
  'calendarview',
  'datepicker',
  'timepicker',
  'commandbar',
  'menubar',
  'breadcrumbbar',
  'pivot',
  'selectorbar',
  'pipspager',
  'scrollviewer',
  'scrollview',
  'textblock',
  'richtextblock',
  'richeditbox',
  'commandbarflyout',
  'swipecontrol',
  'itemsview',
  'semanticzoom',
  'navigationview',
  'variablesizedwrapgrid',
  'parallaxview',
  'standarduicommand',
  'xamluicommand',
  'mediaplayerelement',
  'animatedvisualplayer',
  'animatedicon',
  'captureelement',
  'acrylic',
  'radialgradientbrush',
  'themeshadow',
  'systembackdrops',
  'colors',
  'geometry',
  'line',
  'iconelement',
  'iconography',
  'typography',
  'compactsizing',
  'xamlresources',
  'xamlstyles',
  'settings'
])

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/button" element={<ButtonPage />} />
      <Route path="/repeatbutton" element={<RepeatButtonPage />} />
      <Route path="/togglebutton" element={<ToggleButtonPage />} />
      <Route path="/hyperlinkbutton" element={<HyperlinkButtonPage />} />
      <Route path="/dropdownbutton" element={<DropDownButtonPage />} />
      <Route path="/splitbutton" element={<SplitButtonPage />} />
      <Route path="/togglesplitbutton" element={<ToggleSplitButtonPage />} />
      <Route path="/checkbox" element={<CheckBoxPage />} />
      <Route path="/colorpicker" element={<ColorPickerPage />} />
      <Route path="/combobox" element={<ComboBoxPage />} />
      <Route path="/radiobutton" element={<RadioButtonPage />} />
      <Route path="/rating" element={<RatingPage />} />
      <Route path="/toggleswitch" element={<ToggleSwitchPage />} />
      <Route path="/slider" element={<SliderPage />} />
      <Route path="/textbox" element={<TextBoxPage />} />
      <Route path="/textblock" element={<TextBlockPage />} />
      <Route path="/numberbox" element={<NumberBoxPage />} />
      <Route path="/passwordbox" element={<PasswordBoxPage />} />
      <Route path="/autosuggestbox" element={<AutoSuggestBoxPage />} />
      <Route path="/progressbar" element={<ProgressBarPage />} />
      <Route path="/progressring" element={<ProgressRingPage />} />
      <Route path="/infobar" element={<InfoBarPage />} />
      <Route path="/infobadge" element={<InfoBadgePage />} />
      <Route path="/contentdialog" element={<ContentDialogPage />} />
      <Route path="/flyout" element={<FlyoutPage />} />
      <Route path="/menuflyout" element={<MenuFlyoutPage />} />
      <Route path="/teachingtip" element={<TeachingTipPage />} />
      <Route path="/tooltip" element={<ToolTipPage />} />
      <Route path="/popup" element={<PopupPage />} />
      <Route path="/listview" element={<ListViewPage />} />
      <Route path="/listbox" element={<ListBoxPage />} />
      <Route path="/flipview" element={<FlipViewPage />} />
      <Route path="/gridview" element={<GridViewPage />} />
      <Route path="/itemsrepeater" element={<ItemsRepeaterPage />} />
      <Route path="/treeview" element={<TreeViewPage />} />
      <Route path="/pulltorefresh" element={<PullToRefreshPage />} />
      <Route path="/personpicture" element={<PersonPicturePage />} />
      <Route path="/image" element={<ImagePage />} />
      <Route path="/border" element={<BorderPage />} />
      <Route path="/canvas" element={<CanvasPage />} />
      <Route path="/expander" element={<ExpanderPage />} />
      <Route path="/grid" element={<GridPage />} />
      <Route path="/relativepanel" element={<RelativePanelPage />} />
      <Route path="/splitview" element={<SplitViewPage />} />
      <Route path="/stackpanel" element={<StackPanelPage />} />
      <Route path="/viewbox" element={<ViewboxPage />} />
      <Route path="/calendardatepicker" element={<CalendarDatePickerPage />} />
      <Route path="/calendarview" element={<CalendarViewPage />} />
      <Route path="/datepicker" element={<DatePickerPage />} />
      <Route path="/timepicker" element={<TimePickerPage />} />
      <Route path="/commandbar" element={<CommandBarPage />} />
      <Route path="/menubar" element={<MenuBarPage />} />
      <Route path="/breadcrumbbar" element={<BreadcrumbBarPage />} />
      <Route path="/pivot" element={<PivotPage />} />
      <Route path="/selectorbar" element={<SelectorBarPage />} />
      <Route path="/pipspager" element={<PipsPagerPage />} />
      <Route path="/scrollviewer" element={<ScrollViewerPage />} />
      <Route path="/scrollview" element={<ScrollViewPage />} />
      <Route path="/richtextblock" element={<RichTextBlockPage />} />
      <Route path="/richeditbox" element={<RichEditBoxPage />} />
      <Route path="/commandbarflyout" element={<CommandBarFlyoutPage />} />
      <Route path="/swipecontrol" element={<SwipeControlPage />} />
      <Route path="/itemsview" element={<ItemsViewPage />} />
      <Route path="/semanticzoom" element={<SemanticZoomPage />} />
      <Route path="/navigationview" element={<NavigationViewPage />} />
      <Route path="/variablesizedwrapgrid" element={<VariableSizedWrapGridPage />} />
      <Route path="/parallaxview" element={<ParallaxViewPage />} />
      <Route path="/standarduicommand" element={<StandardUICommandPage />} />
      <Route path="/xamluicommand" element={<XamlUICommandPage />} />
      <Route path="/mediaplayerelement" element={<MediaPlayerElementPage />} />
      <Route path="/animatedvisualplayer" element={<AnimatedVisualPlayerPage />} />
      <Route path="/animatedicon" element={<AnimatedIconPage />} />
      <Route path="/captureelement" element={<CaptureElementPage />} />
      <Route path="/acrylic" element={<AcrylicBrushPage />} />
      <Route path="/radialgradientbrush" element={<RadialGradientBrushPage />} />
      <Route path="/themeshadow" element={<ThemeShadowPage />} />
      <Route path="/systembackdrops" element={<SystemBackdropsPage />} />
      <Route path="/colors" element={<ColorPage />} />
      <Route path="/geometry" element={<GeometryPage />} />
      <Route path="/line" element={<LinePage />} />
      <Route path="/iconelement" element={<IconElementPage />} />
      <Route path="/iconography" element={<IconographyPage />} />
      <Route path="/typography" element={<TypographyPage />} />
      <Route path="/compactsizing" element={<CompactSizingPage />} />
      <Route path="/xamlresources" element={<ResourcesPage />} />
      <Route path="/xamlstyles" element={<StylePage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  )
}
