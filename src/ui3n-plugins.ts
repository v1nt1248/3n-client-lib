/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Component, Ref } from 'vue';
import 'pinia';
import type { ExtractComponentProps } from './types';
import type { Ui3nNotificationProps } from './components/ui3n-notification/types';
import type { Ui3nDialogEvent } from './components/ui3n-dialog/types';
import {
  notifications,
  storeNotifications,
  type NotificationsPlugin,
  dialogs,
  storeDialogs,
  type DialogOptions,
  type DialogsPlugin,
  bottomPanels,
  storeBottomPanels,
  type BottomPanelsPlugin,
  type BottomPanelOptions,
  type BottomPanelConfigProps,
  type Ui3nBottomPanelEvent,
  vueBus,
  storeVueBus,
  type VueBusPlugin,
  theme,
  storeTheme,
  type ThemePlugin,
  type ThemePluginOptions,
  type ThemeId,
  tooltips,
  storeTooltips,
  type TooltipsPlugin,
  type TooltipHandle,
  type TooltipTarget,
  type Ui3nTooltipShowOptions,
  type Ui3nTooltipAttachOptions,
} from './plugins';
import type { CbFunction, VueEventBus } from './plugins/vue-bus/types';
import {
  NOTIFICATIONS_KEY,
  DIALOGS_KEY,
  BOTTOM_PANELS_KEY,
  VUEBUS_KEY,
  THEME_KEY,
  TOOLTIPS_KEY,
} from './constants';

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
    $theme: ThemePlugin;
    $tooltip: TooltipsPlugin;
  }
}

declare module 'pinia' {
  export interface PiniaCustomProperties {
    $createNotice: (params: Ui3nNotificationProps) => void;
    $emitter: VueEventBus<any>;
    $theme: ThemePlugin;
    $tooltip: TooltipsPlugin;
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
  }
}

export {
  notifications,
  storeNotifications,
  NOTIFICATIONS_KEY,
  NotificationsPlugin,
  dialogs,
  storeDialogs,
  DIALOGS_KEY,
  DialogsPlugin,
  DialogOptions,
  bottomPanels,
  storeBottomPanels,
  BOTTOM_PANELS_KEY,
  BottomPanelsPlugin,
  BottomPanelOptions,
  BottomPanelConfigProps,
  Ui3nBottomPanelEvent,
  vueBus,
  storeVueBus,
  VUEBUS_KEY,
  CbFunction,
  VueBusPlugin,
  VueEventBus,
  theme,
  storeTheme,
  ThemePlugin,
  ThemePluginOptions,
  ThemeId,
  THEME_KEY,
  tooltips,
  storeTooltips,
  TOOLTIPS_KEY,
  TooltipsPlugin,
  TooltipHandle,
  TooltipTarget,
  Ui3nTooltipShowOptions,
  Ui3nTooltipAttachOptions,
};
