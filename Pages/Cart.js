
const {expect}=require('@playwright/test')
class Cart{
    constructor(page){
        this.page=page
        this.item=page.locator(".inventory_item_name")
        this.checkOutBtn=page.locator("#checkout")
    }

    async validateCart(){
        await this.item.waitFor()
        await expect(this.item).toBeVisible()
    }

    async clickCheckout(){
        await this.checkOutBtn.click()
    }
}

module.exports=Cart