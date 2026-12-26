import type { VNode } from 'vue';
import type { Ui3nScrollbarVerticalProps } from '../ui3n-scrollbar-vertical/types';

/**
 * Bottom panel component properties
 */
export interface Ui3nBottomPanelProps {
  /**
   * Whether the panel is open
   */
  modelValue: boolean;
  /**
   * Whether to close the panel on overlay click
   * @default false
   */
  closeOnOverlayClick?: boolean;
  /**
   * Whether to close the panel on body click
   * @default true
   */
  closeOnBodyClick?: boolean;
  /**
   * Max height of the panel body
   */
  maxHeight?: string;
  /**
   * Options for the panel body vertical scrollbar
   */
  scrollbarProps?: Ui3nScrollbarVerticalProps;
}

/**
 * Bottom panel component emits
 */
export interface Ui3nBottomPanelEmits {
  /**
   * Called when the panel open state changes
   */
  (event: 'update:modelValue', value: boolean): void;
}

/**
 * Bottom panel component slots
 */
export interface Ui3nBottomPanelSlots {
  /**
   * Panel content
   */
  default: () => VNode;
  /**
   * Custom content for the panel close button (handle)
   */
  closeIcon?: () => VNode;
}
