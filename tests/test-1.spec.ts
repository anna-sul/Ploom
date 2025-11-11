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
  await homePage.verifyItemAddedToTheCart(process.env.PRODUCT_PAGE_PLOOM_X_ADVANCED_NAME,process.env.PRODUCT_PAGE_PLOOM_X_ADVANCED_PRICE);
  await homePage.verifyMiniCartCount(1);

  await homePage.clickButtonInMiniCart("Checkout");
  await cartNCheckoutPage.verifyCartNCheckoutPage();
  await cartNCheckoutPage.verifyCart(process.env.PRODUCT_PAGE_PLOOM_X_ADVANCED_PRICE,1);
});