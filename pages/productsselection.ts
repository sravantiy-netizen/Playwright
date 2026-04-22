import {Page,Locator} from '@playwright/test'

export class ProductsSelectionPage {
    readonly page: Page 
    readonly product: Locator
    readonly product1: Locator
    readonly cart: Locator
     

    constructor (page:Page){
        this.page = page
        this.product = page.locator('#add-to-cart-sauce-labs-backpack')
        this.cart = page.locator('#shopping_cart_container')
        this.product1 = page.locator('#add-to-cart-sauce-labs-bike-light')
       
    }

    async selectProduct(){
        await this.product.click()
        await this.product1.click()
        await this.cart.click()
    }
    
} 