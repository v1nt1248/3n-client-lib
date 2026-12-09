<script lang="ts" setup>
  import { computed, useSlots } from 'vue';
  import type { Ui3nMobileMenuProps, Ui3nMobileMenuEmits, Ui3nMobileMenuSlots } from './types';
  import Ui3nButton from '../ui3n-button/ui3n-button.vue';

  const props = withDefaults(defineProps<Ui3nMobileMenuProps>(), {
    side: 'left',
  });
  const emits = defineEmits<Ui3nMobileMenuEmits>();
  defineSlots<Ui3nMobileMenuSlots>();

  const slots = useSlots();

  const hasCustomTrigger = computed(() => !!slots.trigger);

  const inlineStyles = computed(() => {
    const numericWidth = !isNaN(Number(props.width));
    const widthStr = numericWidth ? `${props.width}px` : props.width || '240px';
    const blurStr = props.withBlur ? '2px' : '0';
    const sideSign = props.side === 'right' ? '1' : '-1';

    return {
      '--ui3n-menu-width-custom': widthStr,
      '--ui3n-menu-blur-custom': blurStr,
      '--ui3n-menu-side-sign': sideSign,
    };
  });

  function toggleMenu() {
    emits('update:modelValue', !props.modelValue);
  }

  function onTriggerKeydown(event: KeyboardEvent) {
    if (!hasCustomTrigger.value) {
      return;
    }

    if (event.key !== 'Enter' && event.key !== ' ') {
      return;
    }

    event.preventDefault();
    toggleMenu();
  }
</script>

<template>
  <div
    data-ui3n="mobile-menu"
    :class="$style.ui3nMobileMenu"
    :style="inlineStyles"
  >
    <div
      v-if="!modelValue"
      :class="$style.menuTrigger"
      :role="hasCustomTrigger ? 'button' : undefined"
      :tabindex="hasCustomTrigger ? 0 : undefined"
      @click.stop.prevent="toggleMenu"
      @keydown="onTriggerKeydown"
    >
      <slot name="trigger">
        <ui3n-button
          type="icon"
          :class="$style.menuButton"
          color="var(--color-bg-block-primary-default)"
          icon="round-menu"
          icon-color="var(--color-icon-block-primary-default)"
          icon-size="32"
        />
      </slot>
    </div>

    <transition name="slide-fade">
      <div
        v-if="modelValue"
        :class="$style.menuWrapper"
      >
        <div
          :class="$style.overlay"
          @click="toggleMenu"
        />

        <div :class="[$style.menuPanel, side === 'right' && $style.menuPanelRight]">
          <div :class="$style.appMenu">
            <div :class="$style.appMenuHeader">
              <slot name="header" />
            </div>
            <div :class="$style.appMenuBody">
              <slot name="menuBody" />
            </div>
            <div :class="$style.appMenuFooter">
              <slot name="footer" />
            </div>
          </div>

          <ui3n-button
            type="icon"
            icon="round-close"
            color="transparent"
            icon-color="var(--color-icon-block-secondary-default)"
            icon-size="32"
            :class="$style.closeBtn"
            @click.stop.prevent="toggleMenu"
          />
        </div>
      </div>
    </transition>
  </div>
</template>

<style lang="scss" module>
  @use '../../assets/styles/mixins' as mixins;

  .ui3nMobileMenu {
    --_menu-width-custom: var(--ui3n-menu-width-custom, 240px);
    --_menu-color: var(--ui3n-menu-color, var(--color-text-block-primary-default));
    --_menu-bg-color: var(--ui3n-menu-bg-color, var(--color-bg-block-primary-default));

    display: inline-block;
    width: max-content;
  }

  .menuWrapper {
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100dvh;
    z-index: 1050;
    pointer-events: auto;
  }

  .menuPanel {
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    align-items: flex-start;
    height: 100dvh;
    z-index: 2;
  }

  .menuPanelRight {
    left: auto;
    right: 0;
    flex-direction: row-reverse;
  }

  .menuPanelRight .closeBtn {
    margin-left: 0;
    margin-right: 8px;
  }

  .menuPanelRight .appMenu {
    box-shadow: -4px 0 16px var(--shadow-close);
  }

  .appMenu {
    position: relative;
    top: 0;
    left: 0;
    width: var(--_menu-width-custom);
    max-width: 80vw;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: stretch;
    height: 100%;
    color: var(--_menu-color);
    background-color: var(--_menu-bg-color);
    overflow: hidden auto;
    box-shadow: 4px 0 16px var(--shadow-close);
    flex-shrink: 0;
  }

  .appMenuHeader {
    position: relative;
    width: 100%;
  }

  .appMenuBody {
    position: relative;
    width: 100%;
    flex-grow: 1;
    overflow: hidden auto;
  }

  .appMenuFooter {
    position: relative;
    width: 100%;
  }

  .menuTrigger {
    display: inline-block;
  }

  .menuButton {
    min-width: 48px !important;
    height: 48px;
  }

  .closeBtn {
    margin-top: 8px;
    margin-left: 8px;
    min-width: 48px !important;
    height: 48px;
    flex-shrink: 0;
  }

  .overlay {
    position: absolute;
    inset: 0;
    background-color: oklch(from var(--color-bg-block-primary-default) calc(l * 0.1) c h / 0.5);
    backdrop-filter: blur(var(--ui3n-menu-blur-custom, 0px));
    z-index: 1;
    cursor: pointer;
  }
</style>

<style lang="scss">
  .slide-fade-enter-active,
  .slide-fade-leave-active {
    transition:
      transform 0.2s ease-in-out,
      opacity 0.2s ease-in-out;

    div[class*='menuPanel'] {
      transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    }
  }

  .slide-fade-enter-from,
  .slide-fade-leave-to {
    transform: translateX(calc(var(--_menu-width-custom) * var(--ui3n-menu-side-sign, -1)));
    opacity: 0;

    div[class*='menuPanel'] {
      transform: translateX(calc(100% * var(--ui3n-menu-side-sign, -1)));
    }
  }

  .slide-fade-enter-to,
  .slide-fade-leave-from {
    transform: translateX(0);
    opacity: 1;

    div[class*='menuPanel'] {
      transform: translateX(0);
    }
  }
</style>
