"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Product {
    name;
    price;
    pId;
    inCart = false;
    isOrdered = false;
    constructor(name, price, pid) {
        this.name = name;
        this.price = price;
        this.pId = pid;
    }
    addToCart() {
        this.inCart = true;
    }
    buyProduct() {
        if (this.inCart) {
            return `product ${this.name} is ordered in ${this.price}`;
        }
        else {
            return `No product in cart`;
        }
    }
}
class Order extends Product {
    constructor() {
        super('laptop', 100000, 403);
    }
    getPrice() {
        return this.price;
    }
}
// var product = new Product("Samsung",1000000,102)
// product.addToCart();
// console.log(product.buyProduct());
// console.log(product.name)
// console.log(product.price);
var order = new Order();
console.log(order.getPrice());
//# sourceMappingURL=AccessModifiers.js.map