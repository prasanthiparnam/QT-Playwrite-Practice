
import { test, expect, Locator } from "@playwright/test"

import{retTextwe,sendTadaToBE,performclick} from '../src/utils/uiutils.ts'

test("forgot password, text,textbox,button", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/forgot_password")
    let data
     //forgotpassword element
    let forgotpasswordtext:Locator=page.getByRole('heading', { name: 'Forgot Password' })
    retTextwe(forgotpasswordtext,"Forgot Password")
     //email element
    let emailwebelement:Locator=page.locator("//label[text()='E-mail']")
    retTextwe(emailwebelement,"E-mail")
    //send data to text box
    let emailfillele:Locator=page.locator("#email")
    sendTadaToBE(emailfillele,"hello@hello.com")

    //perform click
    let retbtn:Locator=page.locator("//i[contains(text(),'Retr')]")
    performclick(retbtn)
    
    data = await page.locator("#content").innerText()
    console.log(data)

    await page.pause()




})