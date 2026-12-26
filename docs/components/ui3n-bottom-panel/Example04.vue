<script setup lang="ts">
  defineProps<{
    text?: string;
  }>();
</script>

<template>
  <div class="bottom-panel-example-content">
    {{ text }}
  </div>
</template>

<style scoped>
  .bottom-panel-example-content {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px 16px;
    font-size: 14px;
    color: var(--color-text-block-primary-default);
  }
</style>
