function addItem(cart, item, quantity) {
    cart = [{item: "", quantity: 0}];
    return cart.push();
}

function removeItem(cart, item) {
    cart = [{item: "", quantity: 0}];
    return cart.pop();
}

function getTotalItems(cart) {
   // cart = [{item: "", quantity: 0}];
    return cart.map(item => item.quantity).reduce((a, b) => a + b, 0);
}

module.exports = { addItem, removeItem, getTotalItems};