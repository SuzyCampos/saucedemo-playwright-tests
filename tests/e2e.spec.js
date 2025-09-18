// tests/e2e.spec.js

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { ProductDetailsPage } = require('../pages/ProductDetailsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test('Fluxo de compra completo no site Saucedemo', async ({ page }) => {
  // Inicializa os objetos de página
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Dados do produto para validação
  const productName = 'Sauce Labs Backpack';
  const productPrice = '$29.99';
  const productDescription = 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.';

  // 1. Login
  // Fazer login na aplicação com credenciais padrão fornecidas. 
  await test.step('Fazer login', async () => {
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  // 2. Navegação e Pesquisa
  // Navegar até a seção de produtos e realizar uma pesquisa. 
  await test.step('Navegar para a página de produtos e adicionar um item', async () => {
    await productsPage.validatePageTitle();
    await productsPage.addProductToCart(productName);
  });
  
  // 3. Validação do Produto
  // Selecionar um produto, verificar o título, preço e descrição diretamente na página de produtos antes de adicioná-lo.

 
  // 4. Adicionar ao Carrinho e Checkout
  // Adicionar o produto ao carrinho, acessar o carrinho e seguir até a tela de checkout. 
  await test.step('Ir para o carrinho e fazer checkout', async () => {
    await productsPage.goToCart();
    await cartPage.validateProductInCart(productName);
    await cartPage.goToCheckout();
  });

  // 5. Finalização de Pedido
  // Preencher os dados de checkout e finalizar o pedido. 
  await test.step('Preencher dados e finalizar o pedido', async () => {
    await checkoutPage.fillInformation('Joao', 'Silva', '12345');
    await checkoutPage.finishOrder();
  });

  // Validação final de que o pedido foi concluído com sucesso
  await test.step('Validar a finalização do pedido', async () => {
    await checkoutPage.validateOrderCompletion();
  });
});