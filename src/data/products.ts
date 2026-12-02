export interface Product {
    name: string;
    price: string;
}

export const Products = {
    backpack: { name: 'Sauce Labs Backpack', price: '$29.99' },
    bikeLight: { name: 'Sauce Labs Bike Light', price: '$9.99' },
    boltTShirt: { name: 'Sauce Labs Bolt T-Shirt', price: '$15.99' },
} as const satisfies Record<string, Product>;
