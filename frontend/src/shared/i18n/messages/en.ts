export const en = {
  common: {
    siteName: 'Chess Pizza',
    pageTitle: '{page} — Chess Pizza',
    loading: 'Loading',
    close: 'Close',
    logoLabel: 'Chess Pizza — home',
    photo: 'photo',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    search: 'Search',
    clearSearch: 'Clear search',
    decreaseQuantity: 'Decrease quantity',
    increaseQuantity: 'Increase quantity',
    quantity: 'Quantity',
    skipToContent: 'Skip to content',
    retry: 'Try again',
    loadFailed: 'Could not load the data. Check your connection and try again.',
  },
  header: {
    nav: 'Main',
    menu: 'Menu',
    cart: 'Cart',
    openMenu: 'Open menu',
  },
  footer: {
    hours: 'daily {opens} — {closes}',
    info: 'Information',
    terms: 'terms of service',
    copyright: '© {year} Chess Pizza',
  },
  localeSwitcher: {
    label: 'Language',
    uk: 'УКР',
    en: 'EN',
  },
  menu: {
    title: 'Menu',
  },
  checkout: {
    title: 'Checkout',
  },
  terms: {
    title: 'Terms of service',
    backHome: '← back to home',
    updated: 'Updated on October 1, 2026',
    general: {
      title: '1. General provisions',
      text: 'These terms govern food orders on the Chess Pizza website. By placing an order, you agree to them.',
    },
    order: {
      title: '2. Orders and payment',
      text: 'The price in the cart is final: size, crust and toppings are recalculated right away. You pay on delivery or pickup, by card or in cash; online payment is coming soon.',
    },
    delivery: {
      title: '3. Delivery',
      text: 'We deliver daily from {opens} to {closes}. Delivery is free from {freeFrom}, otherwise {fee}. Pickup comes with a {pickupDiscount}\u00a0% discount. Average delivery time is {eta}\u00a0min.',
    },
    returns: {
      title: '4. Returns and complaints',
      text: 'If something is wrong with your order, write or call us within 24 hours — we will replace the dish or refund the money.',
    },
    privacy: {
      title: '5. Personal data',
      text: 'We use your name, phone number and address only to deliver your order.',
    },
  },
  notFound: {
    title: 'Page not found',
    heading: '404 — no such page',
    description:
      'Maybe it was moved, like a piece on the board. Go back to the menu or the home page.',
    toMenu: 'To menu',
    backHome: 'Home',
  },
};

export type Messages = typeof en;
