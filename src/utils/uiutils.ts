import { Locator,expect } from "@playwright/test"

export async function performclick(ele:Locator){
   let flag = await ele.isVisible()
        flag &&= await ele.isEnabled()
        
        
        if (flag) {
            await ele.click()
            
        }
        else{
            console.log("This webelement is not viisible/enable")
        }

    }

export async function sendTadaToBE(ele:Locator,expdata:string){
   let flag = await ele.isVisible()
        flag &&= await ele.isEnabled()
        let data
        
        if (flag) {
            data = await ele.fill(expdata)
            
        }
        else{
            console.log("This webelement "+expdata+"is not viisible/enable")
        }

    }

export async function retTextwe(ele:Locator,expdata:string) {

        let flag = await ele.isVisible()
        flag &&= await ele.isEnabled()
        let data
        
        if (flag) {
            data = await ele.innerText()
            expect(data).toContain(expdata)
        }
        else{
            console.log("This webelement "+expdata+"is not viisible/enable")
        }

    
}