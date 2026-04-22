import {Page,Locator} from '@playwright/test'

export class CheckOutPage {
    readonly page: Page
    readonly finishbutton: Locator

 constructor (page:Page){
        this.page = page
        this.finishbutton = page.locator('#finish')
 }
 
 async navigate(){
        await this.page.goto('https://www.saucedemo.com/checkout-step-two.html')
 }

}