class ShippingDetails{
    constructor(page){
       this.page=page
       this.fname=page.locator("#first-name")
       this.lname=page.locator("#last-name")
       this.pin=page.locator("#postal-code")
       this.continueBtn=page.locator("#continue")
    }
    async enterDetails(firstname,lastname,pincode){
      await this.fname.fill(firstname);
      await this.lname.fill(lastname);
      await this.pin.fill(pincode);
     
    }

    async clickContinue(){
        await this.continueBtn.click()
    }
}

module.exports=ShippingDetails