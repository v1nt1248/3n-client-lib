/* eslint-disable @typescript-eslint/no-explicit-any */
import { markRaw } from 'vue';
import type { Component, Ref } from 'vue';
import type { ExtractComponentProps } from '../../types';
import type { BottomPanelConfigProps, BottomPanelOptions, Ui3nBottomPanelEvent } from './types';

export function storeBottomPanels(context: any): {
  $bottomPanels: {
    open: <V, E extends string = never>(
      component: Component,
      props: ExtractComponentProps<Component>,
      panelProps?: BottomPanelConfigProps,
    ) => Promise<{ event: Ui3nBottomPanelEvent<E>; data?: V }>;
    close: <V, E extends string = never>(
      id: string,
      value?: { event: Ui3nBottomPanelEvent<E>; data?: V },
    ) => void;
    closeAll: () => void;
    bottomPanelStack: Ref<BottomPanelOptions<any>[]>;
  };
} {
  const { app = {} } = context;
  const { config = {} } = app;
  const { globalProperties = {} } = config;
  const { $bottomPanel } = globalProperties;

  return {
    $bottomPanels: markRaw({
      open: $bottomPanel.$openBottomPanel,
      close: $bottomPanel.$closeBottomPanel,
      closeAll: $bottomPanel.$closeBottomPanels,
      bottomPanelStack: $bottomPanel.bottomPanelStack,
    }),
  };
}
