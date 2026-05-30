//function greet(name){
//  console.log(`Hello ${name}`)
//}
function greet(name = "Guest"){
    console.log(`Hello ${name}`)
}

greet()


function order(city = "Karachi"){
  console.log(`Your order will be deliver in ${city}`)
}

order()

function calculateBill(price, tax = 100){
   console.log(price+tax)
}

calculateBill(1000)