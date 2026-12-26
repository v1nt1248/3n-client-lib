<script setup lang="ts">
  import { ref } from 'vue';
  import Ui3nBottomPanel from '@/components/ui3n-bottom-panel/ui3n-bottom-panel.vue';
  import Ui3nButton from '@/components/ui3n-button/ui3n-button.vue';

  const isOpen = ref(false);
  const items = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`);

  const scrollbarProps = {
    thumbMinHeight: 64,
    trackWidth: 12,
    thumbColor: 'var(--color-bg-control-accent-default)',
  };
</script>

<template>
  <div :class="$style.wrapper">
    <Ui3nButton @click="isOpen = true">Open with custom scrollbar</Ui3nButton>

    <Ui3nBottomPanel
      v-model="isOpen"
      :scrollbar-props="scrollbarProps"
    >
      <div :class="$style.body">
        <div
          v-for="item in items"
          :key="item"
          :class="$style.item"
        >
          {{ item }}
        </div>
      </div>
    </Ui3nBottomPanel>
  </div>
</template>

<style lang="scss" module>
  .wrapper {
    display: flex;
    align-items: center;
    padding: 8px 0;
  }

  .body {
    display: flex;
    flex-direction: column;
    padding: 8px 16px;
  }

  .item {
    display: flex;
    align-items: center;
    height: 36px;
    font-size: 14px;
    color: var(--color-text-block-primary-default);
  }
</style>
