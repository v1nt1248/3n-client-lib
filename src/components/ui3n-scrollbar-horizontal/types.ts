import type { VNode } from 'vue';

export interface Ui3nScrollbarHorizontalProps {
  /**
   * Minimum thumb width in pixels or CSS length
   * @default 32
   */
  thumbMinWidth?: number | string;
  /**
   * Thumb width, or `'auto'` to size it from the visible/total scroll ratio
   * @default 'auto'
   */
  thumbWidth?: number | string | 'auto';
  /**
   * Thumb border radius
   */
  thumbRadius?: number | string;
  /**
   * Thumb color
   */
  thumbColor?: string;
  /**
   * Thumb color on hover
   */
  thumbHoverColor?: string;
  /**
   * Thumb color while dragging
   */
  thumbActiveColor?: string;
  /**
   * Track height
   */
  trackHeight?: number | string;
  /**
   * Track border radius
   */
  trackRadius?: number | string;
  /**
   * Track color
   */
  trackColor?: string;
}

export interface Ui3nScrollbarHorizontalEmits {
  /**
   * Emitted when the container is scrolled
   */
  (ev: 'scroll', value: Event): void;
}

export interface Ui3nScrollbarHorizontalSlots {
  /**
   * Scrollable content
   */
  default: () => VNode;
}

export interface Ui3nScrollbarHorizontalExpose {
  scrollTo(options: ScrollToOptions): void;
  getContainer(): HTMLDivElement;
}
