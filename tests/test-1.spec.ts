import { test, expect } from '@fixtures/base.fixture';

test('Example test Ploom', async ({ homePage,cartNCheckoutPage,productPage,shopPage}) => {

  await homePage.goto();

  await homePage.acceptCookiesIfDisplayed();
  await homePage.confirmAgeIfDisplayed();
  await homePage.verifyHomePageHeader();
  await homePage.clickHomePageHeaderOption('Cart');
  await homePage.verifyCartIsEmpty();

  await homePage.clickHomePageHeaderOption('Shop');
  await shopPage.verifyShopPage();
  await shopPage.closeMenuIfVisible();
  await shopPage.choooseProduct();

  await productPage.verifyProductPage();
  await productPage.addPloomXAdvancedBlackToTheBasket();

  await homePage.openMiniCart()
  await homePage.verifyItemAddedToTheCart("Ploom X Advanced Black","£29.00");
  await homePage.verifyMiniCartCount(1);

  await homePage.clickButtonInMiniCart("Checkout");
  await cartNCheckoutPage.verifyCartNCheckoutPage();
  await cartNCheckoutPage.verifyCart("Ploom X Advanced Black","£29.00",1);

});