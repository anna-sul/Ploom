import { type Locator, type Page } from "@playwright/test";
import {expect} from "@fixtures/base.fixture"

export class HomePage{
readonly page : Page;
//cookies
readonly oneTrustPolicyTitle :Locator;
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
readonly headerLoginButton: Locator;
readonly cartIcon : Locator;
readonly headerStoreLocatorButton : Locator;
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
    this.editSettingsButton = page.getByRole('button', { name: 'EDIT SETTINGS' });
    this.rejectAllButton = page.getByRole('button', { name: 'Reject All' });
    this.gotItButton = page.getByRole('button', { name: 'GOT IT' });
    this.oneTrustGroupContainer = page.getByRole('button', { name: 'GOT IT' });
    //age verification
    this.softAgeVerificationDialog = page.getByTestId('soft-age-verification-dialog').getByRole('img', { name: 'logo' });
    this.confirmButton = page.getByTestId('confirm-button');
    this.leaveButton = page.getByTestId('leave-button');
    //header
    this.shop = page.getByTestId('header').getByRole('link', { name: 'Shop' });
    this.aboutPloom = page.getByTestId('header').getByRole('link', { name: 'About Ploom' });
    this.ploomClub = page.getByTestId('header').getByRole('link', { name: 'Ploom Club' });
    this.subscription = page.getByTestId('header').getByRole('link', { name: 'Subscription' });
    this.blog = page.getByTestId('header').getByRole('link', { name: 'Blog' });
    this.flavourFinder = page.getByTestId('header').getByRole('link', { name: 'Flavour Finder' });
    this.headerLoginButton = page.getByTestId('header').getByTestId('headerLoginButton');
    this.cartIcon =page.getByTestId('header').getByTestId('cartIcon');
    this.headerStoreLocatorButton = page.getByTestId('headerStoreLocatorButton');
    //mini cart
    this.miniCartContent = page.getByTestId('mini-cart-header');
    this.emptyCartContainer = page.getByTestId('emptyCartContainer');
    this.miniCartCloseIcon = page.getByTestId('miniCartCloseIcon');
    this.miniCartCheckoutButton =  page.getByTestId('miniCartCheckoutButton');
    this.miniCartSubtotal = page.getByTestId('miniCartSubtotal');
    this.miniCartListItem = page.getByTestId('mini-cart-list').getByTestId('item');
    this.miniCartItems = page.getByText('1 Item');
}

async goto(){
  const expectTitle = 'Ploom UK: Buy Heated Tobacco Products, Devices and Kits';
  await this.page.goto('https://www.ploom.co.uk/en');
  await expect(this.page).toHaveTitle(expectTitle);
  await this.page.waitForLoadState('domcontentloaded');
}

async acceptCookiesIfDisplayed(){
  if (this.oneTrustGroupContainer.isVisible){
    const cookieTitle = 'But first, cookies';
    await expect(this.oneTrustPolicyTitle).toContainText(cookieTitle);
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
  await expect(this.subscription).toBeVisible();
  await expect(this.blog).toBeVisible();
  await expect(this.flavourFinder).toBeVisible();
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
    const emptyCart = 'There are no products in your cart at the moment.';
    await this.page.waitForLoadState('domcontentloaded');
    await this.miniCartContent.waitFor();

    await expect(this.miniCartContent).toBeVisible();
    await expect(this.emptyCartContainer).toContainText(emptyCart);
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