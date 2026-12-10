let msg1: string="Hello"
console.log(msg1)
//msg1=2
//console.log(msg1)

let age1:number=20
console.log(age1)

let isActive: boolean=true
console.log(isActive)

let numArray:number[]=[1,2,3]
console.log(numArray)

let data:any="good morning"
console.log(data)
data=42
console.log(data)

data=[2,4,5]
console.log(data)

function add(a:number,b:number):number
{
 return a+b
}
console.log(add(3,4))
//console.log(add(3,"4")) this is not possible in ts due to its data type specific nature
