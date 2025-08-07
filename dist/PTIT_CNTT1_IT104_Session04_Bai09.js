"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function calculateInvoiceTotal(invoice) {
    return invoice.orders.reduce((invoiceTotal, order) => {
        let orderTotal = order.items.reduce((total, item) => {
            return total + item.product.price * item.quantity;
        }, 0);
        return invoiceTotal + orderTotal;
    }, 0);
}
function getUnpaidOrders(invoice) {
    return invoice.orders.filter(order => !order.isPaid);
}
function calculateOrderTotal(order) {
    return order.items.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);
}
function printInvoice(invoice) {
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
