import { type Locator, type Page } from "@playwright/test";
import {expect} from "@fixtures/base.fixture"

export class HomePage{
readonly page : Page;
//cookies
readonly oneTrustPolicyTitle :Locator;
readonly onetrustPolicyText : Locator;
readonly editSettingsButton : Locator;
readonly rejectAllButton : Locator;
readonly gotItButton : Locator;
readonly oneTrustGroupContainer : Locator;
//age verification
readonly softAgeVerificationDialog : Locator;
readonly confirmButton : Locator;
readonly leaveButton : Locator;
//header
readonly shop : Locator;
readonly aboutPloom : Locator;
readonly ploomClub : Locator;
readonly subscription : Locator;
readonly blog : Locator;
readonly flavourFinder : Locator;
readonly specialOffers :Locator;
readonly support : Locator;
readonly headerLoginButton: Locator;
readonly cartIcon : Locator;
readonly headerStoreLocatorButton : Locator;
readonly search :Locator;
//mini cart
readonly miniCartContent :Locator;
readonly emptyCartContainer :Locator;
readonly miniCartCloseIcon :Locator;
readonly miniCartCheckoutButton : Locator;
readonly miniCartSubtotal : Locator;
readonly miniCartListItem : Locator;
readonly miniCartItems : Locator;

constructor (page : Page){
    this.page = page;
    //cookies
    this.oneTrustPolicyTitle = page.locator('#onetrust-policy-title');
    this.onetrustPolicyText = page.locator("[id='onetrust-policy-text']");
    this.editSettingsButton = page.getByRole('button', { name: process.env.COOKIE_BUTTON_EDIT_SETTINGS });
    this.rejectAllButton = page.getByRole('button', { name: process.env.COOKIE_BUTTON_REJECT_ALL});
    this.gotItButton = page.getByRole('button', { name: process.env.COOKIE_BUTTON_GOT_IT });
    this.oneTrustGroupContainer = page.getByRole('button', { name: process.env.AGE_VERIFICATION_CONFIRM});
    //age verification
    this.softAgeVerificationDialog = page.getByTestId('soft-age-verification-dialog').getByRole('img', { name: 'logo' });
    this.confirmButton = page.getByTestId('confirm-button');
    this.leaveButton = page.getByTestId('leave-button');
    //header
    this.shop = page.getByTestId('header').getByRole('link', { name:process.env.HEADER_SHOP  });
    this.aboutPloom = page.getByTestId('header').getByRole('link', { name:process.env.HEADER_ABOUT_PLOOM  });
    this.ploomClub = page.getByTestId('header').getByRole('link', { name: process.env.HEADER_PLOOM_CLUB });
    this.subscription = page.getByTestId('header').getByRole('link', { name: process.env.HEADER_SUBSCRIPTION });
    this.blog = page.getByTestId('header').getByRole('link', { name:process.env.HEADER_BLOG  });
    this.flavourFinder = page.getByTestId('header').getByRole('link', { name:process.env.HEADER_FLAVOUR_FINDER  });
    this.specialOffers = page.getByTestId('header').getByRole('link', { name:process.env.HEADER_SPECIAL_OFFERS });
    this.support = page.getByTestId('header').getByRole('link', { name:process.env.HEADER_SUPPORT });
    this.headerLoginButton = page.getByTestId('header').getByTestId('headerLoginButton');
    this.cartIcon =page.getByTestId('header').getByTestId('cartIcon');
    this.headerStoreLocatorButton = page.getByTestId('headerStoreLocatorButton');
    this.search = page.getByTestId('search');
    //mini cart
    this.miniCartContent = page.getByTestId('mini-cart-header');
    this.emptyCartContainer = page.getByTestId('emptyCartContainer');
    this.miniCartCloseIcon = page.getByTestId('miniCartCloseIcon');
    this.miniCartCheckoutButton =  page.getByTestId('miniCartCheckoutButton');
    this.miniCartSubtotal = page.getByTestId('miniCartSubtotal');
    this.miniCartListItem = page.getByTestId('mini-cart-list').getByTestId('item');
    this.miniCartItems = page.getByText(process.env.MINI_CART_ITEMS_1_ITEM);
}

async goto(){
  await this.page.goto(process.env.URL);
  await expect(this.page).toHaveTitle(process.env.HOME_PAGE_TITLE);
  await this.page.waitForLoadState('domcontentloaded');
}

async acceptCookiesIfDisplayed(){
  if (this.oneTrustGroupContainer.isVisible){
    if(process.env.URL ==='https://www.ploom.pl/pl'){ 
      await expect(this.onetrustPolicyText).toContainText(process.env.COOKIE_TEXT);
    }
    else {
      await expect(this.oneTrustPolicyTitle).toContainText(process.env.COOKIE_TITLE);
    }
    
    await expect(this.editSettingsButton).toBeVisible();
    await expect(this.rejectAllButton).toBeVisible();
    await expect(this.gotItButton).toBeVisible();
    this.acceptCookies();
  }
  else {
    console.log('Cookie container is not visible');
  }
}

async acceptCookies(){
await this.gotItButton.click();
}

async confirmAgeIfDisplayed(){
  if (this.softAgeVerificationDialog.isVisible){
    await expect(this.confirmButton).toBeVisible();
    await expect(this.leaveButton).toBeVisible();
    this.confirmAge();
  }
  else {
    console.log ('Age verification is not visible');
  }
}

async confirmAge(){
  await this.confirmButton.click();
}

async verifyHomePageHeader(){
  await expect(this.shop).toBeVisible();
  await expect(this.aboutPloom).toBeVisible();
  await expect(this.ploomClub).toBeVisible();

switch (process.env.URL){
  case 'https://www.ploom.co.uk/en':
    await expect(this.subscription).toBeVisible();
    await expect(this.blog).toBeVisible();
    await expect(this.flavourFinder).toBeVisible();
    break;
  case 'https://www.ploom.pl/pl':
    await expect(this.specialOffers).toBeVisible();
    await expect(this.support).toBeVisible();
    await expect(this.search).toBeVisible();
}
  //right side icons
  await expect(this.headerLoginButton).toBeVisible();
  await expect(this.cartIcon).toBeVisible();
  await expect(this.headerStoreLocatorButton).toBeVisible();
}


async clickHomePageHeaderOption(option){
    switch (option){
    case 'Shop':
        await this.shop.click();
        break;
    case 'Cart':
        await this.cartIcon.click();
        break;
    default:
        console.log('Invalid option');
        }
}

async verifyCartIsEmpty(){
    await this.page.waitForLoadState('domcontentloaded');
    await this.miniCartContent.waitFor();

    await expect(this.miniCartContent).toBeVisible();
    await expect(this.emptyCartContainer).toContainText(process.env.EMPTY_CART_TEXT);
    this.clickButtonInMiniCart("Close");
}

async openMiniCart(){
   if (this.miniCartContent.isVisible){
         console.log('Mini cart is open');
    }
    else {
       this.clickHomePageHeaderOption('Cart');
    }
}

async verifyItemAddedToTheCart(productName : string, productPrice :string){
  await this.page.waitForLoadState('domcontentloaded');
  await this.miniCartContent.waitFor();
  await expect(this.miniCartSubtotal).toHaveText(productPrice);
  await expect(this.miniCartListItem.first()).toContainText(productName);
}

async verifyMiniCartCount (expectedCount : number){
  await expect(this.miniCartListItem).toHaveCount(expectedCount);
  if (expectedCount=1){
      await expect(this.miniCartItems).toBeVisible();
    }
}

async clickButtonInMiniCart (buttonName : string){
  switch (buttonName){
    case "Close":
      await this.miniCartCloseIcon.click();
      break;
    case "Checkout":
      await this.miniCartCheckoutButton.click();
      break;
    default:
      console.log('Invalid option');
  }
}

}