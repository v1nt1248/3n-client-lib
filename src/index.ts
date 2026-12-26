/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Component, Ref } from 'vue';
import 'pinia';
import type Ui3nButton from './components/ui3n-button/ui3n-button.vue';
import type Ui3nChip from './components/ui3n-chip/ui3n-chip.vue';
import type Ui3nCheckbox from './components/ui3n-checkbox/ui3n-checkbox.vue';
import type Ui3nDialog from './components/ui3n-dialog/ui3n-dialog.vue';
import type { Ui3nDialogEvent } from './components/ui3n-dialog/types';
import type Ui3nBottomPanel from './components/ui3n-bottom-panel/ui3n-bottom-panel.vue';
import type Ui3nBottomPanelProvider from './components/ui3n-bottom-panel/ui3n-bottom-panel-provider.vue';
import type Ui3nDropFiles from './components/ui3n-drop-files/ui3n-drop-files.vue';
import type Ui3nEmoji from './components/ui3n-emoji/ui3n-emoji.vue';
import type Ui3nIcon from './components/ui3n-icon/ui3n-icon.vue';
import type Ui3nInput from './components/ui3n-input/ui3n-input.vue';
import type Ui3nInputFile from './components/ui3n-input-file/ui3n-input-file.vue';
import type Ui3nList from './components/ui3n-list/ui3n-list.vue';
import type Ui3nMenu from './components/ui3n-menu/ui3n-menu.vue';
import type Ui3nNotification from './components/ui3n-notification/ui3n-notification.vue';
import type { Ui3nNotificationProps } from './components/ui3n-notification/types';
import type Ui3nTableSortIcon from './components/ui3n-table/ui3n-table-sort-icon.vue';
import type Ui3nTable from './components/ui3n-table/ui3n-table.vue';
import type Ui3nText from './components/ui3n-text/ui3n-text.vue';
import type Ui3nVirtualScroll from './components/ui3n-virtual-scroll/ui3n-virtual-scroll.vue';
import type Ui3nTabs from './components/ui3n-tabs/ui3n-tabs.vue';
import type Ui3nBadge from './components/ui3n-badge/ui3n-badge.vue';
import type Ui3nBreadcrumb from './components/ui3n-breadcrumbs/ui3n-breadcrumb.vue';
import type Ui3nBreadcrumbs from './components/ui3n-breadcrumbs/ui3n-breadcrumbs.vue';
import type Ui3nSwitch from './components/ui3n-switch/ui3n-switch.vue';
import type Ui3nStepLineBar from './components/ui3n-step-line-bar/ui3n-step-line-bar.vue';
import type Ui3nProgressLinear from './components/ui3n-progress/ui3n-progress-linear.vue';
import type Ui3nProgressCircular from './components/ui3n-progress/ui3n-progress-circular.vue';
import type Ui3nRadio from './components/ui3n-radio-group/ui3n-radio.vue';
import type Ui3nRadioGroup from './components/ui3n-radio-group/ui3n-radio-group.vue';
import type Ui3nEditable from './components/ui3n-editable/ui3n-editable.vue';
import type Ui3nAutocomplete from './components/ui3n-autocomplete/ui3n-autocomplete.vue';
import type Ui3nSlider from './components/ui3n-slider/ui3n-slider.vue';
import type Ui3nSelector from './components/ui3n-selector/ui3n-selector.vue';
import type Ui3nTimePicker from './components/ui3n-date-time/ui3n-time-picker.vue';
import type Ui3nCalendar from './components/ui3n-date-time/ui3n-calendar.vue';
import type Ui3nDatePicker from './components/ui3n-date-time/ui3n-date-picker.vue';
import type Ui3nMobileMenu from './components/ui3n-mobile-menu/ui3n-mobile-menu.vue';
import type Ui3nMobileMenuItem from './components/ui3n-mobile-menu-item/ui3n-mobile-menu-item.vue';
import type Ui3nScrollbarVertical from './components/ui3n-scrollbar-vertical/ui3n-scrollbar-vertical.vue';
import type Ui3nScrollbarHorizontal from './components/ui3n-scrollbar-horizontal/ui3n-scrollbar-horizontal.vue';
import type Ui3nScrollbar from './components/ui3n-scrollbar/ui3n-scrollbar.vue';
import type Ui3nHtml from './directives/ui3n-html';
import type Ui3nClickOutside from './directives/ui3n-click-outside';
import type Ui3nResize from './directives/ui3n-resize';
import type Ui3nRipple from './directives/ui3n-ripple';
import type Ui3nTitle from './directives/ui3n-title';
import type Ui3nLongPress from './directives/ui3n-long-press';
import type { VueEventBus } from './plugins/vue-bus/types';
import type { ExtractComponentProps } from './types/components.types';
import type { DialogOptions } from './plugins/dialogs/types';
import type {
  BottomPanelOptions,
  BottomPanelConfigProps,
  Ui3nBottomPanelEvent,
} from './plugins/bottom-panels/types';
import type { TooltipsPlugin } from './plugins/tooltips/types';

export * from './constants';
export * from './utils';
export * from './plugins';
export * from './directives';
export * from './components';
export * from './types';

declare module 'vue' {
  interface ComponentCustomProperties {
    $openDialog: <V>(
      component: Component,
      props: ExtractComponentProps<Component>,
    ) => Promise<{ event: Ui3nDialogEvent; data?: V }>;
    $closeDialog: <V>(id: string, value: { event: Ui3nDialogEvent; data?: V }) => void;
    $closeDialogs: () => void;
    dialogStack: Ref<DialogOptions<any>[]>;
    $openBottomPanel: <V>(
      component: Component,
      props: ExtractComponentProps<Component>,
      panelProps?: BottomPanelConfigProps,
    ) => Promise<{ event: Ui3nBottomPanelEvent; data?: V }>;
    $closeBottomPanel: <V>(id: string, value?: { event: Ui3nBottomPanelEvent; data?: V }) => void;
    $closeBottomPanels: () => void;
    bottomPanelStack: Ref<BottomPanelOptions<any>[]>;
    $createNotice: (params: Ui3nNotificationProps) => void;
    $emitter: VueEventBus<any>;
    $tooltip: TooltipsPlugin;
  }

  interface GlobalComponents {
    Ui3nAutocomplete: typeof Ui3nAutocomplete;
    Ui3nBadge: typeof Ui3nBadge;
    Ui3nBreadcrumb: typeof Ui3nBreadcrumb;
    Ui3nBreadcrumbs: typeof Ui3nBreadcrumbs;
    Ui3nButton: typeof Ui3nButton;
    Ui3nCheckbox: typeof Ui3nCheckbox;
    Ui3nChip: typeof Ui3nChip;
    Ui3nDialog: typeof Ui3nDialog;
    Ui3nBottomPanel: typeof Ui3nBottomPanel;
    Ui3nBottomPanelProvider: typeof Ui3nBottomPanelProvider;
    Ui3nDropFiles: typeof Ui3nDropFiles;
    Ui3nEditable: typeof Ui3nEditable;
    Ui3nEmoji: typeof Ui3nEmoji;
    Ui3nIcon: typeof Ui3nIcon;
    Ui3nInput: typeof Ui3nInput;
    Ui3nInputFile: typeof Ui3nInputFile;
    Ui3nList: typeof Ui3nList;
    Ui3nMenu: typeof Ui3nMenu;
    Ui3nNotification: typeof Ui3nNotification;
    Ui3nSwitch: typeof Ui3nSwitch;
    Ui3nStepLineBar: typeof Ui3nStepLineBar;
    Ui3nProgressLinear: typeof Ui3nProgressLinear;
    Ui3nProgressCircular: typeof Ui3nProgressCircular;
    Ui3nRadio: typeof Ui3nRadio;
    Ui3nRadioGroup: typeof Ui3nRadioGroup;
    Ui3nSelector: typeof Ui3nSelector;
    Ui3nTimePicker: typeof Ui3nTimePicker;
    Ui3nCalendar: typeof Ui3nCalendar;
    Ui3nDatePicker: typeof Ui3nDatePicker;
    Ui3nSlider: typeof Ui3nSlider;
    Ui3nTableSortIcon: typeof Ui3nTableSortIcon;
    Ui3nTable: typeof Ui3nTable;
    Ui3nTabs: typeof Ui3nTabs;
    Ui3nText: typeof Ui3nText;
    Ui3nVirtualScroll: typeof Ui3nVirtualScroll;
    Ui3nMobileMenu: typeof Ui3nMobileMenu;
    Ui3nMobileMenuMenuItem: typeof Ui3nMobileMenuItem;
    Ui3nScrollbarVertical: typeof Ui3nScrollbarVertical;
    Ui3nScrollbarHorizontal: typeof Ui3nScrollbarHorizontal;
    Ui3nScrollbar: typeof Ui3nScrollbar;
  }

  interface GlobalDirectives {
    Ui3nHtml: typeof Ui3nHtml;
    Ui3nClickOutside: typeof Ui3nClickOutside;
    Ui3nResize: typeof Ui3nResize;
    Ui3nRipple: typeof Ui3nRipple;
    Ui3nTitle: typeof Ui3nTitle;
    Ui3nLongPress: typeof Ui3nLongPress;
  }
}

declare module 'pinia' {
  export interface PiniaCustomProperties {
    $dialogs: {
      open: <V>(
        component: Component,
        props: ExtractComponentProps<Component>,
      ) => Promise<{ event: Ui3nDialogEvent; data?: V }>;
      close: <V>(id: string, value: { event: Ui3nDialogEvent; data?: V }) => void;
      closeAll: () => void;
      dialogStack: Ref<DialogOptions<any>[]>;
    };
    $bottomPanels: {
      open: <V>(
        component: Component,
        props: ExtractComponentProps<Component>,
        panelProps?: BottomPanelConfigProps,
      ) => Promise<{ event: Ui3nBottomPanelEvent; data?: V }>;
      close: <V>(id: string, value?: { event: Ui3nBottomPanelEvent; data?: V }) => void;
      closeAll: () => void;
      bottomPanelStack: Ref<BottomPanelOptions<any>[]>;
    };
    $createNotice: (params: Ui3nNotificationProps) => void;
    $emitter: VueEventBus<any>;
    $tooltip: TooltipsPlugin;
  }
}
