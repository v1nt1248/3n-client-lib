<script setup lang="ts">
  import { ref } from 'vue';
  import Ui3nBottomPanel from '@/components/ui3n-bottom-panel/ui3n-bottom-panel.vue';
  import Ui3nButton from '@/components/ui3n-button/ui3n-button.vue';
  import Ui3nIcon from '@/components/ui3n-icon/ui3n-icon.vue';

  const isOpen = ref(false);
</script>

<template>
  <div :class="$style.wrapper">
    <Ui3nButton @click="isOpen = true">Open with custom close icon</Ui3nButton>

    <Ui3nBottomPanel v-model="isOpen">
      <template #closeIcon>
        <Ui3nIcon
          icon="round-close"
          color="var(--color-icon-block-secondary-default)"
          size="24"
        />
      </template>

      <div :class="$style.body">
        Custom content for the `closeIcon` slot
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
    align-items: center;
    justify-content: center;
    padding: 24px 16px;
    font-size: 14px;
    color: var(--color-text-block-primary-default);
  }
</style>
