// pages/ProductsPage.js
const { expect } = require('@playwright/test');

class ProductsPage {
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.productItem = page.locator('.inventory_item_name');
    this.sortDropdown = page.locator('[data-test="product_sort_container"]');
    this.addToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
  }

  async validatePageTitle() {
    await this.page.waitForSelector('.title');
    await expect(this.pageTitle).toHaveText('Products');
  }

  async addProductToCart(productName) {
    const productLocator = this.page.locator(`.inventory_item:has-text("${productName}")`);
    await productLocator.locator('[data-test^="add-to-cart"]').click();
  }

  async goToCart() {
    await this.shoppingCartLink.click();
  }
}

module.exports = { ProductsPage };