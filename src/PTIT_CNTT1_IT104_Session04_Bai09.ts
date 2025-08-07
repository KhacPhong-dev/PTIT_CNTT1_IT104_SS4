type Product = {
  readonly id: string;
  name: string;
  price: number;
};

type OrderItem = {
  product: Product;
  quantity: number;
  note?: string;
};

type Order = {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  deliveryAddress: string;
  isPaid: boolean;
};

type Invoice = {
  invoiceId: string;
  orders: Order[];
  createdAt: Date;
};

function calculateInvoiceTotal(invoice: Invoice): number {
  return invoice.orders.reduce((invoiceTotal, order) => {
    let orderTotal = order.items.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0);
    return invoiceTotal + orderTotal;
  }, 0);
}

function getUnpaidOrders(invoice: Invoice): Order[] {
  return invoice.orders.filter(order => !order.isPaid);
}

function calculateOrderTotal(order: Order): number {
  return order.items.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);
}

function printInvoice(invoice: Invoice): void {
  console.log(`HÓA ĐƠN: #${invoice.invoiceId} - Ngày tạo: ${invoice.createdAt.toISOString().split('T')[0]}`);
  console.log("\n------------------------------");

  invoice.orders.forEach(order => {
    console.log(`\nĐƠN HÀNG: #${order.orderId} - ${order.customerName}`);
    
    order.items.forEach(item => {
      let price = item.product.price * item.quantity;
      let noteText = item.note ? ` (note: ${item.note})` : "";
      console.log(`- ${item.product.name} × ${item.quantity} → ${price.toLocaleString("vi-VN")} VND${noteText}`);
    });

    let total = calculateOrderTotal(order);
    console.log(`\nTổng đơn: ${total.toLocaleString("vi-VN")} VND`);
    console.log(`\nTrạng thái: ${order.isPaid ? "ĐÃ THANH TOÁN" : "CHƯA THANH TOÁN"}`);
  });

  let grandTotal = calculateInvoiceTotal(invoice);
  console.log(`\n>> Tổng cộng hóa đơn: ${grandTotal.toLocaleString("vi-VN")} VND`);
}
