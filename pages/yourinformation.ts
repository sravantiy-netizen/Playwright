import {Page,Locator} from '@playwright/test'

export class YourInformationPage {
    readonly page: Page 
    readonly firstname: Locator
    readonly lastname: Locator
    readonly postalcode: Locator

constructor (page:Page){
        this.page = page
        this.firstname = page.locator('#first-name')
        this.lastname = page.locator('#last-name')
        this.postalcode = page.locator('#postal-code')
}

async navigate(){
        await this.page.goto('https://www.saucedemo.com/checkout-step-one.html')

}
//validinfo is a function. A function always accept only string. When a number is given, we select 'postalcode.toString()' in fill function.
async validinfo(firstname: string, lastname: string, postalcode: number){
        await this.firstname.fill(firstname)
        await this.lastname.fill(lastname)
        await this.postalcode.fill(postalcode.toString())
    }

/*async validinfo(firstname: string, lastname: string, postalcode: string){
        await this.firstname.fill(firstname)
        await this.lastname.fill(lastname)
        await this.postalcode.fill(postalcode)
    }
    */

}