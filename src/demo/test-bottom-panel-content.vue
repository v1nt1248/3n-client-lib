<script lang="ts" setup>
  defineProps<{
    text?: string;
  }>();
</script>

<template>
  <div class="test-bottom-panel-content">
    {{ text }}
  </div>
</template>

<style lang="scss" scoped>
  .test-bottom-panel-content {
    padding: 16px;
    font-size: var(--font-14);
    color: var(--color-text-block-primary-default);
  }
</style>
