import type { VNode } from 'vue';

export type Ui3nScrollbarAxes = 'vertical' | 'horizontal' | 'both';

export type Ui3nScrollbarVerticalOptions = {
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
   * Offset of the vertical track from the top of the scrollport (px).
   * Useful when content has a sticky header that should not be covered by the track.
   */
  trackOffsetTop?: number | string;
};

export type Ui3nScrollbarHorizontalOptions = {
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
};

export interface Ui3nScrollbarProps {
  /**
   * Which overflow axes to enable
   * @default 'both'
   */
  axes?: Ui3nScrollbarAxes;
  /**
   * Vertical scrollbar options
   * @default { thumbMinHeight: 32, thumbHeight: 'auto' }
   */
  vertical?: Ui3nScrollbarVerticalOptions;
  /**
   * Horizontal scrollbar options
   * @default { thumbMinWidth: 32, thumbWidth: 'auto' }
   */
  horizontal?: Ui3nScrollbarHorizontalOptions;
  /**
   * Whether to update metrics automatically on resize and content changes
   * @default true
   */
  autoUpdate?: boolean;
}

export interface Ui3nScrollbarScrollPayload {
  /**
   * Native scroll event
   */
  event: Event;
  /**
   * Current vertical scroll offset
   */
  scrollTop: number;
  /**
   * Current horizontal scroll offset
   */
  scrollLeft: number;
}

export interface Ui3nScrollbarEmits {
  /**
   * Emitted on any axis scroll
   */
  (ev: 'scroll', value: Ui3nScrollbarScrollPayload): void;
  /**
   * Emitted on vertical scroll
   */
  (ev: 'scroll:vertical', value: Ui3nScrollbarScrollPayload): void;
  /**
   * Emitted on horizontal scroll
   */
  (ev: 'scroll:horizontal', value: Ui3nScrollbarScrollPayload): void;
}

export interface Ui3nScrollbarSlots {
  /**
   * Scrollable content
   */
  default: () => VNode;
}

export interface Ui3nScrollbarExpose {
  scrollTo(options: ScrollToOptions): void;
  scrollToVertical(options?: { top?: number; behavior?: ScrollBehavior }): void;
  scrollToHorizontal(options?: { left?: number; behavior?: ScrollBehavior }): void;
  getContainer(): HTMLDivElement;
  updateMetrics(): void;
}
