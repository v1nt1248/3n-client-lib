export interface Ui3nMobileMenuItemBase {
  /**
   * Unique identifier of the menu item
   */
  id: string | number;
  /**
   * Display name of the menu item
   */
  name: string;
  /**
   * Optional icon name rendered before the item name
   */
  icon?: string;
}

/**
 * Menu Item component properties
 */
export interface Ui3nMobileMenuItemProps<T extends Ui3nMobileMenuItemBase> {
  /**
   * Menu item data to render
   */
  item: T;
  /**
   * Whether the item is highlighted as the selected one
   * @default false
   */
  isActive?: boolean;
}

/**
 * Menu Item component emits
 */
export interface Ui3nMobileMenuItemEmits<T extends Ui3nMobileMenuItemBase> {
  /**
   * Emitted when an item is selected on the menu
   */
  (event: 'selectItem', item: T): void;
}
