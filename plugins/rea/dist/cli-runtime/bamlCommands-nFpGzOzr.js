import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { decodeLimit, decodeUtf8PreservingBomOrNull, init_internalInvariant, init_parseFailure, init_strictUtf8, invariantViolation, malformedInput, truncatedInput, unsupportedInput } from "./cliOutput-BEhRRYpR.js";
import { BinaryReader, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { init_parseFailureAnalysisError, isParseLimit, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactResourceScope, closeArtifactScope, init_ArtifactResourceScope, init_StableArtifactFailure, init_resources } from "./resources-CK9M-Lve.js";
import { contractNamed, evidencePath, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { CoverageAccumulator, init_coverageAccumulator } from "./coverageAccumulator-DgxE2Gj-.js";
import { init_dotnetResources, readInt7 } from "./dotnetResources-DsARovk2.js";
import { artifactFileSizeConstraintFor, init_classifyProviderFailure, init_offlineArtifactFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { BAML_FORMAT, bamlBudgetLimit, bamlDocumentSchema, init_baml as init_baml$1, inspectBamlInputSchema } from "./baml-D3rDuJc8.js";
import { deliverWithService, init_contractCommandRunners } from "./contractCommandRunners-BDMjRzE2.js";
import { ArtifactProviderService, init_ArtifactProviderService } from "./ArtifactProviderService-I_2jdcvV.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { fileOffsetRangeLocation, init_artifactRange } from "./artifactRange-Ro2Btpjf.js";
import { init_observedFileEvidence, observedFileEvidence } from "./observedFileEvidence-BEFRzJs_.js";
import { init_inspectBufferedArtifact, inspectBufferedArtifact } from "./inspectBufferedArtifact-D7FYung_.js";
import { BAML_TOOL_CONTRACTS, init_bamlToolContracts } from "./bamlToolContracts-B5elFeDA.js";

// dist/application/managed/BamlService.js
var OPERATION$1, BamlService;
function init_BamlService() {
	return (init_BamlService = __esmMin((() => {
		init_ArtifactProviderService();
		init_artifactRange();
		init_baml$1();
		init_observedFileEvidence();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "inspect_baml";
		BamlService = class extends ArtifactProviderService {
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectBamlInputSchema,
					outputSchema: bamlDocumentSchema,
					provider: this.provider,
					invalidOutputMessage: "BAML provider returned malformed output or changed artifact identity.",
					validateReport: (report, parameters) => report.artifact.path === parameters.path && report.artifact.bytes <= parameters.max_file_bytes && report.coverage.records <= parameters.max_records && report.coverage.elements <= parameters.max_elements && report.elements.length === report.coverage.elements,
					buildEvidence: (value, identity, parameters) => observedFileEvidence(value, identity, OPERATION$1, parameters, [fileOffsetRangeLocation(0, 28), fileOffsetRangeLocation(28, value.artifact.bytes)])
				}, rawInput, options);
			}
		};
	})))();
}

// dist/dotnet/baml/BamlProviderIdentity.js
var BAML_PROVIDER_IDENTITY;
function init_BamlProviderIdentity() {
	return (init_BamlProviderIdentity = __esmMin((() => {
		BAML_PROVIDER_IDENTITY = {
			id: "rea-baml",
			name: "REA WPF BAML reader",
			version: "1"
		};
	})))();
}

// dist/domain/managed/wpfBamlKnownTypes.js
var WPF_BAML_KNOWN_SOURCE, WPF_BAML_KNOWN_TYPES, WPF_BAML_KNOWN_PROPERTIES, WPF_BAML_KNOWN_STRINGS;
function init_wpfBamlKnownTypes() {
	return (init_wpfBamlKnownTypes = __esmMin((() => {
		WPF_BAML_KNOWN_SOURCE = "dotnet/wpf bddc4298";
		WPF_BAML_KNOWN_TYPES = [
			["System.Windows.Controls.AccessText", "PresentationFramework"],
			["System.Windows.Controls.AdornedElementPlaceholder", "PresentationFramework"],
			["System.Windows.Documents.Adorner", "PresentationFramework"],
			["System.Windows.Documents.AdornerDecorator", "PresentationFramework"],
			["System.Windows.Documents.AdornerLayer", "PresentationFramework"],
			["System.Windows.Media.Media3D.AffineTransform3D", "PresentationCore"],
			["System.Windows.Media.Media3D.AmbientLight", "PresentationCore"],
			["System.Windows.Documents.AnchoredBlock", "PresentationFramework"],
			["System.Windows.Media.Animation.Animatable", "PresentationCore"],
			["System.Windows.Media.Animation.AnimationClock", "PresentationCore"],
			["System.Windows.Media.Animation.AnimationTimeline", "PresentationCore"],
			["System.Windows.Application", "PresentationFramework"],
			["System.Windows.Media.ArcSegment", "PresentationCore"],
			["System.Windows.Markup.ArrayExtension", "PresentationFramework"],
			["System.Windows.Media.Media3D.AxisAngleRotation3D", "PresentationCore"],
			["System.Windows.Media.Converters.BaseIListConverter", "PresentationCore"],
			["System.Windows.Media.Animation.BeginStoryboard", "PresentationFramework"],
			["System.Windows.Media.Effects.BevelBitmapEffect", "PresentationCore"],
			["System.Windows.Media.BezierSegment", "PresentationCore"],
			["System.Windows.Data.Binding", "PresentationFramework"],
			["System.Windows.Data.BindingBase", "PresentationFramework"],
			["System.Windows.Data.BindingExpression", "PresentationFramework"],
			["System.Windows.Data.BindingExpressionBase", "PresentationFramework"],
			["System.Windows.Data.BindingListCollectionView", "PresentationFramework"],
			["System.Windows.Media.Imaging.BitmapDecoder", "PresentationCore"],
			["System.Windows.Media.Effects.BitmapEffect", "PresentationCore"],
			["System.Windows.Media.Effects.BitmapEffectCollection", "PresentationCore"],
			["System.Windows.Media.Effects.BitmapEffectGroup", "PresentationCore"],
			["System.Windows.Media.Effects.BitmapEffectInput", "PresentationCore"],
			["System.Windows.Media.Imaging.BitmapEncoder", "PresentationCore"],
			["System.Windows.Media.Imaging.BitmapFrame", "PresentationCore"],
			["System.Windows.Media.Imaging.BitmapImage", "PresentationCore"],
			["System.Windows.Media.Imaging.BitmapMetadata", "PresentationCore"],
			["System.Windows.Media.Imaging.BitmapPalette", "PresentationCore"],
			["System.Windows.Media.Imaging.BitmapSource", "PresentationCore"],
			["System.Windows.Documents.Block", "PresentationFramework"],
			["System.Windows.Documents.BlockUIContainer", "PresentationFramework"],
			["System.Windows.Media.Effects.BlurBitmapEffect", "PresentationCore"],
			["System.Windows.Media.Imaging.BmpBitmapDecoder", "PresentationCore"],
			["System.Windows.Media.Imaging.BmpBitmapEncoder", "PresentationCore"],
			["System.Windows.Documents.Bold", "PresentationFramework"],
			["System.Windows.Media.Converters.BoolIListConverter", "PresentationCore"],
			["System.Boolean", null],
			["System.Windows.Media.Animation.BooleanAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.BooleanAnimationUsingKeyFrames", "PresentationCore"],
			["System.ComponentModel.BooleanConverter", null],
			["System.Windows.Media.Animation.BooleanKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.BooleanKeyFrameCollection", "PresentationCore"],
			["System.Windows.Controls.BooleanToVisibilityConverter", "PresentationFramework"],
			["System.Windows.Controls.Border", "PresentationFramework"],
			["System.Windows.Controls.BorderGapMaskConverter", "PresentationFramework"],
			["System.Windows.Media.Brush", "PresentationCore"],
			["System.Windows.Media.BrushConverter", "PresentationCore"],
			["System.Windows.Controls.Primitives.BulletDecorator", "PresentationFramework"],
			["System.Windows.Controls.Button", "PresentationFramework"],
			["System.Windows.Controls.Primitives.ButtonBase", "PresentationFramework"],
			["System.Byte", null],
			["System.Windows.Media.Animation.ByteAnimation", "PresentationCore"],
			["System.Windows.Media.Animation.ByteAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.ByteAnimationUsingKeyFrames", "PresentationCore"],
			["System.ComponentModel.ByteConverter", null],
			["System.Windows.Media.Animation.ByteKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.ByteKeyFrameCollection", "PresentationCore"],
			["System.Windows.Media.Imaging.CachedBitmap", "PresentationCore"],
			["System.Windows.Media.Media3D.Camera", "PresentationCore"],
			["System.Windows.Controls.Canvas", "PresentationFramework"],
			["System.Char", null],
			["System.Windows.Media.Animation.CharAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.CharAnimationUsingKeyFrames", "PresentationCore"],
			["System.ComponentModel.CharConverter", null],
			["System.Windows.Media.Converters.CharIListConverter", "PresentationCore"],
			["System.Windows.Media.Animation.CharKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.CharKeyFrameCollection", "PresentationCore"],
			["System.Windows.Controls.CheckBox", "PresentationFramework"],
			["System.Windows.Media.Animation.Clock", "PresentationCore"],
			["System.Windows.Media.Animation.ClockController", "PresentationCore"],
			["System.Windows.Media.Animation.ClockGroup", "PresentationCore"],
			["System.Windows.Data.CollectionContainer", "PresentationFramework"],
			["System.Windows.Data.CollectionView", "PresentationFramework"],
			["System.Windows.Data.CollectionViewSource", "PresentationFramework"],
			["System.Windows.Media.Color", "PresentationCore"],
			["System.Windows.Media.Animation.ColorAnimation", "PresentationCore"],
			["System.Windows.Media.Animation.ColorAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.ColorAnimationUsingKeyFrames", "PresentationCore"],
			["System.Windows.Media.Imaging.ColorConvertedBitmap", "PresentationCore"],
			["System.Windows.ColorConvertedBitmapExtension", "PresentationFramework"],
			["System.Windows.Media.ColorConverter", "PresentationCore"],
			["System.Windows.Media.Animation.ColorKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.ColorKeyFrameCollection", "PresentationCore"],
			["System.Windows.Controls.ColumnDefinition", "PresentationFramework"],
			["System.Windows.Media.CombinedGeometry", "PresentationCore"],
			["System.Windows.Controls.ComboBox", "PresentationFramework"],
			["System.Windows.Controls.ComboBoxItem", "PresentationFramework"],
			["System.Windows.Input.CommandConverter", "PresentationFramework"],
			["System.Windows.ComponentResourceKey", "PresentationFramework"],
			["System.Windows.Markup.ComponentResourceKeyConverter", "PresentationFramework"],
			["System.Windows.Media.CompositionTarget", "PresentationCore"],
			["System.Windows.Condition", "PresentationFramework"],
			["System.Windows.Media.ContainerVisual", "PresentationCore"],
			["System.Windows.Controls.ContentControl", "PresentationFramework"],
			["System.Windows.ContentElement", "PresentationCore"],
			["System.Windows.Controls.ContentPresenter", "PresentationFramework"],
			["System.Windows.Markup.ContentPropertyAttribute", "WindowsBase"],
			["System.Windows.Markup.ContentWrapperAttribute", "WindowsBase"],
			["System.Windows.Controls.ContextMenu", "PresentationFramework"],
			["System.Windows.Controls.ContextMenuService", "PresentationFramework"],
			["System.Windows.Controls.Control", "PresentationFramework"],
			["System.Windows.Controls.ControlTemplate", "PresentationFramework"],
			["System.Windows.Media.Animation.ControllableStoryboardAction", "PresentationFramework"],
			["System.Windows.CornerRadius", "PresentationFramework"],
			["System.Windows.CornerRadiusConverter", "PresentationFramework"],
			["System.Windows.Media.Imaging.CroppedBitmap", "PresentationCore"],
			["System.Globalization.CultureInfo", null],
			["System.ComponentModel.CultureInfoConverter", null],
			["System.Windows.CultureInfoIetfLanguageTagConverter", "PresentationCore"],
			["System.Windows.Input.Cursor", "PresentationCore"],
			["System.Windows.Input.CursorConverter", "PresentationCore"],
			["System.Windows.Media.DashStyle", "PresentationCore"],
			["System.Windows.Data.DataChangedEventManager", "PresentationFramework"],
			["System.Windows.DataTemplate", "PresentationFramework"],
			["System.Windows.DataTemplateKey", "PresentationFramework"],
			["System.Windows.DataTrigger", "PresentationFramework"],
			["System.DateTime", null],
			["System.ComponentModel.DateTimeConverter", null],
			["System.Windows.Markup.DateTimeConverter2", null],
			["System.Decimal", null],
			["System.Windows.Media.Animation.DecimalAnimation", "PresentationCore"],
			["System.Windows.Media.Animation.DecimalAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.DecimalAnimationUsingKeyFrames", "PresentationCore"],
			["System.ComponentModel.DecimalConverter", null],
			["System.Windows.Media.Animation.DecimalKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DecimalKeyFrameCollection", "PresentationCore"],
			["System.Windows.Controls.Decorator", "PresentationFramework"],
			["System.Windows.Controls.DefinitionBase", "PresentationFramework"],
			["System.Windows.DependencyObject", "WindowsBase"],
			["System.Windows.DependencyProperty", "WindowsBase"],
			["System.Windows.Markup.DependencyPropertyConverter", "PresentationFramework"],
			["System.Windows.DialogResultConverter", "PresentationFramework"],
			["System.Windows.Media.Media3D.DiffuseMaterial", "PresentationCore"],
			["System.Windows.Media.Media3D.DirectionalLight", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteBooleanKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteByteKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteCharKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteColorKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteDecimalKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteDoubleKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteInt16KeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteInt32KeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteInt64KeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteMatrixKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteObjectKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscretePoint3DKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscretePointKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteQuaternionKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteRectKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteRotation3DKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteSingleKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteSizeKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteStringKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteThicknessKeyFrame", "PresentationFramework"],
			["System.Windows.Media.Animation.DiscreteVector3DKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DiscreteVectorKeyFrame", "PresentationCore"],
			["System.Windows.Controls.DockPanel", "PresentationFramework"],
			["System.Windows.Controls.Primitives.DocumentPageView", "PresentationFramework"],
			["System.Windows.Documents.DocumentReference", "PresentationFramework"],
			["System.Windows.Controls.DocumentViewer", "PresentationFramework"],
			["System.Windows.Controls.Primitives.DocumentViewerBase", "PresentationFramework"],
			["System.Double", null],
			["System.Windows.Media.Animation.DoubleAnimation", "PresentationCore"],
			["System.Windows.Media.Animation.DoubleAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.DoubleAnimationUsingKeyFrames", "PresentationCore"],
			["System.Windows.Media.Animation.DoubleAnimationUsingPath", "PresentationCore"],
			["System.Windows.Media.DoubleCollection", "PresentationCore"],
			["System.Windows.Media.DoubleCollectionConverter", "PresentationCore"],
			["System.ComponentModel.DoubleConverter", null],
			["System.Windows.Media.Converters.DoubleIListConverter", "PresentationCore"],
			["System.Windows.Media.Animation.DoubleKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.DoubleKeyFrameCollection", "PresentationCore"],
			["System.Windows.Media.Drawing", "PresentationCore"],
			["System.Windows.Media.DrawingBrush", "PresentationCore"],
			["System.Windows.Media.DrawingCollection", "PresentationCore"],
			["System.Windows.Media.DrawingContext", "PresentationCore"],
			["System.Windows.Media.DrawingGroup", "PresentationCore"],
			["System.Windows.Media.DrawingImage", "PresentationCore"],
			["System.Windows.Media.DrawingVisual", "PresentationCore"],
			["System.Windows.Media.Effects.DropShadowBitmapEffect", "PresentationCore"],
			["System.Windows.Duration", "PresentationCore"],
			["System.Windows.DurationConverter", "PresentationCore"],
			["System.Windows.DynamicResourceExtension", "PresentationFramework"],
			["System.Windows.DynamicResourceExtensionConverter", "PresentationFramework"],
			["System.Windows.Shapes.Ellipse", "PresentationFramework"],
			["System.Windows.Media.EllipseGeometry", "PresentationCore"],
			["System.Windows.Media.Effects.EmbossBitmapEffect", "PresentationCore"],
			["System.Windows.Media.Media3D.EmissiveMaterial", "PresentationCore"],
			["System.ComponentModel.EnumConverter", null],
			["System.Windows.EventManager", "PresentationCore"],
			["System.Windows.EventSetter", "PresentationFramework"],
			["System.Windows.EventTrigger", "PresentationFramework"],
			["System.Windows.Controls.Expander", "PresentationFramework"],
			["System.Windows.Expression", "WindowsBase"],
			["System.Windows.ExpressionConverter", "WindowsBase"],
			["System.Windows.Documents.Figure", "PresentationFramework"],
			["System.Windows.FigureLength", "PresentationFramework"],
			["System.Windows.FigureLengthConverter", "PresentationFramework"],
			["System.Windows.Documents.FixedDocument", "PresentationFramework"],
			["System.Windows.Documents.FixedDocumentSequence", "PresentationFramework"],
			["System.Windows.Documents.FixedPage", "PresentationFramework"],
			["System.Windows.Documents.Floater", "PresentationFramework"],
			["System.Windows.Documents.FlowDocument", "PresentationFramework"],
			["System.Windows.Controls.FlowDocumentPageViewer", "PresentationFramework"],
			["System.Windows.Controls.FlowDocumentReader", "PresentationFramework"],
			["System.Windows.Controls.FlowDocumentScrollViewer", "PresentationFramework"],
			["System.Windows.Input.FocusManager", "PresentationCore"],
			["System.Windows.Media.FontFamily", "PresentationCore"],
			["System.Windows.Media.FontFamilyConverter", "PresentationCore"],
			["System.Windows.FontSizeConverter", "PresentationFramework"],
			["System.Windows.FontStretch", "PresentationCore"],
			["System.Windows.FontStretchConverter", "PresentationCore"],
			["System.Windows.FontStyle", "PresentationCore"],
			["System.Windows.FontStyleConverter", "PresentationCore"],
			["System.Windows.FontWeight", "PresentationCore"],
			["System.Windows.FontWeightConverter", "PresentationCore"],
			["System.Windows.Media.Imaging.FormatConvertedBitmap", "PresentationCore"],
			["System.Windows.Controls.Frame", "PresentationFramework"],
			["System.Windows.FrameworkContentElement", "PresentationFramework"],
			["System.Windows.FrameworkElement", "PresentationFramework"],
			["System.Windows.FrameworkElementFactory", "PresentationFramework"],
			["System.Windows.FrameworkPropertyMetadata", "PresentationFramework"],
			["System.Windows.FrameworkPropertyMetadataOptions", "PresentationFramework"],
			["System.Windows.Documents.FrameworkRichTextComposition", "PresentationFramework"],
			["System.Windows.FrameworkTemplate", "PresentationFramework"],
			["System.Windows.Documents.FrameworkTextComposition", "PresentationFramework"],
			["System.Windows.Freezable", "WindowsBase"],
			["System.Windows.Media.GeneralTransform", "PresentationCore"],
			["System.Windows.Media.GeneralTransformCollection", "PresentationCore"],
			["System.Windows.Media.GeneralTransformGroup", "PresentationCore"],
			["System.Windows.Media.Geometry", "PresentationCore"],
			["System.Windows.Media.Media3D.Geometry3D", "PresentationCore"],
			["System.Windows.Media.GeometryCollection", "PresentationCore"],
			["System.Windows.Media.GeometryConverter", "PresentationCore"],
			["System.Windows.Media.GeometryDrawing", "PresentationCore"],
			["System.Windows.Media.GeometryGroup", "PresentationCore"],
			["System.Windows.Media.Media3D.GeometryModel3D", "PresentationCore"],
			["System.Windows.Ink.GestureRecognizer", "PresentationCore"],
			["System.Windows.Media.Imaging.GifBitmapDecoder", "PresentationCore"],
			["System.Windows.Media.Imaging.GifBitmapEncoder", "PresentationCore"],
			["System.Windows.Media.GlyphRun", "PresentationCore"],
			["System.Windows.Media.GlyphRunDrawing", "PresentationCore"],
			["System.Windows.Media.GlyphTypeface", "PresentationCore"],
			["System.Windows.Documents.Glyphs", "PresentationFramework"],
			["System.Windows.Media.GradientBrush", "PresentationCore"],
			["System.Windows.Media.GradientStop", "PresentationCore"],
			["System.Windows.Media.GradientStopCollection", "PresentationCore"],
			["System.Windows.Controls.Grid", "PresentationFramework"],
			["System.Windows.GridLength", "PresentationFramework"],
			["System.Windows.GridLengthConverter", "PresentationFramework"],
			["System.Windows.Controls.GridSplitter", "PresentationFramework"],
			["System.Windows.Controls.GridView", "PresentationFramework"],
			["System.Windows.Controls.GridViewColumn", "PresentationFramework"],
			["System.Windows.Controls.GridViewColumnHeader", "PresentationFramework"],
			["System.Windows.Controls.GridViewHeaderRowPresenter", "PresentationFramework"],
			["System.Windows.Controls.GridViewRowPresenter", "PresentationFramework"],
			["System.Windows.Controls.Primitives.GridViewRowPresenterBase", "PresentationFramework"],
			["System.Windows.Controls.GroupBox", "PresentationFramework"],
			["System.Windows.Controls.GroupItem", "PresentationFramework"],
			["System.Guid", null],
			["System.ComponentModel.GuidConverter", null],
			["System.Windows.Media.GuidelineSet", "PresentationCore"],
			["System.Windows.Controls.HeaderedContentControl", "PresentationFramework"],
			["System.Windows.Controls.HeaderedItemsControl", "PresentationFramework"],
			["System.Windows.HierarchicalDataTemplate", "PresentationFramework"],
			["System.Windows.Media.HostVisual", "PresentationCore"],
			["System.Windows.Documents.Hyperlink", "PresentationFramework"],
			["System.Windows.Markup.IAddChild", "PresentationCore"],
			["System.Windows.Markup.IAddChildInternal", "PresentationCore"],
			["System.Windows.Input.ICommand", "PresentationCore"],
			["System.Windows.Markup.IComponentConnector", "WindowsBase"],
			["System.Windows.Markup.INameScope", "WindowsBase"],
			["System.Windows.Markup.IStyleConnector", "PresentationFramework"],
			["System.Windows.Media.Imaging.IconBitmapDecoder", "PresentationCore"],
			["System.Windows.Controls.Image", "PresentationFramework"],
			["System.Windows.Media.ImageBrush", "PresentationCore"],
			["System.Windows.Media.ImageDrawing", "PresentationCore"],
			["System.Windows.Media.ImageMetadata", "PresentationCore"],
			["System.Windows.Media.ImageSource", "PresentationCore"],
			["System.Windows.Media.ImageSourceConverter", "PresentationCore"],
			["System.Windows.Media.Imaging.InPlaceBitmapMetadataWriter", "PresentationCore"],
			["System.Windows.Controls.InkCanvas", "PresentationFramework"],
			["System.Windows.Controls.InkPresenter", "PresentationFramework"],
			["System.Windows.Documents.Inline", "PresentationFramework"],
			["System.Windows.Documents.InlineCollection", "PresentationFramework"],
			["System.Windows.Documents.InlineUIContainer", "PresentationFramework"],
			["System.Windows.Input.InputBinding", "PresentationCore"],
			["System.Windows.Input.InputDevice", "PresentationCore"],
			["System.Windows.Input.InputLanguageManager", "PresentationCore"],
			["System.Windows.Input.InputManager", "PresentationCore"],
			["System.Windows.Input.InputMethod", "PresentationCore"],
			["System.Windows.Input.InputScope", "PresentationCore"],
			["System.Windows.Input.InputScopeConverter", "PresentationCore"],
			["System.Windows.Input.InputScopeName", "PresentationCore"],
			["System.Windows.Input.InputScopeNameConverter", "PresentationCore"],
			["System.Int16", null],
			["System.Windows.Media.Animation.Int16Animation", "PresentationCore"],
			["System.Windows.Media.Animation.Int16AnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.Int16AnimationUsingKeyFrames", "PresentationCore"],
			["System.ComponentModel.Int16Converter", null],
			["System.Windows.Media.Animation.Int16KeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.Int16KeyFrameCollection", "PresentationCore"],
			["System.Int32", null],
			["System.Windows.Media.Animation.Int32Animation", "PresentationCore"],
			["System.Windows.Media.Animation.Int32AnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.Int32AnimationUsingKeyFrames", "PresentationCore"],
			["System.Windows.Media.Int32Collection", "PresentationCore"],
			["System.Windows.Media.Int32CollectionConverter", "PresentationCore"],
			["System.ComponentModel.Int32Converter", null],
			["System.Windows.Media.Animation.Int32KeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.Int32KeyFrameCollection", "PresentationCore"],
			["System.Windows.Int32Rect", "WindowsBase"],
			["System.Windows.Int32RectConverter", "WindowsBase"],
			["System.Int64", null],
			["System.Windows.Media.Animation.Int64Animation", "PresentationCore"],
			["System.Windows.Media.Animation.Int64AnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.Int64AnimationUsingKeyFrames", "PresentationCore"],
			["System.ComponentModel.Int64Converter", null],
			["System.Windows.Media.Animation.Int64KeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.Int64KeyFrameCollection", "PresentationCore"],
			["System.Windows.Documents.Italic", "PresentationFramework"],
			["System.Windows.Controls.ItemCollection", "PresentationFramework"],
			["System.Windows.Controls.ItemsControl", "PresentationFramework"],
			["System.Windows.Controls.ItemsPanelTemplate", "PresentationFramework"],
			["System.Windows.Controls.ItemsPresenter", "PresentationFramework"],
			["System.Windows.Navigation.JournalEntry", "PresentationFramework"],
			["System.Windows.Navigation.JournalEntryListConverter", "PresentationFramework"],
			["System.Windows.Navigation.JournalEntryUnifiedViewConverter", "PresentationFramework"],
			["System.Windows.Media.Imaging.JpegBitmapDecoder", "PresentationCore"],
			["System.Windows.Media.Imaging.JpegBitmapEncoder", "PresentationCore"],
			["System.Windows.Input.KeyBinding", "PresentationCore"],
			["System.Windows.Input.KeyConverter", "WindowsBase"],
			["System.Windows.Input.KeyGesture", "PresentationCore"],
			["System.Windows.Input.KeyGestureConverter", "PresentationCore"],
			["System.Windows.Media.Animation.KeySpline", "PresentationCore"],
			["System.Windows.KeySplineConverter", "PresentationCore"],
			["System.Windows.Media.Animation.KeyTime", "PresentationCore"],
			["System.Windows.KeyTimeConverter", "PresentationCore"],
			["System.Windows.Input.KeyboardDevice", "PresentationCore"],
			["System.Windows.Controls.Label", "PresentationFramework"],
			["System.Windows.Media.Imaging.LateBoundBitmapDecoder", "PresentationCore"],
			["System.Windows.LengthConverter", "PresentationFramework"],
			["System.Windows.Media.Media3D.Light", "PresentationCore"],
			["System.Windows.Shapes.Line", "PresentationFramework"],
			["System.Windows.Documents.LineBreak", "PresentationFramework"],
			["System.Windows.Media.LineGeometry", "PresentationCore"],
			["System.Windows.Media.LineSegment", "PresentationCore"],
			["System.Windows.Media.Animation.LinearByteKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.LinearColorKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.LinearDecimalKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.LinearDoubleKeyFrame", "PresentationCore"],
			["System.Windows.Media.LinearGradientBrush", "PresentationCore"],
			["System.Windows.Media.Animation.LinearInt16KeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.LinearInt32KeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.LinearInt64KeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.LinearPoint3DKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.LinearPointKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.LinearQuaternionKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.LinearRectKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.LinearRotation3DKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.LinearSingleKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.LinearSizeKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.LinearThicknessKeyFrame", "PresentationFramework"],
			["System.Windows.Media.Animation.LinearVector3DKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.LinearVectorKeyFrame", "PresentationCore"],
			["System.Windows.Documents.List", "PresentationFramework"],
			["System.Windows.Controls.ListBox", "PresentationFramework"],
			["System.Windows.Controls.ListBoxItem", "PresentationFramework"],
			["System.Windows.Data.ListCollectionView", "PresentationFramework"],
			["System.Windows.Documents.ListItem", "PresentationFramework"],
			["System.Windows.Controls.ListView", "PresentationFramework"],
			["System.Windows.Controls.ListViewItem", "PresentationFramework"],
			["System.Windows.Localization", "PresentationFramework"],
			["System.Windows.LostFocusEventManager", "PresentationFramework"],
			["System.Windows.Markup.MarkupExtension", "WindowsBase"],
			["System.Windows.Media.Media3D.Material", "PresentationCore"],
			["System.Windows.Media.Media3D.MaterialCollection", "PresentationCore"],
			["System.Windows.Media.Media3D.MaterialGroup", "PresentationCore"],
			["System.Windows.Media.Matrix", "WindowsBase"],
			["System.Windows.Media.Media3D.Matrix3D", "PresentationCore"],
			["System.Windows.Media.Media3D.Matrix3DConverter", "PresentationCore"],
			["System.Windows.Media.Animation.MatrixAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.MatrixAnimationUsingKeyFrames", "PresentationCore"],
			["System.Windows.Media.Animation.MatrixAnimationUsingPath", "PresentationCore"],
			["System.Windows.Media.Media3D.MatrixCamera", "PresentationCore"],
			["System.Windows.Media.MatrixConverter", "WindowsBase"],
			["System.Windows.Media.Animation.MatrixKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.MatrixKeyFrameCollection", "PresentationCore"],
			["System.Windows.Media.MatrixTransform", "PresentationCore"],
			["System.Windows.Media.Media3D.MatrixTransform3D", "PresentationCore"],
			["System.Windows.Media.MediaClock", "PresentationCore"],
			["System.Windows.Controls.MediaElement", "PresentationFramework"],
			["System.Windows.Media.MediaPlayer", "PresentationCore"],
			["System.Windows.Media.MediaTimeline", "PresentationCore"],
			["System.Windows.Controls.Menu", "PresentationFramework"],
			["System.Windows.Controls.Primitives.MenuBase", "PresentationFramework"],
			["System.Windows.Controls.MenuItem", "PresentationFramework"],
			["System.Windows.Controls.MenuScrollingVisibilityConverter", "PresentationFramework"],
			["System.Windows.Media.Media3D.MeshGeometry3D", "PresentationCore"],
			["System.Windows.Media.Media3D.Model3D", "PresentationCore"],
			["System.Windows.Media.Media3D.Model3DCollection", "PresentationCore"],
			["System.Windows.Media.Media3D.Model3DGroup", "PresentationCore"],
			["System.Windows.Media.Media3D.ModelVisual3D", "PresentationCore"],
			["System.Windows.Input.ModifierKeysConverter", "WindowsBase"],
			["System.Windows.Input.MouseActionConverter", "PresentationCore"],
			["System.Windows.Input.MouseBinding", "PresentationCore"],
			["System.Windows.Input.MouseDevice", "PresentationCore"],
			["System.Windows.Input.MouseGesture", "PresentationCore"],
			["System.Windows.Input.MouseGestureConverter", "PresentationCore"],
			["System.Windows.Data.MultiBinding", "PresentationFramework"],
			["System.Windows.Data.MultiBindingExpression", "PresentationFramework"],
			["System.Windows.MultiDataTrigger", "PresentationFramework"],
			["System.Windows.MultiTrigger", "PresentationFramework"],
			["System.Windows.NameScope", "PresentationFramework"],
			["System.Windows.Navigation.NavigationWindow", "PresentationFramework"],
			["System.Windows.Markup.NullExtension", "PresentationFramework"],
			["System.Windows.NullableBoolConverter", "PresentationFramework"],
			["System.ComponentModel.NullableConverter", null],
			["System.Windows.Media.NumberSubstitution", "PresentationCore"],
			["System.Object", null],
			["System.Windows.Media.Animation.ObjectAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.ObjectAnimationUsingKeyFrames", "PresentationCore"],
			["System.Windows.Data.ObjectDataProvider", "PresentationFramework"],
			["System.Windows.Media.Animation.ObjectKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.ObjectKeyFrameCollection", "PresentationCore"],
			["System.Windows.Media.Media3D.OrthographicCamera", "PresentationCore"],
			["System.Windows.Media.Effects.OuterGlowBitmapEffect", "PresentationCore"],
			["System.Windows.Controls.Page", "PresentationFramework"],
			["System.Windows.Documents.PageContent", "PresentationFramework"],
			["System.Windows.Navigation.PageFunctionBase", "PresentationFramework"],
			["System.Windows.Controls.Panel", "PresentationFramework"],
			["System.Windows.Documents.Paragraph", "PresentationFramework"],
			["System.Windows.Media.Animation.ParallelTimeline", "PresentationCore"],
			["System.Windows.Markup.ParserContext", "PresentationFramework"],
			["System.Windows.Controls.PasswordBox", "PresentationFramework"],
			["System.Windows.Shapes.Path", "PresentationFramework"],
			["System.Windows.Media.PathFigure", "PresentationCore"],
			["System.Windows.Media.PathFigureCollection", "PresentationCore"],
			["System.Windows.Media.PathFigureCollectionConverter", "PresentationCore"],
			["System.Windows.Media.PathGeometry", "PresentationCore"],
			["System.Windows.Media.PathSegment", "PresentationCore"],
			["System.Windows.Media.PathSegmentCollection", "PresentationCore"],
			["System.Windows.Media.Animation.PauseStoryboard", "PresentationFramework"],
			["System.Windows.Media.Pen", "PresentationCore"],
			["System.Windows.Media.Media3D.PerspectiveCamera", "PresentationCore"],
			["System.Windows.Media.PixelFormat", "PresentationCore"],
			["System.Windows.Media.PixelFormatConverter", "PresentationCore"],
			["System.Windows.Media.Imaging.PngBitmapDecoder", "PresentationCore"],
			["System.Windows.Media.Imaging.PngBitmapEncoder", "PresentationCore"],
			["System.Windows.Point", "WindowsBase"],
			["System.Windows.Media.Media3D.Point3D", "PresentationCore"],
			["System.Windows.Media.Animation.Point3DAnimation", "PresentationCore"],
			["System.Windows.Media.Animation.Point3DAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.Point3DAnimationUsingKeyFrames", "PresentationCore"],
			["System.Windows.Media.Media3D.Point3DCollection", "PresentationCore"],
			["System.Windows.Media.Media3D.Point3DCollectionConverter", "PresentationCore"],
			["System.Windows.Media.Media3D.Point3DConverter", "PresentationCore"],
			["System.Windows.Media.Animation.Point3DKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.Point3DKeyFrameCollection", "PresentationCore"],
			["System.Windows.Media.Media3D.Point4D", "PresentationCore"],
			["System.Windows.Media.Media3D.Point4DConverter", "PresentationCore"],
			["System.Windows.Media.Animation.PointAnimation", "PresentationCore"],
			["System.Windows.Media.Animation.PointAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.PointAnimationUsingKeyFrames", "PresentationCore"],
			["System.Windows.Media.Animation.PointAnimationUsingPath", "PresentationCore"],
			["System.Windows.Media.PointCollection", "PresentationCore"],
			["System.Windows.Media.PointCollectionConverter", "PresentationCore"],
			["System.Windows.PointConverter", "WindowsBase"],
			["System.Windows.Media.Converters.PointIListConverter", "PresentationCore"],
			["System.Windows.Media.Animation.PointKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.PointKeyFrameCollection", "PresentationCore"],
			["System.Windows.Media.Media3D.PointLight", "PresentationCore"],
			["System.Windows.Media.Media3D.PointLightBase", "PresentationCore"],
			["System.Windows.Media.PolyBezierSegment", "PresentationCore"],
			["System.Windows.Media.PolyLineSegment", "PresentationCore"],
			["System.Windows.Media.PolyQuadraticBezierSegment", "PresentationCore"],
			["System.Windows.Shapes.Polygon", "PresentationFramework"],
			["System.Windows.Shapes.Polyline", "PresentationFramework"],
			["System.Windows.Controls.Primitives.Popup", "PresentationFramework"],
			["System.Windows.PresentationSource", "PresentationCore"],
			["System.Windows.Data.PriorityBinding", "PresentationFramework"],
			["System.Windows.Data.PriorityBindingExpression", "PresentationFramework"],
			["System.Windows.Controls.ProgressBar", "PresentationFramework"],
			["System.Windows.Media.Media3D.ProjectionCamera", "PresentationCore"],
			["System.Windows.PropertyPath", "PresentationFramework"],
			["System.Windows.PropertyPathConverter", "PresentationFramework"],
			["System.Windows.Media.QuadraticBezierSegment", "PresentationCore"],
			["System.Windows.Media.Media3D.Quaternion", "PresentationCore"],
			["System.Windows.Media.Animation.QuaternionAnimation", "PresentationCore"],
			["System.Windows.Media.Animation.QuaternionAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.QuaternionAnimationUsingKeyFrames", "PresentationCore"],
			["System.Windows.Media.Media3D.QuaternionConverter", "PresentationCore"],
			["System.Windows.Media.Animation.QuaternionKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.QuaternionKeyFrameCollection", "PresentationCore"],
			["System.Windows.Media.Media3D.QuaternionRotation3D", "PresentationCore"],
			["System.Windows.Media.RadialGradientBrush", "PresentationCore"],
			["System.Windows.Controls.RadioButton", "PresentationFramework"],
			["System.Windows.Controls.Primitives.RangeBase", "PresentationFramework"],
			["System.Windows.Rect", "WindowsBase"],
			["System.Windows.Media.Media3D.Rect3D", "PresentationCore"],
			["System.Windows.Media.Media3D.Rect3DConverter", "PresentationCore"],
			["System.Windows.Media.Animation.RectAnimation", "PresentationCore"],
			["System.Windows.Media.Animation.RectAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.RectAnimationUsingKeyFrames", "PresentationCore"],
			["System.Windows.RectConverter", "WindowsBase"],
			["System.Windows.Media.Animation.RectKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.RectKeyFrameCollection", "PresentationCore"],
			["System.Windows.Shapes.Rectangle", "PresentationFramework"],
			["System.Windows.Media.RectangleGeometry", "PresentationCore"],
			["System.Windows.Data.RelativeSource", "PresentationFramework"],
			["System.Windows.Media.Animation.RemoveStoryboard", "PresentationFramework"],
			["System.Windows.Media.RenderOptions", "PresentationCore"],
			["System.Windows.Media.Imaging.RenderTargetBitmap", "PresentationCore"],
			["System.Windows.Media.Animation.RepeatBehavior", "PresentationCore"],
			["System.Windows.Media.Animation.RepeatBehaviorConverter", "PresentationCore"],
			["System.Windows.Controls.Primitives.RepeatButton", "PresentationFramework"],
			["System.Windows.Controls.Primitives.ResizeGrip", "PresentationFramework"],
			["System.Windows.ResourceDictionary", "PresentationFramework"],
			["System.Windows.ResourceKey", "PresentationFramework"],
			["System.Windows.Media.Animation.ResumeStoryboard", "PresentationFramework"],
			["System.Windows.Controls.RichTextBox", "PresentationFramework"],
			["System.Windows.Media.RotateTransform", "PresentationCore"],
			["System.Windows.Media.Media3D.RotateTransform3D", "PresentationCore"],
			["System.Windows.Media.Media3D.Rotation3D", "PresentationCore"],
			["System.Windows.Media.Animation.Rotation3DAnimation", "PresentationCore"],
			["System.Windows.Media.Animation.Rotation3DAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.Rotation3DAnimationUsingKeyFrames", "PresentationCore"],
			["System.Windows.Media.Animation.Rotation3DKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.Rotation3DKeyFrameCollection", "PresentationCore"],
			["System.Windows.Input.RoutedCommand", "PresentationCore"],
			["System.Windows.RoutedEvent", "PresentationCore"],
			["System.Windows.Markup.RoutedEventConverter", "PresentationFramework"],
			["System.Windows.Input.RoutedUICommand", "PresentationCore"],
			["System.Windows.RoutingStrategy", "PresentationCore"],
			["System.Windows.Controls.RowDefinition", "PresentationFramework"],
			["System.Windows.Documents.Run", "PresentationFramework"],
			["System.Windows.Markup.RuntimeNamePropertyAttribute", "WindowsBase"],
			["System.SByte", null],
			["System.ComponentModel.SByteConverter", null],
			["System.Windows.Media.ScaleTransform", "PresentationCore"],
			["System.Windows.Media.Media3D.ScaleTransform3D", "PresentationCore"],
			["System.Windows.Controls.Primitives.ScrollBar", "PresentationFramework"],
			["System.Windows.Controls.ScrollContentPresenter", "PresentationFramework"],
			["System.Windows.Controls.ScrollViewer", "PresentationFramework"],
			["System.Windows.Documents.Section", "PresentationFramework"],
			["System.Windows.Media.Animation.SeekStoryboard", "PresentationFramework"],
			["System.Windows.Controls.Primitives.Selector", "PresentationFramework"],
			["System.Windows.Controls.Separator", "PresentationFramework"],
			["System.Windows.Media.Animation.SetStoryboardSpeedRatio", "PresentationFramework"],
			["System.Windows.Setter", "PresentationFramework"],
			["System.Windows.SetterBase", "PresentationFramework"],
			["System.Windows.Shapes.Shape", "PresentationFramework"],
			["System.Single", null],
			["System.Windows.Media.Animation.SingleAnimation", "PresentationCore"],
			["System.Windows.Media.Animation.SingleAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.SingleAnimationUsingKeyFrames", "PresentationCore"],
			["System.ComponentModel.SingleConverter", null],
			["System.Windows.Media.Animation.SingleKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SingleKeyFrameCollection", "PresentationCore"],
			["System.Windows.Size", "WindowsBase"],
			["System.Windows.Media.Media3D.Size3D", "PresentationCore"],
			["System.Windows.Media.Media3D.Size3DConverter", "PresentationCore"],
			["System.Windows.Media.Animation.SizeAnimation", "PresentationCore"],
			["System.Windows.Media.Animation.SizeAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.SizeAnimationUsingKeyFrames", "PresentationCore"],
			["System.Windows.SizeConverter", "WindowsBase"],
			["System.Windows.Media.Animation.SizeKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SizeKeyFrameCollection", "PresentationCore"],
			["System.Windows.Media.SkewTransform", "PresentationCore"],
			["System.Windows.Media.Animation.SkipStoryboardToFill", "PresentationFramework"],
			["System.Windows.Controls.Slider", "PresentationFramework"],
			["System.Windows.Media.SolidColorBrush", "PresentationCore"],
			["System.Windows.Controls.SoundPlayerAction", "PresentationFramework"],
			["System.Windows.Documents.Span", "PresentationFramework"],
			["System.Windows.Media.Media3D.SpecularMaterial", "PresentationCore"],
			["System.Windows.Controls.SpellCheck", "PresentationFramework"],
			["System.Windows.Media.Animation.SplineByteKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplineColorKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplineDecimalKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplineDoubleKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplineInt16KeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplineInt32KeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplineInt64KeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplinePoint3DKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplinePointKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplineQuaternionKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplineRectKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplineRotation3DKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplineSingleKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplineSizeKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplineThicknessKeyFrame", "PresentationFramework"],
			["System.Windows.Media.Animation.SplineVector3DKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.SplineVectorKeyFrame", "PresentationCore"],
			["System.Windows.Media.Media3D.SpotLight", "PresentationCore"],
			["System.Windows.Controls.StackPanel", "PresentationFramework"],
			["System.Windows.Markup.StaticExtension", "PresentationFramework"],
			["System.Windows.StaticResourceExtension", "PresentationFramework"],
			["System.Windows.Controls.Primitives.StatusBar", "PresentationFramework"],
			["System.Windows.Controls.Primitives.StatusBarItem", "PresentationFramework"],
			["System.Windows.Controls.StickyNoteControl", "PresentationFramework"],
			["System.Windows.Media.Animation.StopStoryboard", "PresentationFramework"],
			["System.Windows.Media.Animation.Storyboard", "PresentationFramework"],
			["System.Windows.Media.StreamGeometry", "PresentationCore"],
			["System.Windows.Media.StreamGeometryContext", "PresentationCore"],
			["System.Windows.Resources.StreamResourceInfo", "PresentationFramework"],
			["System.String", null],
			["System.Windows.Media.Animation.StringAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.StringAnimationUsingKeyFrames", "PresentationCore"],
			["System.ComponentModel.StringConverter", null],
			["System.Windows.Media.Animation.StringKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.StringKeyFrameCollection", "PresentationCore"],
			["System.Windows.Ink.StrokeCollection", "PresentationCore"],
			["System.Windows.StrokeCollectionConverter", "PresentationCore"],
			["System.Windows.Style", "PresentationFramework"],
			["System.Windows.Input.Stylus", "PresentationCore"],
			["System.Windows.Input.StylusDevice", "PresentationCore"],
			["System.Windows.Controls.TabControl", "PresentationFramework"],
			["System.Windows.Controls.TabItem", "PresentationFramework"],
			["System.Windows.Controls.Primitives.TabPanel", "PresentationFramework"],
			["System.Windows.Documents.Table", "PresentationFramework"],
			["System.Windows.Documents.TableCell", "PresentationFramework"],
			["System.Windows.Documents.TableColumn", "PresentationFramework"],
			["System.Windows.Documents.TableRow", "PresentationFramework"],
			["System.Windows.Documents.TableRowGroup", "PresentationFramework"],
			["System.Windows.Input.TabletDevice", "PresentationCore"],
			["System.Windows.TemplateBindingExpression", "PresentationFramework"],
			["System.Windows.TemplateBindingExpressionConverter", "PresentationFramework"],
			["System.Windows.TemplateBindingExtension", "PresentationFramework"],
			["System.Windows.TemplateBindingExtensionConverter", "PresentationFramework"],
			["System.Windows.TemplateKey", "PresentationFramework"],
			["System.Windows.Markup.TemplateKeyConverter", "PresentationFramework"],
			["System.Windows.Controls.TextBlock", "PresentationFramework"],
			["System.Windows.Controls.TextBox", "PresentationFramework"],
			["System.Windows.Controls.Primitives.TextBoxBase", "PresentationFramework"],
			["System.Windows.Input.TextComposition", "PresentationCore"],
			["System.Windows.Input.TextCompositionManager", "PresentationCore"],
			["System.Windows.TextDecoration", "PresentationCore"],
			["System.Windows.TextDecorationCollection", "PresentationCore"],
			["System.Windows.TextDecorationCollectionConverter", "PresentationCore"],
			["System.Windows.Media.TextEffect", "PresentationCore"],
			["System.Windows.Media.TextEffectCollection", "PresentationCore"],
			["System.Windows.Documents.TextElement", "PresentationFramework"],
			["System.Windows.Controls.TextSearch", "PresentationFramework"],
			["System.Windows.ThemeDictionaryExtension", "PresentationFramework"],
			["System.Windows.Thickness", "PresentationFramework"],
			["System.Windows.Media.Animation.ThicknessAnimation", "PresentationFramework"],
			["System.Windows.Media.Animation.ThicknessAnimationBase", "PresentationFramework"],
			["System.Windows.Media.Animation.ThicknessAnimationUsingKeyFrames", "PresentationFramework"],
			["System.Windows.ThicknessConverter", "PresentationFramework"],
			["System.Windows.Media.Animation.ThicknessKeyFrame", "PresentationFramework"],
			["System.Windows.Media.Animation.ThicknessKeyFrameCollection", "PresentationFramework"],
			["System.Windows.Controls.Primitives.Thumb", "PresentationFramework"],
			["System.Windows.Controls.Primitives.TickBar", "PresentationFramework"],
			["System.Windows.Media.Imaging.TiffBitmapDecoder", "PresentationCore"],
			["System.Windows.Media.Imaging.TiffBitmapEncoder", "PresentationCore"],
			["System.Windows.Media.TileBrush", "PresentationCore"],
			["System.TimeSpan", null],
			["System.ComponentModel.TimeSpanConverter", null],
			["System.Windows.Media.Animation.Timeline", "PresentationCore"],
			["System.Windows.Media.Animation.TimelineCollection", "PresentationCore"],
			["System.Windows.Media.Animation.TimelineGroup", "PresentationCore"],
			["System.Windows.Controls.Primitives.ToggleButton", "PresentationFramework"],
			["System.Windows.Controls.ToolBar", "PresentationFramework"],
			["System.Windows.Controls.Primitives.ToolBarOverflowPanel", "PresentationFramework"],
			["System.Windows.Controls.Primitives.ToolBarPanel", "PresentationFramework"],
			["System.Windows.Controls.ToolBarTray", "PresentationFramework"],
			["System.Windows.Controls.ToolTip", "PresentationFramework"],
			["System.Windows.Controls.ToolTipService", "PresentationFramework"],
			["System.Windows.Controls.Primitives.Track", "PresentationFramework"],
			["System.Windows.Media.Transform", "PresentationCore"],
			["System.Windows.Media.Media3D.Transform3D", "PresentationCore"],
			["System.Windows.Media.Media3D.Transform3DCollection", "PresentationCore"],
			["System.Windows.Media.Media3D.Transform3DGroup", "PresentationCore"],
			["System.Windows.Media.TransformCollection", "PresentationCore"],
			["System.Windows.Media.TransformConverter", "PresentationCore"],
			["System.Windows.Media.TransformGroup", "PresentationCore"],
			["System.Windows.Media.Imaging.TransformedBitmap", "PresentationCore"],
			["System.Windows.Media.TranslateTransform", "PresentationCore"],
			["System.Windows.Media.Media3D.TranslateTransform3D", "PresentationCore"],
			["System.Windows.Controls.TreeView", "PresentationFramework"],
			["System.Windows.Controls.TreeViewItem", "PresentationFramework"],
			["System.Windows.Trigger", "PresentationFramework"],
			["System.Windows.TriggerAction", "PresentationFramework"],
			["System.Windows.TriggerBase", "PresentationFramework"],
			["System.Windows.Markup.TypeExtension", "PresentationFramework"],
			["System.Windows.Markup.TypeTypeConverter", null],
			["System.Windows.Documents.Typography", "PresentationFramework"],
			["System.Windows.UIElement", "PresentationCore"],
			["System.UInt16", null],
			["System.ComponentModel.UInt16Converter", null],
			["System.UInt32", null],
			["System.ComponentModel.UInt32Converter", null],
			["System.UInt64", null],
			["System.ComponentModel.UInt64Converter", null],
			["System.Windows.Media.Converters.UShortIListConverter", "PresentationCore"],
			["System.Windows.Documents.Underline", "PresentationFramework"],
			["System.Windows.Controls.Primitives.UniformGrid", "PresentationFramework"],
			["System.Uri", null],
			["System.UriTypeConverter", null],
			["System.Windows.Controls.UserControl", "PresentationFramework"],
			["System.Windows.Controls.Validation", "PresentationFramework"],
			["System.Windows.Vector", "WindowsBase"],
			["System.Windows.Media.Media3D.Vector3D", "PresentationCore"],
			["System.Windows.Media.Animation.Vector3DAnimation", "PresentationCore"],
			["System.Windows.Media.Animation.Vector3DAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.Vector3DAnimationUsingKeyFrames", "PresentationCore"],
			["System.Windows.Media.Media3D.Vector3DCollection", "PresentationCore"],
			["System.Windows.Media.Media3D.Vector3DCollectionConverter", "PresentationCore"],
			["System.Windows.Media.Media3D.Vector3DConverter", "PresentationCore"],
			["System.Windows.Media.Animation.Vector3DKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.Vector3DKeyFrameCollection", "PresentationCore"],
			["System.Windows.Media.Animation.VectorAnimation", "PresentationCore"],
			["System.Windows.Media.Animation.VectorAnimationBase", "PresentationCore"],
			["System.Windows.Media.Animation.VectorAnimationUsingKeyFrames", "PresentationCore"],
			["System.Windows.Media.VectorCollection", "PresentationCore"],
			["System.Windows.Media.VectorCollectionConverter", "PresentationCore"],
			["System.Windows.VectorConverter", "WindowsBase"],
			["System.Windows.Media.Animation.VectorKeyFrame", "PresentationCore"],
			["System.Windows.Media.Animation.VectorKeyFrameCollection", "PresentationCore"],
			["System.Windows.Media.VideoDrawing", "PresentationCore"],
			["System.Windows.Controls.ViewBase", "PresentationFramework"],
			["System.Windows.Controls.Viewbox", "PresentationFramework"],
			["System.Windows.Controls.Viewport3D", "PresentationFramework"],
			["System.Windows.Media.Media3D.Viewport3DVisual", "PresentationCore"],
			["System.Windows.Controls.VirtualizingPanel", "PresentationFramework"],
			["System.Windows.Controls.VirtualizingStackPanel", "PresentationFramework"],
			["System.Windows.Media.Visual", "PresentationCore"],
			["System.Windows.Media.Media3D.Visual3D", "PresentationCore"],
			["System.Windows.Media.VisualBrush", "PresentationCore"],
			["System.Windows.Media.VisualTarget", "PresentationCore"],
			["System.Windows.WeakEventManager", "WindowsBase"],
			["System.Windows.Markup.WhitespaceSignificantCollectionAttribute", "WindowsBase"],
			["System.Windows.Window", "PresentationFramework"],
			["System.Windows.Media.Imaging.WmpBitmapDecoder", "PresentationCore"],
			["System.Windows.Media.Imaging.WmpBitmapEncoder", "PresentationCore"],
			["System.Windows.Controls.WrapPanel", "PresentationFramework"],
			["System.Windows.Media.Imaging.WriteableBitmap", "PresentationCore"],
			["System.Windows.Markup.XamlBrushSerializer", null],
			["System.Windows.Markup.XamlInt32CollectionSerializer", null],
			["System.Windows.Markup.XamlPathDataSerializer", null],
			["System.Windows.Markup.XamlPoint3DCollectionSerializer", null],
			["System.Windows.Markup.XamlPointCollectionSerializer", null],
			["System.Windows.Markup.XamlReader", "PresentationFramework"],
			["System.Windows.Markup.XamlStyleSerializer", null],
			["System.Windows.Markup.XamlTemplateSerializer", null],
			["System.Windows.Markup.XamlVector3DCollectionSerializer", null],
			["System.Windows.Markup.XamlWriter", "PresentationFramework"],
			["System.Windows.Data.XmlDataProvider", "PresentationFramework"],
			["System.Windows.Markup.XmlLangPropertyAttribute", "WindowsBase"],
			["System.Windows.Markup.XmlLanguage", "PresentationCore"],
			["System.Windows.Markup.XmlLanguageConverter", "PresentationCore"],
			["System.Windows.Data.XmlNamespaceMapping", "PresentationFramework"],
			["System.Windows.Documents.ZoomPercentageConverter", "PresentationFramework"]
		];
		WPF_BAML_KNOWN_PROPERTIES = [
			[1, "Text"],
			[17, "Storyboard"],
			[28, "Children"],
			[50, "Background"],
			[50, "BorderBrush"],
			[50, "BorderThickness"],
			[56, "Command"],
			[56, "CommandParameter"],
			[56, "CommandTarget"],
			[56, "IsPressed"],
			[90, "MaxWidth"],
			[90, "MinWidth"],
			[90, "Width"],
			[100, "Content"],
			[100, "ContentTemplate"],
			[100, "ContentTemplateSelector"],
			[100, "HasContent"],
			[101, "Focusable"],
			[102, "Content"],
			[102, "ContentSource"],
			[102, "ContentTemplate"],
			[102, "ContentTemplateSelector"],
			[102, "RecognizesAccessKey"],
			[107, "Background"],
			[107, "BorderBrush"],
			[107, "BorderThickness"],
			[107, "FontFamily"],
			[107, "FontSize"],
			[107, "FontStretch"],
			[107, "FontStyle"],
			[107, "FontWeight"],
			[107, "Foreground"],
			[107, "HorizontalContentAlignment"],
			[107, "IsTabStop"],
			[107, "Padding"],
			[107, "TabIndex"],
			[107, "Template"],
			[107, "VerticalContentAlignment"],
			[163, "Dock"],
			[163, "LastChildFill"],
			[167, "Document"],
			[183, "Children"],
			[211, "Document"],
			[212, "Document"],
			[225, "Style"],
			[226, "FlowDirection"],
			[226, "Height"],
			[226, "HorizontalAlignment"],
			[226, "Margin"],
			[226, "MaxHeight"],
			[226, "MaxWidth"],
			[226, "MinHeight"],
			[226, "MinWidth"],
			[226, "Name"],
			[226, "Style"],
			[226, "VerticalAlignment"],
			[226, "Width"],
			[236, "Children"],
			[242, "Children"],
			[251, "GradientStops"],
			[254, "Column"],
			[254, "ColumnSpan"],
			[254, "Row"],
			[254, "RowSpan"],
			[259, "Header"],
			[269, "HasHeader"],
			[269, "Header"],
			[269, "HeaderTemplate"],
			[269, "HeaderTemplateSelector"],
			[270, "HasHeader"],
			[270, "Header"],
			[270, "HeaderTemplate"],
			[270, "HeaderTemplateSelector"],
			[273, "NavigateUri"],
			[281, "Source"],
			[281, "Stretch"],
			[329, "ItemContainerStyle"],
			[329, "ItemContainerStyleSelector"],
			[329, "ItemTemplate"],
			[329, "ItemTemplateSelector"],
			[329, "ItemsPanel"],
			[329, "ItemsSource"],
			[384, "Children"],
			[408, "Children"],
			[434, "Content"],
			[437, "Background"],
			[442, "Data"],
			[443, "Segments"],
			[446, "Figures"],
			[485, "Child"],
			[485, "IsOpen"],
			[485, "Placement"],
			[485, "PopupAnimation"],
			[541, "Height"],
			[541, "MaxHeight"],
			[541, "MinHeight"],
			[550, "CanContentScroll"],
			[550, "HorizontalScrollBarVisibility"],
			[550, "VerticalScrollBarVisibility"],
			[558, "Fill"],
			[558, "Stroke"],
			[558, "StrokeThickness"],
			[638, "Background"],
			[638, "FontFamily"],
			[638, "FontSize"],
			[638, "FontStretch"],
			[638, "FontStyle"],
			[638, "FontWeight"],
			[638, "Foreground"],
			[638, "Text"],
			[638, "TextDecorations"],
			[638, "TextTrimming"],
			[638, "TextWrapping"],
			[639, "Text"],
			[648, "Background"],
			[648, "FontFamily"],
			[648, "FontSize"],
			[648, "FontStretch"],
			[648, "FontStyle"],
			[648, "FontWeight"],
			[648, "Foreground"],
			[667, "Children"],
			[675, "IsDirectionReversed"],
			[675, "Maximum"],
			[675, "Minimum"],
			[675, "Orientation"],
			[675, "Value"],
			[675, "ViewportSize"],
			[679, "Children"],
			[682, "Children"],
			[694, "ClipToBounds"],
			[694, "Focusable"],
			[694, "IsEnabled"],
			[694, "RenderTransform"],
			[694, "Visibility"],
			[729, "Children"],
			null,
			[2, "Child"],
			[4, "Child"],
			[8, "Blocks"],
			[14, "Items"],
			[37, "Child"],
			[41, "Inlines"],
			[45, "KeyFrames"],
			[50, "Child"],
			[54, "Child"],
			[55, "Content"],
			[56, "Content"],
			[60, "KeyFrames"],
			[66, "Children"],
			[69, "KeyFrames"],
			[74, "Content"],
			[84, "KeyFrames"],
			[92, "Items"],
			[93, "Content"],
			[105, "Items"],
			[108, "VisualTree"],
			[120, "VisualTree"],
			[122, "Setters"],
			[129, "KeyFrames"],
			[133, "Child"],
			[163, "Children"],
			[166, "Document"],
			[171, "KeyFrames"],
			[198, "Actions"],
			[199, "Content"],
			[202, "Blocks"],
			[205, "Pages"],
			[206, "References"],
			[207, "Children"],
			[208, "Blocks"],
			[209, "Blocks"],
			[210, "Document"],
			[231, "VisualTree"],
			[254, "Children"],
			[258, "Columns"],
			[260, "Content"],
			[264, "Content"],
			[265, "Content"],
			[269, "Content"],
			[270, "Items"],
			[271, "VisualTree"],
			[273, "Inlines"],
			[288, "Children"],
			[289, "Child"],
			[292, "Child"],
			[300, "NameValue"],
			[305, "KeyFrames"],
			[312, "KeyFrames"],
			[323, "KeyFrames"],
			[327, "Inlines"],
			[329, "Items"],
			[330, "VisualTree"],
			[346, "Content"],
			[358, "GradientStops"],
			[372, "ListItems"],
			[373, "Items"],
			[374, "Content"],
			[376, "Blocks"],
			[377, "Items"],
			[378, "Content"],
			[389, "KeyFrames"],
			[401, "Items"],
			[402, "Items"],
			[403, "Items"],
			[409, "Children"],
			[416, "Bindings"],
			[418, "Setters"],
			[419, "Setters"],
			[428, "KeyFrames"],
			[435, "Child"],
			[436, "Content"],
			[437, "Children"],
			[438, "Inlines"],
			[439, "Children"],
			[460, "KeyFrames"],
			[470, "KeyFrames"],
			[487, "Bindings"],
			[497, "KeyFrames"],
			[502, "GradientStops"],
			[503, "Content"],
			[510, "KeyFrames"],
			[522, "Content"],
			[527, "Document"],
			[533, "KeyFrames"],
			[542, "Text"],
			[550, "Content"],
			[551, "Blocks"],
			[553, "Items"],
			[562, "KeyFrames"],
			[571, "KeyFrames"],
			[580, "Inlines"],
			[601, "Children"],
			[604, "Items"],
			[605, "Content"],
			[608, "Children"],
			[614, "KeyFrames"],
			[620, "Setters"],
			[623, "Items"],
			[624, "Content"],
			[625, "Children"],
			[626, "RowGroups"],
			[627, "Blocks"],
			[629, "Cells"],
			[630, "Rows"],
			[638, "Inlines"],
			[654, "KeyFrames"],
			[668, "Content"],
			[669, "Items"],
			[670, "Children"],
			[671, "Children"],
			[672, "ToolBars"],
			[673, "Content"],
			[686, "Items"],
			[687, "Items"],
			[688, "Setters"],
			[702, "Inlines"],
			[703, "Children"],
			[706, "Content"],
			[712, "KeyFrames"],
			[720, "KeyFrames"],
			[728, "Child"],
			[730, "Children"],
			[731, "Children"],
			[732, "Children"],
			[739, "Content"],
			[742, "Children"],
			[754, "XmlSerializer"]
		];
		WPF_BAML_KNOWN_STRINGS = new Map([[1, "Name"], [2, "Uid"]]);
	})))();
}

// dist/domain/managed/bamlDecoder.js
var RECORD_LAYOUTS, RECORD, RUNTIME_NAME_USAGE, EXTENSION_ID_MASK, STATIC_EXTENSION_VALUE, TYPE_EXTENSION_VALUE, OPTIMIZED_TYPE_VALUE, OPTIMIZED_STATIC_VALUE, SERIALIZER_TYPE_VALUE, knownTypeId, KNOWN, BINDING_CONTAINERS, shortName, RecordCursor, decodeBaml;
function init_bamlDecoder() {
	return (init_bamlDecoder = __esmMin((() => {
		init_binaryContainer();
		init_coverageAccumulator();
		init_internalInvariant();
		init_parseFailure();
		init_strictUtf8();
		init_baml$1();
		init_dotnetResources();
		init_wpfBamlKnownTypes();
		RECORD_LAYOUTS = [
			["Unknown", null],
			["DocumentStart", 6],
			["DocumentEnd", 0],
			["ElementStart", 3],
			["ElementEnd", 0],
			["Property", "variable"],
			["PropertyCustom", "variable"],
			["PropertyComplexStart", 2],
			["PropertyComplexEnd", 0],
			["PropertyArrayStart", 2],
			["PropertyArrayEnd", 0],
			["PropertyIListStart", 2],
			["PropertyIListEnd", 0],
			["PropertyIDictionaryStart", 2],
			["PropertyIDictionaryEnd", 0],
			["LiteralContent", "variable"],
			["Text", "variable"],
			["TextWithConverter", "variable"],
			["RoutedEvent", "variable"],
			["ClrEvent", "variable"],
			["XmlnsProperty", "variable"],
			["XmlAttribute", "variable"],
			["ProcessingInstruction", "variable"],
			["Comment", "variable"],
			["DefTag", "variable"],
			["DefAttribute", "variable"],
			["EndAttributes", 0],
			["PIMapping", "variable"],
			["AssemblyInfo", "variable"],
			["TypeInfo", "variable"],
			["TypeSerializerInfo", "variable"],
			["AttributeInfo", "variable"],
			["StringInfo", "variable"],
			["PropertyStringReference", 4],
			["PropertyTypeReference", 4],
			["PropertyWithExtension", 6],
			["PropertyWithConverter", "variable"],
			["DeferableContentStart", 4],
			["DefAttributeKeyString", "variable"],
			["DefAttributeKeyType", 9],
			["KeyElementStart", 9],
			["KeyElementEnd", 0],
			["ConstructorParametersStart", 0],
			["ConstructorParametersEnd", 0],
			["ConstructorParameterType", 2],
			["ConnectionId", 4],
			["ContentProperty", 2],
			["NamedElementStart", 3],
			["StaticResourceStart", 3],
			["StaticResourceEnd", 0],
			["StaticResourceId", 2],
			["TextWithId", "variable"],
			["PresentationOptionsAttribute", "variable"],
			["LineNumberAndPosition", 8],
			["LinePosition", 4],
			["OptimizedStaticResource", 3],
			["PropertyWithStaticResourceId", 4]
		];
		RECORD = Object.fromEntries(RECORD_LAYOUTS.map(([name], index) => [name, index]));
		RUNTIME_NAME_USAGE = 3;
		EXTENSION_ID_MASK = 4095;
		STATIC_EXTENSION_VALUE = 8192;
		TYPE_EXTENSION_VALUE = 16384;
		OPTIMIZED_TYPE_VALUE = 1;
		OPTIMIZED_STATIC_VALUE = 2;
		SERIALIZER_TYPE_VALUE = 16384;
		knownTypeId = (fullName) => {
			const index = WPF_BAML_KNOWN_TYPES.findIndex(([name]) => name === fullName);
			if (index < 0) throw invariantViolation(`WPF known type ${fullName} is missing`);
			return index + 1;
		};
		KNOWN = {
			binding: knownTypeId("System.Windows.Data.Binding"),
			dynamicResource: knownTypeId("System.Windows.DynamicResourceExtension"),
			staticResource: knownTypeId("System.Windows.StaticResourceExtension"),
			templateBinding: knownTypeId("System.Windows.TemplateBindingExtension"),
			staticExtension: knownTypeId("System.Windows.Markup.StaticExtension"),
			typeExtension: knownTypeId("System.Windows.Markup.TypeExtension"),
			dependencyPropertyConverter: knownTypeId("System.Windows.Markup.DependencyPropertyConverter"),
			booleanConverter: knownTypeId("System.ComponentModel.BooleanConverter"),
			enumConverter: knownTypeId("System.ComponentModel.EnumConverter"),
			stringConverter: knownTypeId("System.ComponentModel.StringConverter"),
			brushSerializer: knownTypeId("System.Windows.Markup.XamlBrushSerializer")
		};
		BINDING_CONTAINERS = new Set(["System.Windows.Data.MultiBinding", "System.Windows.Data.PriorityBinding"].filter((name) => knownTypeId(name) > 0));
		shortName = (fullName) => fullName.slice(fullName.lastIndexOf(".") + 1);
		RecordCursor = class {
			reader;
			offset;
			end;
			field;
			constructor(reader, offset, end, field) {
				this.reader = reader;
				this.offset = offset;
				this.end = end;
				this.field = field;
			}
			#need(size) {
				if (this.offset + size > this.end) throw malformedInput(BAML_FORMAT, `${this.field} overruns its record`, {
					offset: this.offset,
					field: this.field
				});
			}
			u8() {
				this.#need(1);
				return this.reader.u8(this.offset++);
			}
			i16() {
				this.#need(2);
				const value = this.reader.i16(this.offset);
				this.offset += 2;
				return value;
			}
			i32() {
				this.#need(4);
				const value = this.reader.i32(this.offset);
				this.offset += 4;
				return value;
			}
			u32() {
				this.#need(4);
				const value = this.reader.u32(this.offset);
				this.offset += 4;
				return value;
			}
			/** BinaryReader.ReadString: a 7-bit length and UTF-8 bytes. */
			string() {
				const length = readInt7(this.reader.bytes, this.offset);
				if (!length.ok) throw malformedInput(BAML_FORMAT, `${this.field} string length is not a valid 7-bit integer`, {
					offset: this.offset,
					field: this.field
				});
				this.offset += length.value.size;
				this.#need(length.value.value);
				const text = decodeUtf8PreservingBomOrNull(this.reader.range(this.offset, length.value.value, this.field));
				if (text === null) throw malformedInput(BAML_FORMAT, `${this.field} is not valid UTF-8`, {
					offset: this.offset,
					field: this.field
				});
				this.offset += length.value.value;
				return text;
			}
			remaining() {
				return this.end - this.offset;
			}
		};
		decodeBaml = (bytes, artifact, limits) => {
			const reader = new BinaryReader(bytes, true, BAML_FORMAT);
			if (bytes.length < 4) throw truncatedInput(BAML_FORMAT, "The BAML header is truncated", {
				offset: 0,
				field: "header",
				extent: {
					availableBytes: bytes.length,
					requiredBytes: 4
				}
			});
			const featureBytes = reader.u32(0);
			const featureEnd = 4 + featureBytes + (4 - featureBytes % 4) % 4;
			if (featureBytes !== 12 || bytes.length < featureEnd + 12) throw malformedInput(BAML_FORMAT, "The file does not start with an MSBAML header", {
				offset: 0,
				field: "header"
			});
			if (reader.range(4, 12, "header").toString("utf16le") !== "MSBAML") throw malformedInput(BAML_FORMAT, "The header feature is not MSBAML", {
				offset: 4,
				field: "header"
			});
			const version = (at) => `${String(reader.u16(at))}.${String(reader.u16(at + 2))}`;
			const format = {
				feature: "MSBAML",
				reader_version: version(featureEnd),
				updater_version: version(featureEnd + 4),
				writer_version: version(featureEnd + 8)
			};
			if (format.reader_version !== "0.96") throw unsupportedInput(BAML_FORMAT, `BAML reader version ${format.reader_version} is not 0.96`, {
				offset: featureEnd,
				field: "header.reader_version"
			});
			const assemblies = new Map();
			const types = new Map();
			const attributes = new Map();
			const strings = new Map();
			const xmlNamespaces = [];
			const clrMappings = [];
			const elements = [];
			const bindings = [];
			const references = [];
			const recordCounts = {};
			const unresolved = new Set();
			let className = null;
			let undecodedCustomValues = 0;
			let unbalanced = 0;
			let textBytes = 0;
			const charge = (...values) => {
				for (const value of values) if (value !== null) textBytes += Buffer.byteLength(value, "utf8");
				if (textBytes > limits.max_text_bytes) throw decodeLimit(BAML_FORMAT, `The report needs more than max_text_bytes=${String(limits.max_text_bytes)} bytes of text`, {
					name: "max_text_bytes",
					maximum: limits.max_text_bytes
				});
			};
			const typeName = (id) => {
				if (id < 0) {
					const known = WPF_BAML_KNOWN_TYPES[-id - 1];
					if (known !== undefined) return known[0];
				} else {
					const declared = types.get(id);
					if (declared !== undefined) return declared.name;
				}
				unresolved.add(`type ${String(id)}`);
				return `#type${String(id)}`;
			};
			const propertyName = (id) => {
				if (id < 0) {
					const known = WPF_BAML_KNOWN_PROPERTIES[-id - 1];
					const owner = known === null || known === undefined ? undefined : WPF_BAML_KNOWN_TYPES[known[0] - 1];
					if (known !== null && known !== undefined && owner !== undefined) return `${shortName(owner[0])}.${known[1]}`;
				} else {
					const declared = attributes.get(id);
					if (declared !== undefined) return `${shortName(typeName(declared.ownerTypeId))}.${declared.name}`;
				}
				unresolved.add(`property ${String(id)}`);
				return `#property${String(id)}`;
			};
			const stringValue = (id) => {
				const value = id < 0 ? WPF_BAML_KNOWN_STRINGS.get(-id) : strings.get(id);
				if (value !== undefined) return value;
				unresolved.add(`string ${String(id)}`);
				return `#string${String(id)}`;
			};
			const assemblyName = (id) => assemblies.get(id) ?? null;
			/** A static member: negative IDs are WPF system resource keys, not named here. */
			const staticMember = (id) => id < 0 ? `SystemResourceKey#${String(-id)}` : propertyName(id);
			const frames = [];
			/** The open element frames, so the nearest one is found without a scan. */
			const elementFrames = [];
			/**
			* Each element's binding target: its own containing property, or, inside
			* MultiBinding or PriorityBinding, the target its container inherited, so a
			* binding never walks its ancestors.
			*/
			const bindingTargets = [];
			const deferred = [];
			const currentElement = () => elementFrames.at(-1);
			const currentProperty = () => {
				const top = frames.at(-1);
				return top?.kind === "property" ? top.name : null;
			};
			const addProperty = (property, valueKind, value, converter = null) => {
				const element = currentElement()?.element;
				if (element === undefined) {
					unbalanced += 1;
					return;
				}
				charge(property, value, converter);
				element.properties.push({
					property,
					value_kind: valueKind,
					value,
					converter
				});
			};
			const addContent = (text) => {
				const element = currentElement()?.element;
				if (element === undefined) unbalanced += 1;
				else {
					charge(text);
					element.content.push(text);
				}
			};
			const reference = (property, kind, key) => {
				const element = currentElement()?.element;
				if (element === undefined) return;
				charge(property, key);
				references.push({
					element: element.index,
					property,
					kind,
					key
				});
			};
			/** The key section a key or static resource record belongs to, if any. */
			const keySection = () => {
				const section = deferred.at(-1);
				return section !== undefined && section.values === null ? section : undefined;
			};
			const openElement = (typeId, role, recordStart) => {
				if (elements.length >= limits.max_elements) throw decodeLimit(BAML_FORMAT, `The document has more than max_elements=${String(limits.max_elements)} elements`, {
					name: "max_elements",
					maximum: limits.max_elements
				}, { offset: recordStart });
				const parent = currentElement();
				const value = deferred.at(-1)?.values?.get(recordStart);
				const element = {
					index: elements.length,
					parent: parent?.element.index ?? null,
					depth: parent === undefined ? 0 : parent.element.depth + 1,
					type: typeName(typeId),
					property: currentProperty(),
					role,
					name: null,
					key: value?.key ?? null,
					uid: null,
					connection_id: null,
					properties: [],
					content: []
				};
				if (value !== undefined) value.attached = true;
				bindingTargets.push(parent !== undefined && BINDING_CONTAINERS.has(parent.element.type) ? bindingTargets[parent.element.index] ?? null : element.property);
				charge(element.type, element.property, element.key);
				elements.push(element);
				const frame = {
					kind: "element",
					element,
					statics: value?.statics ?? parent?.statics ?? null
				};
				frames.push(frame);
				elementFrames.push(frame);
			};
			/** A key or static resource element as the text XAML would spell. */
			const extensionText = (element) => {
				const args = [...element.content, ...element.properties.map(({ property, value }) => `${shortName(property)}=${value ?? "?"}`)];
				const type = shortName(element.type).replace(/Extension$/u, "");
				return `{${type === "Type" ? "x:Type" : type === "Static" ? "x:Static" : type}${args.length > 0 ? ` ${args.join(", ")}` : ""}}`;
			};
			const closeElement = () => {
				const top = frames.at(-1);
				if (top?.kind !== "element") {
					unbalanced += 1;
					while (frames.length > 0 && frames.at(-1)?.kind !== "element") frames.pop();
					if (frames.length === 0) return;
				}
				const frame = frames.pop();
				elementFrames.pop();
				const { element } = frame;
				if (element.role === "key") {
					const entry = keySection()?.keys.at(-1);
					if (entry !== undefined) entry.key = extensionText(element);
				} else if (element.role === "static-resource") {
					const entry = keySection()?.keys.at(-1);
					entry?.statics.push(element.content[0] ?? extensionText(element));
				} else if (element.type === typeName(-KNOWN.binding)) {
					const path = element.properties.find(({ property }) => property === "Binding.Path")?.value ?? element.content[0] ?? null;
					const target = bindingTargets[element.index] ?? null;
					charge(path, target);
					bindings.push({
						element: element.index,
						property: target,
						kind: "Binding",
						path
					});
				} else if (element.type === typeName(-KNOWN.staticResource) || element.type === typeName(-KNOWN.dynamicResource)) {
					const key = element.content[0];
					if (key !== undefined && element.property !== null && element.parent !== null) {
						charge(element.property, key);
						references.push({
							element: element.parent,
							property: element.property,
							kind: element.type === typeName(-KNOWN.staticResource) ? "StaticResource" : "DynamicResource",
							key
						});
					}
				}
			};
			/** A PropertyCustom value as text, by its known serializer. */
			const customValue = (cursor, serializerId) => {
				const length = cursor.remaining();
				switch (serializerId) {
					case KNOWN.dependencyPropertyConverter: {
						if (length === 2) return propertyName(cursor.i16());
						const owner = cursor.i16();
						return `${shortName(typeName(owner))}.${cursor.string()}`;
					}
					case KNOWN.booleanConverter: return length === 1 ? cursor.u8() === 0 ? "False" : "True" : null;
					case KNOWN.enumConverter: return length === 4 ? String(cursor.i32()) : null;
					case KNOWN.stringConverter: return cursor.string();
					case KNOWN.brushSerializer: {
						const kind = cursor.u8();
						if (kind === 1 && length === 5) return `#${cursor.u32().toString(16).toUpperCase().padStart(8, "0")}`;
						if (kind === 2) return cursor.string();
						return null;
					}
					default: return null;
				}
			};
			/** Every key of a finished dictionary must have started a value element. */
			const closeSection = (section) => {
				const missing = section.keys.find(({ attached }) => !attached);
				if (missing !== undefined) throw malformedInput(BAML_FORMAT, `Dictionary key ${missing.key ?? "(element key)"} does not start a value element`, {
					offset: section.end,
					field: "DefAttributeKey.valuePosition"
				});
			};
			let offset = featureEnd + 12;
			let records = 0;
			let ended = false;
			while (offset < bytes.length) {
				records += 1;
				if (records > limits.max_records) throw decodeLimit(BAML_FORMAT, `The document has more than max_records=${String(limits.max_records)} records`, {
					name: "max_records",
					maximum: limits.max_records
				}, { offset });
				const recordStart = offset;
				const type = reader.u8(offset);
				const layout = RECORD_LAYOUTS[type];
				if (layout === undefined || layout[1] === null) throw malformedInput(BAML_FORMAT, `Byte 0x${type.toString(16)} is not a BAML record type`, {
					offset,
					field: "record.type"
				});
				const [name, width] = layout;
				let dataStart = offset + 1;
				let end;
				if (width === "variable") {
					const size = readInt7(bytes, dataStart);
					if (!size.ok) throw size.error === "truncated" ? truncatedInput(BAML_FORMAT, `${String(name)} size is truncated`, {
						offset: dataStart,
						field: "record.size"
					}) : malformedInput(BAML_FORMAT, `${String(name)} size is not a 7-bit integer`, {
						offset: dataStart,
						field: "record.size"
					});
					if (size.value.value < size.value.size) throw malformedInput(BAML_FORMAT, `${String(name)} size is too small`, {
						offset: dataStart,
						field: "record.size"
					});
					end = dataStart + size.value.value;
					dataStart += size.value.size;
				} else {
					end = dataStart + width;
				}
				if (end > bytes.length) throw truncatedInput(BAML_FORMAT, `${String(name)} record is truncated`, {
					offset: recordStart,
					field: "record",
					extent: {
						availableBytes: bytes.length - recordStart,
						requiredBytes: end - recordStart
					}
				});
				const recordName = name;
				recordCounts[recordName] = (recordCounts[recordName] ?? 0) + 1;
				const cursor = new RecordCursor(reader, dataStart, end, recordName);
				while (deferred.length > 0 && recordStart >= deferred.at(-1).end) closeSection(deferred.pop());
				const section = keySection();
				if (section !== undefined && section.keyDepth === 0 && ![
					RECORD.DefAttributeKeyString,
					RECORD.DefAttributeKeyType,
					RECORD.KeyElementStart,
					RECORD.StaticResourceStart,
					RECORD.OptimizedStaticResource,
					RECORD.LineNumberAndPosition,
					RECORD.LinePosition
				].includes(type)) {
					const values = new Map();
					for (const entry of section.keys) {
						const at = recordStart + entry.valuePosition;
						if (entry.valuePosition < 0 || at >= section.end) throw malformedInput(BAML_FORMAT, "A dictionary key's value position lies outside its deferred content", {
							offset: recordStart,
							field: "DefAttributeKey.valuePosition"
						});
						values.set(at, entry);
					}
					section.values = values;
				}
				switch (type) {
					case RECORD.DocumentStart:
					case RECORD.EndAttributes:
					case RECORD.LineNumberAndPosition:
					case RECORD.LinePosition:
					case RECORD.ContentProperty:
					case RECORD.XmlAttribute:
					case RECORD.ProcessingInstruction:
					case RECORD.Comment:
					case RECORD.DefTag:
					case RECORD.StaticResourceId: break;
					case RECORD.DocumentEnd:
						ended = true;
						break;
					case RECORD.AssemblyInfo: {
						const assemblyId = cursor.i16();
						assemblies.set(assemblyId, cursor.string());
						break;
					}
					case RECORD.TypeInfo:
					case RECORD.TypeSerializerInfo: {
						const typeId = cursor.i16();
						const assemblyId = cursor.i16() & 4095;
						types.set(typeId, {
							name: cursor.string(),
							assemblyId
						});
						break;
					}
					case RECORD.AttributeInfo: {
						const attributeId = cursor.i16();
						const ownerTypeId = cursor.i16();
						const usage = cursor.u8();
						attributes.set(attributeId, {
							ownerTypeId,
							usage,
							name: cursor.string()
						});
						break;
					}
					case RECORD.StringInfo: {
						const stringId = cursor.i16();
						strings.set(stringId, cursor.string());
						break;
					}
					case RECORD.XmlnsProperty: {
						const prefix = cursor.string();
						const namespace = cursor.string();
						const ids = [];
						for (let left = cursor.i16(); left > 0; left -= 1) ids.push(cursor.i16());
						const names = ids.map((assembly) => assemblyName(assembly) ?? `#assembly${String(assembly)}`);
						charge(prefix, namespace, ...names);
						xmlNamespaces.push({
							prefix,
							namespace,
							assemblies: names
						});
						break;
					}
					case RECORD.PIMapping: {
						const xmlNamespace = cursor.string();
						const clrNamespace = cursor.string();
						const assembly = assemblyName(cursor.i16());
						charge(xmlNamespace, clrNamespace, assembly);
						clrMappings.push({
							xml_namespace: xmlNamespace,
							clr_namespace: clrNamespace,
							assembly
						});
						break;
					}
					case RECORD.ElementStart:
					case RECORD.NamedElementStart: {
						const typeId = cursor.i16();
						openElement(typeId, "element", recordStart);
						break;
					}
					case RECORD.StaticResourceStart: {
						const typeId = cursor.i16();
						if (section !== undefined) section.keyDepth += 1;
						openElement(typeId, "static-resource", recordStart);
						break;
					}
					case RECORD.KeyElementStart: {
						const typeId = cursor.i16();
						cursor.u8();
						const valuePosition = cursor.i32();
						if (section !== undefined) {
							section.keys.push({
								key: null,
								valuePosition,
								statics: [],
								attached: false
							});
							section.keyDepth += 1;
						}
						openElement(typeId, "key", recordStart);
						break;
					}
					case RECORD.ElementEnd:
						closeElement();
						break;
					case RECORD.KeyElementEnd:
					case RECORD.StaticResourceEnd:
						closeElement();
						if (section !== undefined && section.keyDepth > 0) section.keyDepth -= 1;
						break;
					case RECORD.DefAttributeKeyString:
					case RECORD.DefAttributeKeyType: {
						const valueId = cursor.i16();
						const isType = type === RECORD.DefAttributeKeyType;
						if (isType) cursor.u8();
						const valuePosition = cursor.i32();
						section?.keys.push({
							key: isType ? `{x:Type ${typeName(valueId)}}` : stringValue(valueId),
							valuePosition,
							statics: [],
							attached: false
						});
						break;
					}
					case RECORD.OptimizedStaticResource: {
						const flags = cursor.u8();
						const valueId = cursor.i16();
						const key = (flags & OPTIMIZED_TYPE_VALUE) !== 0 ? `{x:Type ${typeName(valueId)}}` : (flags & OPTIMIZED_STATIC_VALUE) !== 0 ? `{x:Static ${staticMember(valueId)}}` : stringValue(valueId);
						section?.keys.at(-1)?.statics.push(key);
						break;
					}
					case RECORD.DeferableContentStart: {
						const size = cursor.i32();
						const sectionEnd = end + size;
						const outer = deferred.at(-1);
						if (size < 0 || sectionEnd > bytes.length || outer !== undefined && sectionEnd > outer.end) throw malformedInput(BAML_FORMAT, "Deferred content extends past its document or enclosing section", {
							offset: recordStart,
							field: recordName
						});
						deferred.push({
							end: sectionEnd,
							keys: [],
							keyDepth: 0,
							values: null
						});
						break;
					}
					case RECORD.PropertyComplexStart:
					case RECORD.PropertyArrayStart:
					case RECORD.PropertyIListStart:
					case RECORD.PropertyIDictionaryStart:
						if (frames.at(-1)?.kind !== "element") throw malformedInput(BAML_FORMAT, `${recordName} does not open directly inside an element`, {
							offset: recordStart,
							field: recordName
						});
						frames.push({
							kind: "property",
							name: propertyName(cursor.i16())
						});
						break;
					case RECORD.PropertyComplexEnd:
					case RECORD.PropertyArrayEnd:
					case RECORD.PropertyIListEnd:
					case RECORD.PropertyIDictionaryEnd:
						if (frames.at(-1)?.kind === "property") frames.pop();
						else unbalanced += 1;
						break;
					case RECORD.ConstructorParametersStart:
						if (frames.at(-1)?.kind !== "element") throw malformedInput(BAML_FORMAT, "ConstructorParametersStart does not open directly inside an element", {
							offset: recordStart,
							field: recordName
						});
						frames.push({ kind: "constructor" });
						break;
					case RECORD.ConstructorParametersEnd:
						if (frames.at(-1)?.kind === "constructor") frames.pop();
						else unbalanced += 1;
						break;
					case RECORD.ConstructorParameterType:
						addContent(`{x:Type ${typeName(cursor.i16())}}`);
						break;
					case RECORD.ConnectionId: {
						const element = currentElement()?.element;
						if (element === undefined) unbalanced += 1;
						else element.connection_id = cursor.i32();
						break;
					}
					case RECORD.Property:
					case RECORD.PropertyWithConverter: {
						const attributeId = cursor.i16();
						const value = cursor.string();
						const converter = type === RECORD.PropertyWithConverter ? typeName(cursor.i16()) : null;
						const property = propertyName(attributeId);
						const element = currentElement()?.element;
						if (element !== undefined && (attributes.get(attributeId)?.usage === RUNTIME_NAME_USAGE || property === "FrameworkElement.Name" || property === "FrameworkContentElement.Name")) {
							charge(value);
							element.name = value;
						}
						addProperty(property, converter === null ? "literal" : "converted", value, converter);
						break;
					}
					case RECORD.PropertyCustom: {
						const property = propertyName(cursor.i16());
						const serializerId = cursor.i16() & ~SERIALIZER_TYPE_VALUE;
						const value = customValue(cursor, serializerId);
						if (value === null) undecodedCustomValues += 1;
						addProperty(property, "custom", value, typeName(-serializerId));
						break;
					}
					case RECORD.PropertyWithExtension: {
						const property = propertyName(cursor.i16());
						const flags = cursor.i16();
						const valueId = cursor.i16();
						const extensionId = flags & EXTENSION_ID_MASK;
						const argument = (flags & STATIC_EXTENSION_VALUE) !== 0 ? `{x:Static ${staticMember(valueId)}}` : (flags & TYPE_EXTENSION_VALUE) !== 0 ? `{x:Type ${typeName(valueId)}}` : extensionId === KNOWN.templateBinding ? propertyName(valueId) : extensionId === KNOWN.staticExtension ? staticMember(valueId) : extensionId === KNOWN.typeExtension ? typeName(valueId) : stringValue(valueId);
						const extension = typeName(-extensionId);
						addProperty(property, "extension", `{${shortName(extension).replace(/Extension$/u, "").replace(/^(Static|Type)$/u, "x:$1")} ${argument}}`, extension);
						if (extensionId === KNOWN.staticResource) reference(property, "StaticResource", argument);
						else if (extensionId === KNOWN.dynamicResource) reference(property, "DynamicResource", argument);
						else if (extensionId === KNOWN.templateBinding) {
							const element = currentElement()?.element;
							if (element !== undefined) {
								charge(property, argument);
								bindings.push({
									element: element.index,
									property,
									kind: "TemplateBinding",
									path: argument
								});
							}
						}
						break;
					}
					case RECORD.PropertyWithStaticResourceId: {
						const property = propertyName(cursor.i16());
						const index = cursor.i16();
						const key = currentElement()?.statics?.[index];
						if (key === undefined) unresolved.add(`static resource ${String(index)}`);
						const text = key ?? `#staticResource${String(index)}`;
						addProperty(property, "static-resource", `{StaticResource ${text}}`);
						reference(property, "StaticResource", text);
						break;
					}
					case RECORD.PropertyStringReference: {
						const property = propertyName(cursor.i16());
						addProperty(property, "string", stringValue(cursor.i16()));
						break;
					}
					case RECORD.PropertyTypeReference: {
						const property = propertyName(cursor.i16());
						addProperty(property, "type", `{x:Type ${typeName(cursor.i16())}}`);
						break;
					}
					case RECORD.Text:
					case RECORD.LiteralContent:
						addContent(cursor.string());
						break;
					case RECORD.TextWithConverter:
						addContent(cursor.string());
						break;
					case RECORD.TextWithId:
						addContent(stringValue(cursor.i16()));
						break;
					case RECORD.RoutedEvent:
					case RECORD.ClrEvent: {
						const property = propertyName(cursor.i16());
						addProperty(property, "event", cursor.string());
						break;
					}
					case RECORD.DefAttribute:
					case RECORD.PresentationOptionsAttribute: {
						const value = cursor.string();
						const directive = stringValue(cursor.i16());
						const element = currentElement()?.element;
						if (type === RECORD.DefAttribute && element !== undefined) {
							charge(value);
							if (directive === "Name") element.name = value;
							else if (directive === "Key") element.key = value;
							else if (directive === "Uid") element.uid = value;
							else if (directive === "Class") className = value;
						}
						addProperty(`${type === RECORD.DefAttribute ? "x" : "PresentationOptions"}:${directive}`, "directive", value);
						break;
					}
					default: break;
				}
				offset = end;
				if (ended) break;
			}
			for (const section of deferred.reverse()) closeSection(section);
			if (!ended) throw truncatedInput(BAML_FORMAT, "The record stream ends before DocumentEnd", {
				offset,
				field: "DocumentEnd"
			});
			for (const name of assemblies.values()) charge(name);
			for (const { name, assemblyId } of types.values()) charge(name, assemblyName(assemblyId));
			const coverage = new CoverageAccumulator().recordComplete();
			if (offset < bytes.length) coverage.recordOmission("trailing bytes after DocumentEnd");
			if (unresolved.size > 0) coverage.recordOmission("undeclared IDs");
			if (unbalanced > 0) coverage.recordOmission("records outside an element");
			if (frames.length > 0) coverage.recordOmission("scopes open at DocumentEnd");
			if (undecodedCustomValues > 0) coverage.recordOmission("undecoded binary-serialized values");
			const root = elements[0];
			const rootClass = root !== undefined && [...types.values()].some(({ name: declared }) => declared === root.type) ? root.type : null;
			const limitations = [];
			if (offset < bytes.length) limitations.push(`${String(bytes.length - offset)} byte(s) follow DocumentEnd and were not read.`);
			if (unresolved.size > 0) limitations.push(`${String(unresolved.size)} type, property, string or static resource ID(s) are not declared before use and are shown as #IDs: ${[...unresolved].slice(0, 8).join(", ")}.`);
			if (unbalanced > 0) limitations.push(`${String(unbalanced)} record(s) end or attach to an element that is not open.`);
			if (frames.length > 0) limitations.push(`${String(frames.length)} element or property scope(s) are still open at DocumentEnd.`);
			if (undecodedCustomValues > 0) limitations.push(`${String(undecodedCustomValues)} binary-serialized value(s), such as path geometry or point collections, are named by serializer and not decoded.`);
			const systemKeys = elements.some(({ properties }) => properties.some(({ value }) => value?.includes("SystemResourceKey#") === true));
			if (systemKeys) limitations.push("WPF system resource keys (SystemColors, SystemFonts, SystemParameters) are shown by their BAML ID, not their name.");
			return {
				artifact,
				format,
				known_types_source: WPF_BAML_KNOWN_SOURCE,
				class_name: className ?? rootClass,
				assemblies: [...assemblies].map(([assemblyId, name]) => ({
					id: assemblyId,
					name
				})),
				types: [...types].map(([typeId, { name, assemblyId }]) => ({
					id: typeId,
					name,
					assembly: assemblyName(assemblyId)
				})),
				xml_namespaces: xmlNamespaces,
				clr_mappings: clrMappings,
				elements,
				bindings,
				resource_references: references,
				record_counts: recordCounts,
				coverage: {
					status: coverage.finalizeKnown(),
					records,
					elements: elements.length
				},
				limitations
			};
		};
	})))();
}

// dist/dotnet/baml/BamlProvider.js
var OPERATION, isBudget, recovery, failureFor, BamlProvider;
function init_BamlProvider() {
	return (init_BamlProvider = __esmMin((() => {
		init_inspectBufferedArtifact();
		init_BamlProviderIdentity();
		init_resources();
		init_baml$1();
		init_bamlDecoder();
		init_parseFailureAnalysisError();
		init_classifyProviderFailure();
		init_offlineArtifactFailure();
		OPERATION = "inspect_baml";
		isBudget = (name) => name === "max_records" || name === "max_elements" || name === "max_text_bytes";
		recovery = (input, parameter, required) => ({
			retryable: false,
			limit: {
				...bamlBudgetLimit(parameter, input[parameter]),
				...typeof required === "number" ? { required_value: required } : {}
			}
		});
		failureFor = (cause, input, snapshot) => {
			return projectOfflineArtifactFailure(cause, {
				operation: OPERATION,
				providerId: BAML_PROVIDER_IDENTITY.id,
				path: input.path,
				description: "BAML",
				recognise: (failure) => {
					if (!isParseLimit(failure, "baml")) return undefined;
					const { name, required } = failure.failure.limit;
					if (!isBudget(name)) return undefined;
					return parseLimitConstraint(OPERATION, "capacity", failure, recovery(input, name, required));
				},
				fileSize: artifactFileSizeConstraintFor(OPERATION, BAML_FORMAT, () => bamlBudgetLimit("max_file_bytes", input.max_file_bytes))
			}, snapshot);
		};
		BamlProvider = class {
			identity = BAML_PROVIDER_IDENTITY;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, BAML_PROVIDER_IDENTITY, OPERATION);
			}
			inspect(input, options) {
				return inspectBufferedArtifact(this.#resources, input, options, (selected) => selected.max_file_bytes, decodeBaml, failureFor);
			}
		};
	})))();
}

// dist/composition/baml.js
var createBamlService;
function init_baml() {
	return (init_baml = __esmMin((() => {
		init_BamlService();
		init_BamlProvider();
		createBamlService = () => new BamlService(new BamlProvider());
	})))();
}

// dist/cli/bamlCommands.js
var bamlCommands_exports = /* @__PURE__ */ __exportAll({ registerBamlCommands: () => registerBamlCommands });
var registerBamlCommands;
function init_bamlCommands() {
	return (init_bamlCommands = __esmMin((() => {
		init_baml();
		init_bamlToolContracts();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		registerBamlCommands = (cli, logger) => {
			registerContractCommand(cli, logger, contractNamed(BAML_TOOL_CONTRACTS, "inspect_baml"), evidencePath("Inspect a WPF BAML document's element tree, bindings and resource references without loading WPF", "Local .baml file"), deliverWithService(createBamlService, "rea-baml"));
		};
	})))();
}

export { bamlCommands_exports, init_bamlCommands };