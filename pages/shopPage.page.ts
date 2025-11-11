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
    this.deviceButton =  page.getByRole('img', { name:process.env.SHOP_DEVICE,exact: true });
    this.ploomXAdvanced = page.locator("[data-sku='"+process.env.SHOP_DATA_SKU_PLOOM_X+"']");
    this.shopTeasers = page.getByTestId('ShopTeasers').first();
    this.closeShopMenu =page.getByRole('listitem').filter({ hasText: process.env.SHOP_CLOSE_MENU_TEXT }).getByTestId('CloseShopMenu');
}

async choooseProduct (){
    await this.deviceButton.click();
    await expect (this.ploomXAdvanced).toBeVisible();
    await this.ploomXAdvanced.click();
}

async verifyShopPage(){
    await expect(this.page).toHaveURL(process.env.SHOP_PAGE_URL);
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