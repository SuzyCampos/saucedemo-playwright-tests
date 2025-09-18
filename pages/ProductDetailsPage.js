// pages/ProductDetailsPage.js
const { expect } = require('@playwright/test');

class ProductDetailsPage {
  constructor(page) {
    this.page = page;
    this.productTitle = page.locator('.inventory_details_name');
    this.productPrice = page.locator('.inventory_details_price');
    this.productDescription = page.locator('.inventory_details_desc');
    this.addToCartButton = page.locator('[data-test^="add-to-cart"]');
    this.backToProductsButton = page.locator('[data-test="back-to-products"]');
  }

  async validateProductDetails(title, price, description) {
    await expect(this.productTitle).toHaveText(title);
    await expect(this.productPrice).toHaveText(price);
    await expect(this.productDescription).toHaveText(description);
  }

  async addProductToCart() {
    await this.addToCartButton.click();
  }
}

module.exports = { ProductDetailsPage };