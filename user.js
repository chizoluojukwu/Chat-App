// const fs = require("fs")
// fs.readFile('./users.json', "utf-8", (err, jsonString) => {
//     if (err) {
//         console.log("Error reading file from disk:", err)
//         return
//     }
//     try {
//         const customer = JSON.parse(jsonString)
//         console.log("Customer address is:", customer.room) // => "Customer address is: Infinity Loop Drive"
//     }catch(err) {
//         console.log('Error parsing JSON string:', err)
//     }
// })


var person = [
    {
        name: "hi",
        room: "private"
    }
]

console.log(person[0]["name"])