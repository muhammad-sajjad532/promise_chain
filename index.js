const cart = ["shoes", "pants", "hats", "kurta"];

//consumer of promises
createOrder(cart)
.then(function(orderId){
    console.log("order id is ", orderId);
})
.catch(function(err){
    console.log(err.message);
})
.then(function(orderId){
   return proceedToPayment(orderId)
})
.then(function(paymentInfo){
    console.log("payment info is ", paymentInfo);
})
.then(function(paymentInfo){
    return orderSummary(paymentInfo)
})

.then(function(summary){
    return updateWallet(summary)
})


//producer of promises
function createOrder(cart){
    return new Promise(function (resolve,reject){
        if(!validateCart(cart)){
            const err = new Error("cart is not valid");
            reject(err);
        }
        const orderId = "12345";
        if(orderId){
            resolve(orderId);
        }
    })
}

function proceedToPayment(orderId){
    return new Promise(function(resolve,reject){
        resolve("payment Successful");
    })
}

function orderSummary(paymentInfo){
    return new Promise(function(resolve,reject){
        resolve("summary generated");
    })
}

function updateWallet(summary){
    return new Promise(function(resolve,reject){
        resolve("wallet updated");
    })
}

function validateCart(cart){
    return false;
}