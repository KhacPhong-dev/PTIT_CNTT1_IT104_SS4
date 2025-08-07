"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getFinalPrice(product) {
    let finalPrice = product.price;
    if (product.discount) {
        finalPrice -= product.discount;
    }
    return finalPrice;
}
function printProductInfo(product) {
    console.log(`Tên: ${product.id}`);
    console.log(`Giá gốc: $${product.price.toFixed(3)}`);
    console.log(`Giá sau giảm: $${getFinalPrice(product).toFixed(3)}`);
    console.log(`Danh mục: ${product.category.name}`);
}
let product = {
    id: "P001",
    name: "Laptop",
    price: 1500.00,
    category: {
        id: "C001",
        name: "Electronics"
    },
    discount: 100.00
};
printProductInfo(product);
