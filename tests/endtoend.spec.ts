//PageObject

import {test, expect} from '@playwright/test'
import {LoginPage} from '../pages/loginpage'
import { ProductsSelectionPage } from '../pages/productsselection'
import {YourInformationPage} from '../pages/yourinformation'
import * as dotenv from 'dotenv'
dotenv.config({ path: '../.env' })
//import dotenv from 'dotenv'

//dotenv.config()

test.only('loginpage', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.navigate()
   // await loginPage.validlogin('standard_user','secret_sauce')
   console.log(process.env)
   const username = process.env.USERNAME
    const password = process.env.PASSWORD

    if (!username || !password) {
        throw new Error('USERNAME or PASSWORD is not defined in .env file')
    }

    console.log(username)
    console.log(password)

    await loginPage.validlogin(username, password)
    await page.waitForTimeout(2000)
    const productObject = new ProductsSelectionPage(page) 
    await productObject.selectProduct()
    await page.waitForTimeout(3000)
    await page.locator('#checkout').click()
    await page.waitForTimeout(2000)
    const yourInfoObject = new YourInformationPage(page) 
     await page.waitForTimeout(3000)
    await yourInfoObject.validinfo('Sravanti', 'Test', 55355)
    //await yourInfoObject.validinfo('Sravanti', 'Test', '55355') (if postalcode is string then the number shd be in codes)
     await page.waitForTimeout(3000)
    await page.locator('#continue').click()
     await page.waitForTimeout(3000)
    await page.locator('#finish').click()
    await page.waitForTimeout(3000)


})
        