import { type Locator, type Page } from "@playwright/test";
import {expect} from "@fixtures/base.fixture"

export class ProductPage{
readonly page : Page;
readonly carouselGalleryImage0 : Locator;
readonly productDetailsHeading : Locator;
readonly finalPrice : Locator;
readonly pdpAddToProduct : Locator;

constructor (page : Page){
    this.page = page;
    this.carouselGalleryImage0 = page.getByTestId('aem-carousel__gallery-image-0');
    this.productDetailsHeading = page.getByTestId('product-details').locator('h1');
    this.finalPrice = page.getByTestId('finalPrice');
    this.pdpAddToProduct = page.getByTestId('pdpAddToProduct');
}

async verifyProductDetailsPloomXAdvancedBlack(){
    const productName = 'Ploom X Advanced Black';
    const productPrice = '£29.00';

    await expect(this.productDetailsHeading).toContainText(productName);
    await expect(this.carouselGalleryImage0).toBeVisible();
    await expect(this.finalPrice).toContainText(productPrice);
    await expect(this.pdpAddToProduct).toBeVisible();
}

async addPloomXAdvancedBlackToTheBasket(){
    this.verifyProductDetailsPloomXAdvancedBlack();
    await this.pdpAddToProduct.click();
    await this.page.waitForLoadState('domcontentloaded');
}

async verifyProductPage(){
    await expect(this.page).toHaveURL('https://www.ploom.co.uk/en/shop/products/devices/ploom-x-advanced');
    await this.page.waitForLoadState('domcontentloaded');
}
}