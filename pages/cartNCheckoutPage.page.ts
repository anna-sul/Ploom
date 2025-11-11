import { type Locator, type Page } from "@playwright/test";
import {expect} from "@fixtures/base.fixture"

export class CartNCheckoutPage{
    
readonly page : Page;
readonly pageLayoutTitle :Locator;
readonly regularCartPage : Locator;
readonly mainSectionParagraph : Locator;
readonly mainSectionLink : Locator;

readonly regularCartList :Locator;
readonly bundleItemName:Locator;
readonly cartTotal :Locator;
readonly productBundlesSingleStick:Locator;
readonly cartPageHeaderTitle :  Locator;


constructor (page : Page){
    this.page = page;
    this.pageLayoutTitle = page.getByTestId('page-layout-title');
    this.mainSectionParagraph = page.getByTestId('main-section').locator('p');
    this.mainSectionLink = page.getByTestId('main-section').locator('a').first();
    this.regularCartList = page.getByTestId('regular-cart-list');
    this.cartTotal = page.getByTestId('cartTotal');
    this.regularCartPage = page.getByTestId('regular-cart-page');
    this.cartPageHeaderTitle = page.getByTestId('cart-page-header-title');
}

async verifyCartNCheckoutPage(){
    await expect(this.page).toHaveURL(process.env.CART_N_CHECKOUT_URL);
    await this.page.waitForLoadState('domcontentloaded');
}

async verifyCart( productPrice :string,expectedCount : number){

    if (process.env.url === 'https://www.ploom.pl/pl'){
        await this.regularCartPage.waitFor();
        await expect (this.cartPageHeaderTitle).toHaveText(process.env.CART_N_CHECKOUT_PAGE_TITLE);
    }
    else {
        await this.pageLayoutTitle.waitFor();
        await expect (this.pageLayoutTitle).toHaveText(process.env.CART_N_CHECKOUT_PAGE_TITLE);
    }
    await this.page.waitForLoadState('domcontentloaded');
    await this.regularCartList.waitFor();
    await expect (this.mainSectionParagraph).toHaveText(process.env.CART_N_CHECKOUT_PARAGRAPH_TEXT);
    await expect (this.regularCartList).toHaveCount(expectedCount);
    await expect (this.cartTotal).toHaveText(productPrice);
}
}