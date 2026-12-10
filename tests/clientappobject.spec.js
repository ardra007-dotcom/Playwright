const {test,expect}=require("@playwright/test")
/*const Login = require("../Pages/Login")
const Dashboard = require("../Pages/dashboard")
const Cart = require("../Pages/Cart")
const ShippingDetails = require("../Pages/ShippingDetails")
const Summary = require("../Pages/Summary")*/
const PoManager = require("../Pages/PoManager")
const testData=JSON.parse(JSON.stringify(require('../utils/placeOrderTestData.json')))
for(let data of testData)
 {
test(`end-to-end testing of shopping cart application using page object model for ${data.productname}`,async({page})=>
{
 const username="standard_user"
 const password="secret_sauce"
 const productname="Sauce Labs Backpack"
 const pomanager=new PoManager(page)
 //const login=new Login(page)
 const login=pomanager.getLogin()
 await login.goto()
 await login.validLogin(data.username,data.password)

 //const dashboard=new Dashboard(page)
 const dashboard=pomanager.getDashboard()
 await dashboard.selectProduct(data.productname)
 await dashboard.moveToCart()

 //const cart=new Cart(page)
 const cart=pomanager.getCart()
 await cart.validateCart()
 await cart.clickCheckout()

 //const shipping=new ShippingDetails(page)
 const shipping=pomanager.getShippingDetails()
 await shipping.enterDetails("Ardra","VA","670692")
 await shipping.clickContinue()

 //const summary=new Summary(page)
 const summary=pomanager.getSummary()
 await summary.verifySummary()
 await summary.clickFinish()
 });
}
