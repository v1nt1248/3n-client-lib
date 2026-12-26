<script setup lang="ts">
  import { defineAsyncComponent, inject, ref } from 'vue';
  import { BOTTOM_PANELS_KEY } from '@/constants';
  import type { BottomPanelsPlugin } from '@/plugins/bottom-panels/types';
  import DemoLayout from './demo-layout.vue';
  import Ui3nBottomPanel from '../components/ui3n-bottom-panel/ui3n-bottom-panel.vue';
  import Ui3nButton from '../components/ui3n-button/ui3n-button.vue';
  import Ui3nIcon from '../components/ui3n-icon/ui3n-icon.vue';

  const bottomPanels = inject<BottomPanelsPlugin>(BOTTOM_PANELS_KEY)!;

  const isOpen = ref(false);
  const isCustomIconOpen = ref(false);
  const isScrollbarOpen = ref(false);

  const items = Array.from({ length: 30 }, (_, i) => `Item ${i + 1}`);

  async function openByPlugin() {
    const component = defineAsyncComponent(() => import('./test-bottom-panel-content.vue'));
    const res = await bottomPanels.$openBottomPanel(
      component,
      { text: 'Panel content opened from the code' },
      { closeOnOverlayClick: true, maxHeight: '60dvh' },
    );
    console.log('BOTTOM PANEL CLOSE RESULT => ', res);
  }
</script>

<template>
  <demo-layout title="Ui3nBottomPanel">
    <div class="panels">
      <div class="panelsCell">
        <ui3n-button @click="() => (isOpen = true)">Open (default)</ui3n-button>

        <ui3n-bottom-panel v-model="isOpen">
          <div class="panelContent">
            <div
              v-for="item in items"
              :key="item"
              class="panelItem"
            >
              {{ item }}
            </div>
          </div>
        </ui3n-bottom-panel>
      </div>

      <div class="panelsCell">
        <ui3n-button @click="() => (isCustomIconOpen = true)">Open (custom close icon)</ui3n-button>

        <ui3n-bottom-panel v-model="isCustomIconOpen">
          <template #closeIcon>
            <ui3n-icon
              icon="round-close"
              color="var(--color-icon-block-secondary-default)"
              size="24"
            />
          </template>

          <div class="panelContent">
            <div class="panelTitle">Custom close icon</div>
          </div>
        </ui3n-bottom-panel>
      </div>

      <div class="panelsCell">
        <ui3n-button @click="() => (isScrollbarOpen = true)">Open (custom scrollbar)</ui3n-button>

        <ui3n-bottom-panel
          v-model="isScrollbarOpen"
          :scrollbar-props="{ thumbMinHeight: 64, trackWidth: 12, thumbColor: 'var(--color-bg-control-accent-default)' }"
        >
          <div class="panelContent">
            <div
              v-for="item in items"
              :key="item"
              class="panelItem"
            >
              {{ item }}
            </div>
          </div>
        </ui3n-bottom-panel>
      </div>

      <div class="panelsCell">
        <ui3n-button @click="openByPlugin">Open (plugin)</ui3n-button>
      </div>
    </div>
  </demo-layout>
</template>

<style lang="scss">
  .panels {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;

    &Cell {
      display: flex;
      align-items: center;
    }
  }

  .panelContent {
    display: flex;
    flex-direction: column;
    padding: 8px 16px;
    color: var(--color-text-block-primary-default);
  }

  .panelTitle {
    padding: 8px 0;
    font-size: 16px;
    font-weight: 600;
    text-align: center;
  }

  .panelItem {
    display: flex;
    align-items: center;
    height: 36px;
    font-size: 14px;
  }
</style>
