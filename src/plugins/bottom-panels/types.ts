/*  eslint-disable @typescript-eslint/no-explicit-any */
import type { Component, Ref } from 'vue';
import type { ExtractComponentProps } from '../../types/components.types';
import type { Ui3nBottomPanelProps } from '../../components/ui3n-bottom-panel/types';

/**
 * Bottom panel event base types
 */
export type Ui3nBottomPanelEventBase = 'close';

/**
 * Bottom panel event types
 */
export type Ui3nBottomPanelEvent<E extends string = never> = Ui3nBottomPanelEventBase | E;

export type BottomPanelConfigProps = Omit<Ui3nBottomPanelProps, 'modelValue'>;

export interface BottomPanelOptions<V, E extends string = never> {
  id: string;
  component: Component;
  props: ExtractComponentProps<Component>;
  panelProps?: BottomPanelConfigProps;
  resolve: (value: { event: Ui3nBottomPanelEvent<E>; data?: V }) => void;
}

export interface BottomPanelsPlugin {
  $openBottomPanel: <V, E extends string = never>(
    component: Component,
    props: ExtractComponentProps<Component>,
    panelProps?: BottomPanelConfigProps,
  ) => Promise<{ event: Ui3nBottomPanelEvent<E>; data?: V }>;
  $closeBottomPanel: <V, E extends string = never>(
    id: string,
    value?: { event: Ui3nBottomPanelEvent<E>; data?: V },
  ) => void;
  $closeBottomPanels: () => void;
  bottomPanelStack: Ref<BottomPanelOptions<any, ''>[]>;
}
