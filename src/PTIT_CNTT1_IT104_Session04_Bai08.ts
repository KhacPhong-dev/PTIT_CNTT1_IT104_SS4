type Product = {
  readonly id: string;
  name: string;
  price: number;
};

type OrderItem = {
  product: Product;
  quantity: number;
};

type Order = {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  note?: string;
};

function calculateOrderTotal(order: Order): number {
  return order.items.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);
}

function printOrder(order: Order): void {
  console.log(`Đơn hàng: #${order.orderId}`);
  console.log(`Khách hàng: ${order.customerName}`);
  console.log("Sản phẩm:");

  order.items.forEach(item => {
    console.log(`- ${item.product.name} × ${item.quantity} -> ${item.product.price * item.quantity} VND`);
  });

  let total = calculateOrderTotal(order);
  console.log(`Tổng cộng: ${total} VND`);

  if (order.note) {
    console.log(`Ghi chú: ${order.note}`);
  }
}
