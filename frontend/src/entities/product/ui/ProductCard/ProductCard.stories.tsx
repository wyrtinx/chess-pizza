import preview from '#.storybook/preview';
import { fn } from 'storybook/test';

import type { Product } from '../../api/products-query';
import { ProductCard } from './ProductCard';

const BASE: Product = {
  id: 'margherita',
  name: { uk: 'Маргарита', en: 'Margherita' },
  description: {
    uk: 'Сан-Марцано, фіор-ді-латте, базилік',
    en: 'San Marzano, fior di latte, basil',
  },
  category: 'PIZZA',
  basePrice: 24900,
  weightGrams: 520,
  volumeMl: null,
  isVegetarian: true,
  spicyLevel: 0,
  image: null,
  popularity: 0,
  isNew: false,
  isHit: true,
  createdAt: '2026-01-01T00:00:00.000Z',
};

const PRODUCTS = {
  hit: BASE,
  new: {
    ...BASE,
    id: 'tartufo',
    name: { uk: 'Тартуфо', en: 'Tartufo' },
    description: {
      uk: 'Трюфельний крем, печериці, пармезан',
      en: 'Truffle cream, mushrooms, parmesan',
    },
    basePrice: 37900,
    weightGrams: 550,
    isHit: false,
    isNew: true,
  },
  spicy: {
    ...BASE,
    id: 'diavola',
    name: { uk: 'Діавола', en: 'Diavola' },
    description: { uk: 'Салямі, халапеньо, орегано', en: 'Salami, jalapeño, oregano' },
    basePrice: 31900,
    weightGrams: 570,
    isVegetarian: false,
    spicyLevel: 4,
    isHit: false,
  },
  drink: {
    ...BASE,
    id: 'tarragon',
    name: { uk: 'Лимонад тархун', en: 'Tarragon lemonade' },
    description: { uk: 'Домашній, 0,4 л', en: 'Homemade, 0.4 l' },
    category: 'DRINK',
    basePrice: 7900,
    weightGrams: null,
    volumeMl: 400,
    isHit: false,
  },
} satisfies Record<string, Product>;

const meta = preview.meta({
  title: 'Organisms/ProductCard',
  component: ProductCard,
  parameters: { layout: 'padded' },
  args: { product: BASE, onOpen: fn() },
  argTypes: {
    product: { control: 'select', options: Object.keys(PRODUCTS), mapping: PRODUCTS },
    loading: { control: 'boolean' },
  },
  render: (args) => (
    <div className="grid grid-cols-products">
      <ProductCard {...args} />
    </div>
  ),
});

export const Default = meta.story({});

export const Variants = meta.story({
  render: () => (
    <ul className="grid grid-cols-products gap-grid">
      {Object.values(PRODUCTS).map((product) => (
        <li
          key={product.id}
          className="flex"
        >
          <ProductCard
            product={product}
            onOpen={fn()}
            className="flex-1"
          />
        </li>
      ))}
      <li className="flex">
        <ProductCard
          loading
          className="flex-1"
        />
      </li>
    </ul>
  ),
});
