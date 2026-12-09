import type { VNode } from 'vue';

/**
 * Menu component properties
 */
export interface Ui3nMobileMenuProps {
  /**
   * Whether the menu is open
   */
  modelValue: boolean;
  /**
   * Width of the menu panel
   * @default '240px'
   */
  width?: string;
  /**
   * Whether to apply a frosted-glass blur to the backdrop overlay
   * @default false
   */
  withBlur?: boolean;
  /**
   * The side of the screen from which the menu panel slides in
   * @default 'left'
   */
  side?: 'left' | 'right';
}

/**
 * Menu component emits
 */
export interface Ui3nMobileMenuEmits {
  /**
   * Emitted when model value updates
   */
  (event: 'update:modelValue', value: boolean): void;
}

/**
 * Menu component slots
 */
export interface Ui3nMobileMenuSlots {
  /**
   * Trigger slot - custom element that toggles the menu.
   * Falls back to the default "round-menu" icon button.
   */
  trigger?: () => VNode;
  /**
   * Menu Header slot - section to add custom data on top of the menu
   */
  header: () => VNode;
  /**
   * Menu body slot - The section is where your menu items are placed
   */
  menuBody: () => VNode;
  /**
   * Menu footer slot - section to add custm data on the bottom of menu
   */
  footer: () => VNode;
}
