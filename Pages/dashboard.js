class Dashboard{
    constructor(page){
        this.page=page
        this.product=page.locator(".inventory_item_name")
        this.item=page.locator(".inventory_item")
        this.cart=page.locator("#shopping_cart_container")
    }

    async selectProduct(productName){
        await this.product.first().waitFor()
        console.log(await this.product.allTextContents())
        const count=await this.product.count()
        for(let i=0;i<count;i++){
          if(await this.product.nth(i).textContent()===productName)
          {
            await this.item.nth(i).locator("text=Add to cart").click();
            break;
          }
        }
    }
    async moveToCart(){
        await this.cart.click()
    }
}

module.exports=Dashboard