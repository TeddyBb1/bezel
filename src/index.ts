/**
 * bezel-ui — public API.
 * Styles ship separately: `import "bezel-ui/styles.css"` once, at the root.
 * Fonts are the consumer's install (see README): IBM Plex Sans + Mono
 * via @fontsource, weights 400/500/600.
 */

// Styles — tokens first, then base; component css follows via imports below.
import "./tokens/tokens.css";
import "./styles/base.css";

// Tokens
export { bz, applyTheme, applyDensity, BZ_TOKENS } from "./tokens/tokens";
export type { BzToken, BzTokenVar, BzSpace, BzTheme, BzDensity } from "./tokens/tokens";

// Primitives
export { Button } from "./components/Button";
export type { ButtonProps, ButtonVariant, ButtonSize } from "./components/Button";
export { Input } from "./components/Input";
export type { InputProps } from "./components/Input";
export { Select } from "./components/Select";
export type { SelectProps } from "./components/Select";
export { Checkbox } from "./components/Checkbox";
export type { CheckboxProps } from "./components/Checkbox";
export { Radio } from "./components/Radio";
export type { RadioProps } from "./components/Radio";
export { Switch } from "./components/Switch";
export type { SwitchProps } from "./components/Switch";
export { Label, FormField } from "./components/Label";
export type { LabelProps, FormFieldProps } from "./components/Label";
export { Badge } from "./components/Badge";
export type { BadgeProps, BadgeTone } from "./components/Badge";
export { Avatar } from "./components/Avatar";
export type { AvatarProps } from "./components/Avatar";
export { Tag } from "./components/Tag";
export type { TagProps } from "./components/Tag";
export { Kbd } from "./components/Kbd";
export { Spinner } from "./components/Spinner";
export type { SpinnerProps } from "./components/Spinner";
export { Icon } from "./components/Icon";
export type { IconProps, IconName } from "./components/Icon";

// Forms
export { Textarea } from "./components/Textarea";
export type { TextareaProps } from "./components/Textarea";
export { Combobox } from "./components/Combobox";
export type { ComboboxProps, ComboboxOption } from "./components/Combobox";
export { MultiSelect } from "./components/MultiSelect";
export type { MultiSelectProps } from "./components/MultiSelect";
export { DateField } from "./components/DateField";
export type { DateFieldProps } from "./components/DateField";
export { DateRangeField } from "./components/DateRangeField";
export type { DateRangeFieldProps } from "./components/DateRangeField";
export { Slider } from "./components/Slider";
export type { SliderProps } from "./components/Slider";
export { FileDrop } from "./components/FileDrop";
export type { FileDropProps } from "./components/FileDrop";

// Layout & navigation
export { Stack } from "./components/Stack";
export type { StackProps } from "./components/Stack";
export { Grid } from "./components/Grid";
export type { GridProps } from "./components/Grid";
export { Divider } from "./components/Divider";
export type { DividerProps } from "./components/Divider";
export { Panel } from "./components/Panel";
export type { PanelProps } from "./components/Panel";
export { PageHeader } from "./components/PageHeader";
export type { PageHeaderProps } from "./components/PageHeader";
export { Breadcrumbs } from "./components/Breadcrumbs";
export type { Crumb } from "./components/Breadcrumbs";
export { Tabs, tabPanelProps } from "./components/Tabs";
export type { TabsProps, TabItem } from "./components/Tabs";
export { SegmentedControl } from "./components/SegmentedControl";
export type { SegmentedControlProps, SegmentedOption } from "./components/SegmentedControl";
export { Accordion } from "./components/Accordion";
export type { AccordionProps, AccordionItem } from "./components/Accordion";
export { Stepper } from "./components/Stepper";
export type { StepperProps, StepperStep } from "./components/Stepper";
export { TreeView } from "./components/TreeView";
export type { TreeViewProps, TreeNode } from "./components/TreeView";

// Data
export { Table } from "./components/Table";
export type { TableProps, Column, SortState } from "./components/Table";
export { KeyValue } from "./components/KeyValue";
export type { KeyValueProps, KeyValueItem } from "./components/KeyValue";
export { EmptyState } from "./components/EmptyState";
export type { EmptyStateProps } from "./components/EmptyState";
export { Skeleton } from "./components/Skeleton";
export type { SkeletonProps } from "./components/Skeleton";
export { Pagination } from "./components/Pagination";
export type { PaginationProps } from "./components/Pagination";
export { KpiTile } from "./components/KpiTile";
export type { KpiTileProps } from "./components/KpiTile";
export { Sparkline } from "./components/Sparkline";
export type { SparklineProps } from "./components/Sparkline";
export { ProgressBar } from "./components/ProgressBar";
export type { ProgressBarProps } from "./components/ProgressBar";
export { BarChart } from "./components/BarChart";
export type { BarChartProps } from "./components/BarChart";
export { LineChart } from "./components/LineChart";
export type { LineChartProps } from "./components/LineChart";

// Overlay & feedback
export { ToastProvider, useToast } from "./components/Toast";
export type { ToastTone } from "./components/Toast";
export { Dialog } from "./components/Dialog";
export type { DialogProps } from "./components/Dialog";
export { Drawer } from "./components/Drawer";
export type { DrawerProps } from "./components/Drawer";
export { Tooltip } from "./components/Tooltip";
export type { TooltipProps } from "./components/Tooltip";
export { Alert } from "./components/Alert";
export type { AlertProps, AlertTone } from "./components/Alert";
export { Popover } from "./components/Popover";
export type { PopoverProps, PopoverPlacement } from "./components/Popover";
export { Menu } from "./components/Menu";
export type { MenuProps, MenuItem } from "./components/Menu";
export { CommandPalette, useCommandK } from "./components/CommandPalette";
export type { CommandPaletteProps, CommandGroup, Command } from "./components/CommandPalette";
