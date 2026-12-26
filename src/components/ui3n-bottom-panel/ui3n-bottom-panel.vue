<script lang="ts" setup>
  import { computed } from 'vue';
  import type { Ui3nBottomPanelProps, Ui3nBottomPanelEmits, Ui3nBottomPanelSlots } from './types';
  import type { Ui3nScrollbarVerticalProps } from '../ui3n-scrollbar-vertical/types';
  import Ui3nScrollbarVertical from '../ui3n-scrollbar-vertical/ui3n-scrollbar-vertical.vue';

  const DEFAULT_SCROLLBAR_PROPS: Ui3nScrollbarVerticalProps = {
    thumbMinHeight: 32,
    thumbActiveColor: 'var(--color-bg-control-accent-hover)',
    trackWidth: 8,
  };

  const props = withDefaults(defineProps<Ui3nBottomPanelProps>(), {
    closeOnOverlayClick: false,
    closeOnBodyClick: true,
  });
  const emit = defineEmits<Ui3nBottomPanelEmits>();
  defineSlots<Ui3nBottomPanelSlots>();

  const bodyStyle = computed<Record<string, string> | undefined>(() =>
    props.maxHeight ? { '--ui3n-bottom-panel-body-max-height': props.maxHeight } : undefined,
  );

  const scrollbarOptions = computed<Ui3nScrollbarVerticalProps>(() => ({
    ...DEFAULT_SCROLLBAR_PROPS,
    ...props.scrollbarProps,
  }));

  function close() {
    if (props.modelValue) {
      emit('update:modelValue', false);
    }
  }

  function onOverlayClick() {
    if (props.closeOnOverlayClick) {
      close();
    }
  }

  function onBodyClick() {
    if (props.closeOnBodyClick) {
      close();
    }
  }
</script>

<template>
  <transition name="bottom-panel">
    <div
      v-if="modelValue"
      data-ui3n="bottom-panel"
      :class="$style.wrapper"
    >
      <div
        data-ui3n="bottom-panel-overlay"
        :class="$style.overlay"
        @click="onOverlayClick"
      />

      <div
        data-ui3n="bottom-panel-panel"
        :class="$style.panel"
        @click="onBodyClick"
      >
        <div
          :class="$style.handle"
          role="button"
          @click.stop.prevent="close"
        >
          <slot name="closeIcon">
            <div :class="$style.handleIcon" />
          </slot>
        </div>

        <div
          :class="$style.body"
          :style="bodyStyle"
        >
          <ui3n-scrollbar-vertical
            :class="$style.scroll"
            v-bind="scrollbarOptions"
          >
            <slot />
          </ui3n-scrollbar-vertical>
        </div>
      </div>
    </div>
  </transition>
</template>

<style lang="scss" module>
  .wrapper {
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100dvh;
    z-index: var(--ui3n-bottom-panel-z-index, 1000);

    .overlay {
      position: absolute;
      inset: 0;
      background-color: oklch(from var(--color-bg-block-primary-default) calc(l * 0.1) c h / 0.5);
      backdrop-filter: blur(2px);
      z-index: 1;
      cursor: pointer;
    }

    .panel {
      --_bottom-panel-chrome-height: calc(
        var(--ui3n-bottom-panel-handle-height, 32px) + 16px + env(safe-area-inset-bottom)
      );

      position: absolute;
      bottom: 0;
      left: 0;
      display: flex;
      flex-direction: column;
      width: 100%;
      max-height: 100dvh;
      overflow: hidden;
      padding-bottom: calc(16px + env(safe-area-inset-bottom));
      background-color: var(--color-bg-block-primary-default);
      border-top-left-radius: 16px;
      border-top-right-radius: 16px;
      z-index: 2;

      .handle {
        display: flex;
        flex: none;
        width: 100%;
        height: var(--ui3n-bottom-panel-handle-height, 32px);
        justify-content: center;
        align-items: center;
        cursor: pointer;

        .handleIcon {
          position: relative;
          width: 24px;
          height: 12px;
          border-top: 2px solid var(--color-icon-table-secondary-default);

          &::before {
            content: '';
            position: absolute;
            left: 50%;
            top: 2px;
            width: 0;
            height: 0;
            border-left: 12px solid transparent;
            border-right: 12px solid transparent;
            border-top: 8px solid var(--color-icon-table-secondary-default);
            transform: translateX(-50%);
          }
        }
      }

      .body {
        flex: 1 1 auto;
        min-height: 0;
      }

      .scroll {
        height: auto;
        max-height: min(
          var(--ui3n-bottom-panel-body-max-height, 100dvh),
          calc(100dvh - var(--_bottom-panel-chrome-height))
        );
        max-height: round(
          down,
          min(
            var(--ui3n-bottom-panel-body-max-height, 100dvh),
            calc(100dvh - var(--_bottom-panel-chrome-height))
          ),
          1px
        );

        & > div:first-child {
          max-height: inherit;
        }
      }
    }
  }
</style>

<style lang="scss">
  .bottom-panel-enter-active,
  .bottom-panel-leave-active {
    transition: opacity 0.25s ease-in-out;

    & [data-ui3n='bottom-panel-panel'] {
      transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    }
  }

  .bottom-panel-enter-from,
  .bottom-panel-leave-to {
    opacity: 0;

    & [data-ui3n='bottom-panel-panel'] {
      transform: translateY(100%);
    }
  }
</style>
