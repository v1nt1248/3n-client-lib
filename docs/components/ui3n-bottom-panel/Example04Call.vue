<script setup lang="ts">
  import { getCurrentInstance } from 'vue';
  import Ui3nButton from '@/components/ui3n-button/ui3n-button.vue';
  import Example04Panel from './Example04.vue';

  const app = getCurrentInstance();
  const openBottomPanel = app?.appContext.config.globalProperties.$bottomPanel.$openBottomPanel;

  async function handleOpen() {
    if (!openBottomPanel) {
      console.error('Plugin method $openBottomPanel not found!');
      return;
    }

    const res = await openBottomPanel(
      Example04Panel,
      { text: 'This panel was opened from the code' },
      { closeOnOverlayClick: true, maxHeight: '60dvh' },
    );

    console.log('Bottom panel promise resolved with:', res);
  }
</script>

<template>
  <ClientOnly>
    <div class="demo-container">
      <Ui3nButton @click="handleOpen">Open Bottom Panel From Code</Ui3nButton>
    </div>
  </ClientOnly>
</template>
