/*  eslint-disable @typescript-eslint/no-explicit-any */
import { markRaw, type App, type Component, ref, type Ref } from 'vue';
import type { ExtractComponentProps } from '../../types';
import type {
  BottomPanelsPlugin,
  BottomPanelOptions,
  BottomPanelConfigProps,
  Ui3nBottomPanelEvent,
} from './types';
import { getRandomId } from '../../utils';
import { BOTTOM_PANELS_KEY } from '../../constants';

export default {
  install(app: App) {
    const bottomPanelStack = ref<BottomPanelOptions<any>[]>([]);

    function $openBottomPanel<V, E extends string = never>(
      component: Component,
      props: ExtractComponentProps<Component>,
      panelProps?: BottomPanelConfigProps,
    ): Promise<{ event: Ui3nBottomPanelEvent<E>; data?: V }> {
      return new Promise((resolve: (value: { event: Ui3nBottomPanelEvent<E>; data?: V }) => void) => {
        bottomPanelStack.value.push({
          id: getRandomId(5),
          component: markRaw(component),
          props,
          panelProps,
          resolve: resolve as (value: { event: Ui3nBottomPanelEvent<E>; data?: V }) => void,
        });
      });
    }

    function $closeBottomPanel<V, E extends string = never>(
      id: string,
      value: { event: Ui3nBottomPanelEvent<E>; data?: V } = { event: 'close' },
    ): void {
      const index = bottomPanelStack.value.findIndex(m => m.id === id);
      if (index !== -1) {
        // @ts-expect-error
        bottomPanelStack.value[index].resolve(value);
        bottomPanelStack.value.splice(index, 1);
      }
    }

    function $closeBottomPanels() {
      bottomPanelStack.value = [];
    }

    app.config.globalProperties.$bottomPanel = {
      bottomPanelStack,
      $openBottomPanel,
      $closeBottomPanel,
      $closeBottomPanels,
    };

    app.provide<BottomPanelsPlugin>(BOTTOM_PANELS_KEY, {
      // @ts-expect-error
      bottomPanelStack,
      $openBottomPanel,
      $closeBottomPanel,
      $closeBottomPanels,
    });
  },
};

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    bottomPanelStack: Ref<BottomPanelOptions<any>[]>;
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
  }
}
