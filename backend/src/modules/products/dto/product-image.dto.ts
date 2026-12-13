export class ProductImageDto {
  /**
   * Для картки в меню: 4:3, 540×405.
   * @example "/files/products/margherita/card.webp"
   */
  card: string;

  /**
   * Для картки товару (модалки): 4:5, 760×950.
   * @example "/files/products/margherita/detail.webp"
   */
  detail: string;

  /**
   * Мініатюра для кошика: 1:1, 124×124.
   * @example "/files/products/margherita/thumb.webp"
   */
  thumb: string;
}
