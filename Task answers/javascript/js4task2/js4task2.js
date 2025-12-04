// online shopping cart
let cartItem = {
    itemname:"Samsung Galaxy S25",
    price: 999.99,
    quantity: 1
};

// add a method that returns the total cost of that item (price * quantity)
cartItem.totalCost = function() {
    return this.price * this.quantity;
}

// create an array cart with at least 3 cart items
let cartItems = [
    {
        itemname: "washing machine",
        price: 500.99,
        quantity: 2
    },
    {
        itemname: "Refrigerator",
        price: 399.99,
        quantity: 1
    },
    {
        itemname: "Microwave",
        price: 199.99,
        quantity: 3
    },
    {
        itemname: "Dishwasher",
        price: 299.99,
        quantity: 1
    },
    {
        itemname: "Air Conditioner",
        price: 599.99,
        quantity: 1
    },
    {
        itemname: "Vacuum Cleaner",
        price: 149.99,
        quantity: 2
    }
]

function getCartTotal(cartItems) {
    let total = 0;
    for (let i = 0; i < cartItems.length; i++) {
        total += cartItems[i].price * cartItems[i].quantity;
    }
    return total;
}
TotalItems = getCartTotal(cartItems);


console.log("Total cost of items in cart: N" + `${TotalItems}`);