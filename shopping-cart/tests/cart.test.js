const addItem = require('../cart.js');

    describe("addItem", function() {
        test("should add item to shopping cart",
    function(){
        expect(addItem(`${item} = "wig"`, `${quantity} = 2`)).toBe("wig", 2);
    });
});

const removeItem = require('../cart.js');

    describe("removeItem", function() {
        test("should remove item from shopping cart",
    function(){
        expect(removeItem()).toBe();
    });
});

const getTotalItems = require('../cart.js');

    describe("getTotalItems", function() {
        test("should return total number of items in cart",
    function(){
        expect(getTotalItems()).toBe();
    });
});
