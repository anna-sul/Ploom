import { type Locator, type Page } from "@playwright/test";
import {expect} from "@fixtures/base.fixture"

export class ShopPage{
readonly page : Page;
readonly deviceButton : Locator;
readonly ploomXAdvanced : Locator;
readonly shopTeasers : Locator;
readonly closeShopMenu : Locator;
    
constructor (page : Page){
    this.page = page;
    this.deviceButton =  page.getByRole('img', { name: 'Device' });
    this.ploomXAdvanced = page.locator("[data-sku='ploom-x-advanced']");
    this.shopTeasers = page.getByTestId('ShopTeasers');
    this.closeShopMenu = page.getByRole('listitem').getByTestId('CloseShopMenu').first();
}

async choooseProduct (){
    await this.deviceButton.click();
    await expect (this.ploomXAdvanced).toBeVisible();
    await this.ploomXAdvanced.click();
}

async verifyShopPage(){
    await expect(this.page).toHaveURL('https://www.ploom.co.uk/en/shop');
    await this.page.waitForLoadState('domcontentloaded');
}

async closeMenuIfVisible(){
    if (this.shopTeasers.isVisible){
         await this.closeShopMenu.click();
    }
    else {
        await expect (this.deviceButton).toBeVisible();
    }
}
}