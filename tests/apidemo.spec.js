const { test,expect} = require("@playwright/test");
const { request } = require("node:http");

test("@api get request-retrieve data",async({request})=>{
    const response=await request.get("https://jsonplaceholder.typicode.com/users");
    expect(response.ok()).toBeTruthy()
    const body=await response.json()
    expect(body.length).toBeGreaterThan(0)
    console.log(body[0].name)
})
test("@api post request-create data",async({request})=>{
    const response=await request.post("https://jsonplaceholder.typicode.com/users",{
        data:{
        name:'Ardra',
        email:'ardra007@gmail.com',
        username:'ardra007'
        }
})
expect(response.status()).toBe(201)
const responsebody=await response.json()
expect(responsebody.name).toBe('Ardra')
})
//screenshots

