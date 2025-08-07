type Product = {

     id: string;

     name: string;

     price: number;

     category: {

       id: string;

       name: string;

  };

     discount?: number;

}

function getFinalPrice(product: Product): number {

  let finalPrice = product.price;

  if (product.discount) {

    finalPrice -= product.discount;

  }

  return finalPrice;

}

function printProductInfo(product: Product): void {

  console.log(`Tên: ${product.id}`);
  console.log(`Giá gốc: $${product.price.toFixed(3)}`);
  console.log(`Giá sau giảm: $${getFinalPrice(product).toFixed(3)}`);
  console.log(`Danh mục: ${product.category.name}`);

}

let product: Product = {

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