import { environment } from '../../src/config/environment';
import { Products } from '../../src/data/products';
import { expect, test } from '../../src/fixtures';

test.describe('Selección de productos', () => {

    test.beforeEach(async ({ loginPage, inventoryPage, reporter }) => {
        await loginPage.open();
        await loginPage.loginAs(environment.credentials.username, environment.credentials.password);

        await reporter.run('Verificar que se muestra el catálogo "Products"', () =>
            expect(inventoryPage.title).toHaveText('Products'),
        );
    });

    test('Un usuario estándar inicia sesión y selecciona un producto', async ({ inventoryPage, productDetailPage, cartPage, reporter }) => {
        const product = Products.backpack;

        await inventoryPage.openProduct(product.name);

        await reporter.run(`Verificar el detalle del producto "${ product.name }" (${ product.price })`, async () => {
            await expect(productDetailPage.name).toHaveText(product.name);
            await expect(productDetailPage.price).toHaveText(product.price);
        });

        await productDetailPage.addToCart();

        await reporter.run('Verificar que el carrito muestra 1 producto', async () => {
            await expect(productDetailPage.removeButton).toBeVisible();
            await expect(inventoryPage.cartBadge).toHaveText('1');
        });

        await inventoryPage.goToCart();

        await reporter.run(`Verificar que "${ product.name }" está en el carrito`, async () => {
            await expect(cartPage.itemNames).toHaveText([ product.name ]);
            await expect(cartPage.itemPrices).toHaveText([ product.price ]);
        });
    });
});
