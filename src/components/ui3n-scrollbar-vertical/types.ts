import type { VNode } from 'vue';

/**
 * ScrollbarVertical component properties
 */
export interface Ui3nScrollbarVerticalProps {
  /**
   * Minimum thumb height in pixels or CSS length
   * @default 32
   */
  thumbMinHeight?: number | string;
  /**
   * Thumb height, or `'auto'` to size it from the visible/total scroll ratio
   * @default 'auto'
   */
  thumbHeight?: number | string | 'auto';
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
   * Track width
   */
  trackWidth?: number;
  /**
   * Track border radius
   */
  trackRadius?: number | string;
  /**
   * Track color
   */
  trackColor?: string;
  /**
   * Whether to update metrics automatically on resize and content changes
   * @default true
   */
  autoUpdate?: boolean;
}

/**
 * ScrollbarVertical component emits
 */
export interface Ui3nScrollbarVerticalEmits {
  /**
   * Emitted when the container is scrolled
   */
  (ev: 'scroll', value: Event): void;
}

/**
 * ScrollbarVertical component slots
 */
export interface Ui3nScrollbarVerticalSlots {
  /**
   * Scrollable content
   */
  default: () => VNode;
}

export interface Ui3nScrollbarVerticalExpose {
  scrollTo(options: ScrollToOptions): void;
  getContainer(): HTMLDivElement;
  updateMetrics(): void;
}
