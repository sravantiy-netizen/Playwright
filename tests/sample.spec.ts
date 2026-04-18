import { test, expect } from '@playwright/test';
import path from 'path'

test('navigate to google', async ({ page }) => {
    //await page.goto('https://www.google.com')
    //await expect(page).toHaveTitle(/Google/);

    //filling the existing fields using xpath locator
    await page.goto('https://webdriveruniversity.com/Contact-Us/contactus.html')
    await page.locator('//input[@name="first_name"]').fill('Sravanti')
    //await page.waitForTimeout(5000)
    await page.locator('//textarea[@placeholder="Comments"]').fill('test')
    //await page.waitForTimeout(2000)
});

//adding a new value and removing the existing value using xpath locator
test('validate todo list', async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/To-Do-List/index.html')
    const todo = page.locator('//input[@placeholder="Add new todo"]')
    await todo.fill('test456')
    await todo.press('Enter')
    //await page.waitForTimeout(2000)
    await page.locator('//*[contains(text(), "Buy new robes")]').click()
    await page.waitForTimeout(2000)
});

//existing text validation using ID locator
test('validate Accordian text', async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/Accordion/index.html')
    await page.locator('#manual-testing-accordion').click()
    //await page.waitForTimeout(2000)
    //await expect(page.locator('//*[contains(text(), "adopting")]').textContent()).tohaveText('Manual testing')
    const text = await page.locator('//*[contains(text(), "adopting")]').textContent()
    console.log(text)
    await expect(text).toContain('Manual testing')
    await page.waitForTimeout(2000)

});

//dropdown, checkbox & radio button verification
test('validate dropdown verification', async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    await page.selectOption("#dropdowm-menu-1", "Python")//ID locator
    await page.waitForTimeout(2000)
    await page.locator('[value="option-1"]').click()//Value/Name locator
    await page.locator('[value="option-2"]').click()
    await page.locator('[value="option-3"]').click()
    await page.locator('[value="option-4"]').click()
    await page.locator('[value="green"]').click()
    //const checkbox = await page.locator('[value="option-3"]')
    //await expect(checkbox).toBeChecked()
    const radiobutton = await page.locator('[value="pumpkin"]')
    await expect(radiobutton).toBeChecked()
    const button = await page.locator('[value="cabbage"]')
    await expect(radiobutton).toBeDisabled()
    await page.waitForTimeout(2000)
});

//Actions (drag/ drop, double click, hover , click & hold)
test('Actions', async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/Actions/index.html')
    const source = page.locator('#draggable')
    const target = page.locator('#droppable')
    await source.dragTo(target)
    await page.locator('#double-click').dblclick()
    await page.getByText('Hover Over Me Second!').hover()
    //await page.locator('#click-box').click({button:'right'})
    const hold = page.locator('#click-box')
    await hold.hover()
    await page.mouse.down()
    await page.waitForTimeout(2000)
    await page.mouse.up()
    await page.waitForTimeout(2000)
});

//Popup accept/dismiss
test('Popup', async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/Popup-Alerts/index.html')
    page.on('dialog', async popup => {
        console.log(popup.message())
        await popup.accept()
        //await popup.dismiss()

    })
    await page.locator('#button4').click()
    await page.waitForTimeout(2000)
    const text = await page.locator('#confirm-alert-text').textContent()
    console.log(text)
    //await expect(text).toContain('Cancel')
    await expect(text).toContain('OK')
});

//Ajax Loader
test('Ajax Loader', async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/Popup-Alerts/index.html')
    await page.locator('#button3').click()
    await page.locator('#loader').waitFor({ state: 'hidden' })
    await page.locator('#button1').click()
    await page.waitForTimeout(2000)
});

//IFrame
test('IFrame', async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/IFrame/index.html')
    const frame = page.frameLocator('#frame')
    for (let i = 1; i <= 10; i++) {
        await frame.locator('//a[@data-slide="prev"]/span').click()
        await page.waitForTimeout(500)
    }
});

//Great Service
test('GREAT SERVICE', async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/IFrame/index.html')
    const frame = page.frameLocator('#frame')
    const text = await frame.locator('//*[contains(text(), "GREAT SERVICE!")]').textContent()
    console.log(text)
    await expect(text).toContain('GREAT SERVICE!')
    await page.waitForTimeout(2000)

});


//Hidden Elements (not be testable because they are hidden and when below test runs it fails)
/*test('Hidden Elements', async ({ page }) => {
await page.goto('https://webdriveruniversity.com/Hidden-Elements/index.html')
await expect(page.locator('#button1')).toBeVisible()

});*/

//Hidden Elements (this test will pass bcz we have given tobehidden())
test('Hidden Elements', async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/Hidden-Elements/index.html')
    await expect(page.locator('#button2')).toBeHidden()

});

//Data, Tables & Button States

test('Tables', async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/Data-Table/index.html')
    const row = page.locator('#t01 tbody tr')
    //const row = page.locator('table tbody tr') 
    const row_count = await row.count()
    console.log('total number of rows ', row_count)
    //const column = await row.nth(1).locator('td') or
    //const column = row.nth(1).locator('td') or
    const column = page.locator('#t01 tbody tr').nth(3).locator('td')
    const column_count = await column.count()
    console.log('total number of columns ', column_count)
    //const data = await page.locator('#t01 tbody tr').nth(1).locator('td').nth(1).textContent()
    //this will return the column data only as 'Smith' (First Name is counted as 0, Last Name as 1 & Age as 2)
    //const data = await page.locator('#t01 tbody tr').nth(1).locator('td').nth(0).textContent()
    for (let i = 1; i < row_count; i++) {
        for (let j = 0; j < column_count; j++) {
            const data = await page.locator('#t01 tbody tr').nth(i).locator('td').nth(j).textContent()
            //console.log(data)
            if (data == 'Smith') {
                console.log('data available ', data)
                console.log('column position ', j)
                console.log('column position ', i)
                break
            }
            else {
                console.log('data not available')
                break
            }
        }
    }

    await page.waitForTimeout(2000)

});
//important data table example where row position changes upon refreshing
test('Practice', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/dynamic-table')
    const row = page.locator('tr')
    const row_count = await row.count()
    console.log('total number of rows ', row_count)
    const column = page.locator('tr').nth(3).locator('td')
    const column_count = await column.count()
    console.log('total number of columns ', column_count)
    for (let i = 1; i < row_count; i++) {
        for (let j = 0; j < column_count; j++) {
            const data = await page.locator('tr').nth(i).locator('td').nth(j).textContent()
            if (data == 'Chrome') {
                console.log('data available ', data)
                console.log('column position ', j)
                console.log('row position ', i)
                break
            }
            else {
                console.log('data not available')
                break
            }
            //await page.waitForTimeout(500)
        }
    }

});

//Autocomplete TextField

test('Autocomplete', async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/Autocomplete-TextField/autocomplete-textfield.html')
    await page.locator('#myInput').fill('App')
    const suggestion = page.getByText('Apple')
    await expect(suggestion).toBeVisible()
    await suggestion.click()
    await page.waitForTimeout(2000)
    await expect(page.getByRole('textbox')).toHaveValue('Apple')
    });
    //


// File Upload
test('File Upload', async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/File-Upload/index.html')
    const file_path = path.resolve('/Users/Sasi/sample-local-pdf.pdf')
    await page.setInputFiles('#myFile', file_path)
    await page.waitForTimeout(10000)
     });
     

// Datepicker
test('Datepicker', async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/Datepicker/index.html')
    await page.locator('//div[@id="datepicker"]/span/i').click()
     await page.waitForTimeout(2000)
     await page.locator('//div[@class="datepicker-days"]/table/thead/tr/th[@class="next"]').click()
     await page.waitForTimeout(2000)
     await page.locator('//td[text()="15"]').click()

    await page.waitForTimeout(2000)
    });

    //div[@class="datepicker-days"]/table/tbody/tr/td[@class="active day"]
    //td[contains(text(),'5')]
    //td[text()='5']

    

