<script lang="ts" setup>
  import { inject } from 'vue';
  import type { BottomPanelsPlugin } from '../../plugins/bottom-panels/types';
  import { BOTTOM_PANELS_KEY } from '@/constants';
  import Ui3nBottomPanel from './ui3n-bottom-panel.vue';

  const bottomPanels = inject<BottomPanelsPlugin>(BOTTOM_PANELS_KEY)!;

  function onPanelStateChange(id: string, value: boolean) {
    if (!value) {
      bottomPanels.$closeBottomPanel(id, { event: 'close' });
    }
  }
</script>

<template>
  <teleport to="body">
    <div
      v-for="panel in bottomPanels.bottomPanelStack.value"
      :id="`bottom-panel-wrapper-${panel.id}`"
      :key="panel.id"
      data-ui3n="bottom-panel-host"
    >
      <ui3n-bottom-panel
        :model-value="true"
        v-bind="panel.panelProps ?? {}"
        @update:model-value="(value: boolean) => onPanelStateChange(panel.id, value)"
      >
        <component
          :is="panel.component"
          v-bind="panel.props"
        />
      </ui3n-bottom-panel>
    </div>
  </teleport>
</template>
