import {test as baseTest} from "@playwright/test";
import {HomePage} from "@pages/homePage.page";
import {ShopPage} from "@pages/shopPage.page";
import {ProductPage} from "@pages/productPage.page";
import {CartNCheckoutPage} from "@pages/cartNCheckoutPage.page";

type MyPages = {
    homePage : HomePage;
    shopPage : ShopPage;
    productPage : ProductPage;
    cartNCheckoutPage : CartNCheckoutPage;
};

export const test = baseTest.extend <MyPages>(
    {
        homePage : async ({page},use)=>{
            await use (new HomePage(page));
        },
        shopPage : async ({page},use)=>{
            await use (new  ShopPage(page));
        },
        productPage : async ({page},use)=>{
            await use (new ProductPage(page));
        },
        cartNCheckoutPage : async ({page},use)=>{
            await use (new CartNCheckoutPage(page));
        },
    }
);

export {expect} from "@playwright/test";