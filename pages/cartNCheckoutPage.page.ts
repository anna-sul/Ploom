import { type Locator, type Page } from "@playwright/test";
import {expect} from "@fixtures/base.fixture"

export class CartNCheckoutPage{
    
readonly page : Page;
readonly pageLayoutTitle :Locator;
readonly mainSectionParagraph : Locator;
readonly mainSectionLink : Locator;

readonly regularCartList :Locator;
readonly bundleItemName:Locator;
readonly cartTotal :Locator;
readonly productBundlesSingleStick:Locator;

constructor (page : Page){
    this.page = page;
    this.pageLayoutTitle = page.getByTestId('page-layout-title');
    this.mainSectionParagraph = page.getByTestId('main-section').locator('p');
    this.mainSectionLink = page.getByTestId('main-section').locator('a').first();
    this.regularCartList = page.getByTestId('regular-cart-list');
    this.cartTotal = page.getByTestId('cartTotal');
}

async verifyCartNCheckoutPage(){
    await expect(this.page).toHaveURL('https://www.ploom.co.uk/en/cart-n-checkout');
    await this.page.waitForLoadState('domcontentloaded');
}

async verifyCart(productName : string, productPrice :string,expectedCount : number){
    const paragraphText = "A unique Heated Tobacco Xperience Ploom X is a unique combination of authentic taste, refined heating technology, and personalised style – all coming together to deliver ultimate heated tobacco taste satisfaction. - Unique HeatFlow technology for ultimate"
    const pageTitle = "Your Cart";

    await expect (this.pageLayoutTitle).toHaveText(pageTitle);
    await expect (this.mainSectionParagraph).toHaveText(paragraphText);
    await expect (this.mainSectionLink).toHaveText(productName);
    await expect (this.regularCartList).toHaveCount(expectedCount);
    await expect (this.cartTotal).toHaveText(productPrice);
}
}